"use client";

import { memo, useCallback, useEffect, useMemo, useRef } from "react";
import type { GitHubContributionDay } from "@/lib/github";

const MONTH_NAMES = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

const LEVEL_COLORS: Record<GitHubContributionDay["level"], string> = {
  NONE: "#232323",
  FIRST_QUARTILE: "#3d3d3b",
  SECOND_QUARTILE: "#6b6a66",
  THIRD_QUARTILE: "#b0afa9",
  FOURTH_QUARTILE: "#f4f3f0",
};

const LEGEND_COLORS = [
  "#232323",
  "#3d3d3b",
  "#6b6a66",
  "#b0afa9",
  "#f4f3f0",
];

const DATE_FORMATTER = new Intl.DateTimeFormat("en-US", {
  weekday: "short",
  month: "short",
  day: "numeric",
  year: "numeric",
  timeZone: "UTC",
});

function formatCountLabel(count: number): string {
  if (count === 0) return "No contributions";
  if (count === 1) return "1 contribution";
  return `${count.toLocaleString()} contributions`;
}

const HeatmapGrid = memo(function HeatmapGrid({
  weeks,
  labelByWeek,
}: {
  weeks: (GitHubContributionDay | null)[][];
  labelByWeek: Map<number, string>;
}) {
  const columnTemplate = `repeat(${Math.max(weeks.length, 1)}, minmax(11px, 1fr))`;

  return (
    <div aria-hidden="true" className="w-full min-w-max select-none p-[2px]">
      <div
        className="mb-2 grid gap-[3px] lg:gap-[4px]"
        style={{ gridTemplateColumns: columnTemplate }}
      >
        {weeks.map((_, weekIndex) => {
          const monthLabel = labelByWeek.get(weekIndex);
          return (
            <div
              key={`month-${weekIndex}`}
              className="relative h-4 overflow-visible text-[12px] leading-4 text-[rgba(244,243,240,0.5)]"
            >
              {monthLabel && (
                <span className="absolute left-0 top-0 whitespace-nowrap">
                  {monthLabel}
                </span>
              )}
            </div>
          );
        })}
      </div>

      <div
        className="grid gap-[3px] lg:gap-[4px]"
        style={{
          gridAutoFlow: "column",
          gridTemplateRows: "repeat(7, auto)",
          gridTemplateColumns: columnTemplate,
        }}
      >
        {weeks.map((week, weekIndex) =>
          week.map((day, dayIndex) =>
            day ? (
              <div
                key={day.date}
                data-date={day.date}
                data-count={day.contributionCount}
                className="heatmap-cell aspect-square w-full rounded-[22%]"
                style={{
                  backgroundColor:
                    LEVEL_COLORS[day.level] || LEVEL_COLORS.NONE,
                }}
              />
            ) : (
              <div
                key={`empty-${weekIndex}-${dayIndex}`}
                className="aspect-square w-full"
              />
            )
          )
        )}
      </div>
    </div>
  );
});

export default function ContributionHeatmap({
  days,
  total,
}: {
  days: GitHubContributionDay[];
  total?: number;
}) {
  const panelRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const tooltipRef = useRef<HTMLDivElement>(null);
  const tooltipCountRef = useRef<HTMLSpanElement>(null);
  const tooltipDateRef = useRef<HTMLSpanElement>(null);
  const tooltipArrowRef = useRef<HTMLSpanElement>(null);
  const activeCellRef = useRef<HTMLElement | null>(null);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);

  const resolvedTotal = useMemo(() => {
    if (typeof total === "number") return total;
    return days.reduce((sum, day) => sum + day.contributionCount, 0);
  }, [days, total]);

  const { weeks, monthLabels } = useMemo(() => {
    const groupedWeeks: (GitHubContributionDay | null)[][] = [];
    let currentWeek: (GitHubContributionDay | null)[] = new Array(7).fill(null);

    days.forEach((day, index) => {
      const dayOfWeek = new Date(`${day.date}T00:00:00Z`).getUTCDay();
      if (index > 0 && dayOfWeek === 0) {
        groupedWeeks.push(currentWeek);
        currentWeek = new Array(7).fill(null);
      }
      currentWeek[dayOfWeek] = day;
    });

    if (currentWeek.some(Boolean)) {
      groupedWeeks.push(currentWeek);
    }

    const labels: { weekIndex: number; label: string }[] = [];
    let lastMonth = -1;

    groupedWeeks.forEach((week, weekIndex) => {
      const firstDay = week.find(Boolean);
      if (!firstDay) return;
      const month = new Date(`${firstDay.date}T00:00:00Z`).getUTCMonth();
      if (month !== lastMonth) {
        if (
          labels.length > 0 &&
          weekIndex - labels[labels.length - 1].weekIndex < 3
        ) {
          if (labels[labels.length - 1].weekIndex === 0) {
            labels[labels.length - 1] = {
              weekIndex,
              label: MONTH_NAMES[month],
            };
          }
        } else {
          labels.push({ weekIndex, label: MONTH_NAMES[month] });
        }
        lastMonth = month;
      }
    });

    return { weeks: groupedWeeks, monthLabels: labels };
  }, [days]);

  const labelByWeek = useMemo(() => {
    const map = new Map<number, string>();
    monthLabels.forEach((item) => map.set(item.weekIndex, item.label));
    return map;
  }, [monthLabels]);

  const hideTooltip = useCallback(() => {
    if (tooltipRef.current) {
      tooltipRef.current.style.opacity = "0";
    }
    if (activeCellRef.current) {
      activeCellRef.current.removeAttribute("data-active");
      activeCellRef.current = null;
    }
  }, []);

  const showTooltipForCell = useCallback(
    (cell: HTMLElement, markActive: boolean) => {
      const panel = panelRef.current;
      const tooltip = tooltipRef.current;
      const countEl = tooltipCountRef.current;
      const dateEl = tooltipDateRef.current;
      const arrowEl = tooltipArrowRef.current;
      if (!panel || !tooltip || !countEl || !dateEl || !arrowEl) return;

      const dateStr = cell.dataset.date;
      const rawCount = Number(cell.dataset.count ?? "0");
      if (!dateStr) return;

      if (activeCellRef.current && activeCellRef.current !== cell) {
        activeCellRef.current.removeAttribute("data-active");
      }
      if (markActive) {
        cell.setAttribute("data-active", "true");
        activeCellRef.current = cell;
      } else {
        activeCellRef.current = null;
      }

      const formattedDate = DATE_FORMATTER.format(
        new Date(`${dateStr}T00:00:00Z`)
      );
      countEl.textContent = formatCountLabel(rawCount);
      dateEl.textContent = ` on ${formattedDate}`;

      const panelRect = panel.getBoundingClientRect();
      const cellRect = cell.getBoundingClientRect();
      const cellCenterX = cellRect.left - panelRect.left + cellRect.width / 2;
      const cellTopY = cellRect.top - panelRect.top;
      const cellBottomY = cellRect.bottom - panelRect.top;

      const tipW = tooltip.offsetWidth;
      const tipH = tooltip.offsetHeight;
      const panelW = panel.clientWidth;

      const clampedLeft = Math.min(
        Math.max(12, cellCenterX - tipW / 2),
        Math.max(12, panelW - tipW - 12)
      );

      const arrowCenter = Math.min(
        Math.max(8, cellCenterX - clampedLeft),
        Math.max(8, tipW - 8)
      );
      arrowEl.style.left = `${arrowCenter - 3}px`;

      const fitsAbovePanel = cellTopY - tipH - 10 >= 8;
      const fitsAboveViewport = cellRect.top - tipH - 10 >= 8;
      const placeAbove = fitsAbovePanel && fitsAboveViewport;

      const topY = placeAbove ? cellTopY - tipH - 10 : cellBottomY + 10;

      if (placeAbove) {
        arrowEl.style.top = "auto";
        arrowEl.style.bottom = "-3px";
      } else {
        arrowEl.style.bottom = "auto";
        arrowEl.style.top = "-3px";
      }

      tooltip.style.transform = `translate3d(${clampedLeft}px, ${topY}px, 0)`;
      tooltip.style.opacity = "1";
    },
    []
  );

  useEffect(() => {
    const el = scrollRef.current;
    if (el) {
      el.scrollLeft = el.scrollWidth - el.clientWidth;
    }
  }, [weeks.length]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        hideTooltip();
      }
    };

    const handleDocPointerDown = (event: PointerEvent) => {
      if (event.pointerType !== "touch") return;
      const target = event.target as HTMLElement | null;
      if (!target || !scrollRef.current?.contains(target)) {
        hideTooltip();
      }
    };

    const handleWindowScroll = () => {
      hideTooltip();
    };

    window.addEventListener("keydown", handleKeyDown);
    document.addEventListener("pointerdown", handleDocPointerDown);
    window.addEventListener("scroll", handleWindowScroll, { passive: true });

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("pointerdown", handleDocPointerDown);
      window.removeEventListener("scroll", handleWindowScroll);
    };
  }, [hideTooltip]);

  return (
    <div
      ref={panelRef}
      className="relative mt-16 rounded-[24px] border border-[rgba(255,255,255,0.08)] bg-[#141414] p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.12)] md:mt-24 md:p-10"
    >
      <div className="mb-8 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
        <div>
          <p className="font-display text-[clamp(2.5rem,5vw,4rem)] font-extrabold leading-none tracking-[-0.02em] text-[#f4f3f0] tabular-nums">
            {resolvedTotal.toLocaleString()}
          </p>
          <p className="mt-2 text-[14px] text-[rgba(244,243,240,0.6)]">
            contributions in the last year
          </p>
        </div>

        <div
          aria-hidden="true"
          className="flex items-center gap-1.5 text-[12px] text-[rgba(244,243,240,0.6)]"
        >
          <span>Less</span>
          {LEGEND_COLORS.map((color) => (
            <span
              key={color}
              className="h-3 w-3 rounded-[3px]"
              style={{ backgroundColor: color }}
            />
          ))}
          <span>More</span>
        </div>
      </div>

      <div
        ref={scrollRef}
        role="img"
        aria-label={`${resolvedTotal.toLocaleString()} contributions in the last year`}
        className="scrollbar-hide touch-pan-x overflow-x-auto pb-1"
        onScroll={hideTooltip}
        onPointerOver={(event) => {
          if (event.pointerType === "touch") return;
          const target = event.target as HTMLElement | null;
          const cell = target?.closest<HTMLElement>("[data-date]");
          if (cell) {
            showTooltipForCell(cell, false);
          }
        }}
        onPointerLeave={(event) => {
          if (event.pointerType === "touch") return;
          hideTooltip();
        }}
        onPointerDown={(event) => {
          if (event.pointerType !== "touch") return;
          touchStartRef.current = { x: event.clientX, y: event.clientY };
        }}
        onPointerUp={(event) => {
          if (event.pointerType !== "touch") return;
          const start = touchStartRef.current;
          touchStartRef.current = null;
          if (
            start &&
            Math.hypot(event.clientX - start.x, event.clientY - start.y) > 8
          ) {
            return;
          }
          const target = event.target as HTMLElement | null;
          const cell = target?.closest<HTMLElement>("[data-date]");
          if (cell) {
            showTooltipForCell(cell, true);
          } else {
            hideTooltip();
          }
        }}
      >
        <HeatmapGrid weeks={weeks} labelByWeek={labelByWeek} />
      </div>

      <div
        ref={tooltipRef}
        aria-hidden="true"
        style={{ opacity: 0 }}
        className="heatmap-tooltip pointer-events-none absolute left-0 top-0 z-30 whitespace-nowrap rounded-[8px] bg-[#f4f3f0] px-[10px] py-[6px] font-sans text-[12px] font-medium leading-none text-[#0f0f0f] shadow-[0_8px_24px_rgba(0,0,0,0.4)]"
      >
        <span ref={tooltipCountRef} className="font-bold" />
        <span ref={tooltipDateRef} className="font-medium" />
        <span
          ref={tooltipArrowRef}
          className="pointer-events-none absolute h-[6px] w-[6px] rotate-45 bg-[#f4f3f0]"
        />
      </div>
    </div>
  );
}

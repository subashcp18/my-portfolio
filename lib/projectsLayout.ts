import type { ProjectEntry } from "@/data/projects";

export type ProjectShapeClass = "tall" | "square" | "wide" | "panorama";

export interface ProjectLayoutItem {
  colStart: number;
  colSpan: number;
  row: number;
  side: 1 | -1;
  offsetTop: string;
  aspect: number;
}

interface ClassifiedProject {
  index: number;
  aspect: number;
  minSpan: number;
  maxSpan: number;
}

function clampAspect(value: number): number {
  return Math.min(2.2, Math.max(0.65, value));
}

function getSpanBounds(aspect: number): {
  minSpan: number;
  maxSpan: number;
} {
  if (aspect < 0.85) return { minSpan: 3, maxSpan: 4 };
  if (aspect <= 1.25) return { minSpan: 4, maxSpan: 5 };
  if (aspect <= 1.9) return { minSpan: 6, maxSpan: 7 };
  return { minSpan: 8, maxSpan: 9 };
}

export function computeProjectsLayout(
  projects: readonly ProjectEntry[]
): ProjectLayoutItem[] {
  if (projects.length === 0) return [];

  const classified: ClassifiedProject[] = projects.map((project, index) => {
    const aspect = clampAspect(project.aspect);
    const { minSpan, maxSpan } = getSpanBounds(aspect);
    return { index, aspect, minSpan, maxSpan };
  });

  const rows: ClassifiedProject[][] = [];
  let currentRow: ClassifiedProject[] = [];
  let currentMinSum = 0;

  for (const item of classified) {
    if (currentRow.length > 0 && currentMinSum + item.minSpan > 11) {
      rows.push(currentRow);
      currentRow = [item];
      currentMinSum = item.minSpan;
    } else {
      currentRow.push(item);
      currentMinSum += item.minSpan;
    }
  }

  if (currentRow.length > 0) {
    rows.push(currentRow);
  }

  const results: ProjectLayoutItem[] = new Array(projects.length);

  rows.forEach((rowItems, rowIndex) => {
    const spans = rowItems.map((item) => item.minSpan);
    let totalSpan = spans.reduce((sum, s) => sum + s, 0);

    for (let i = 0; i < rowItems.length; i++) {
      while (spans[i] < rowItems[i].maxSpan && totalSpan + 1 <= 11) {
        spans[i] += 1;
        totalSpan += 1;
      }
    }

    const rowNumber = rowIndex + 1;
    const isOddRow = rowIndex % 2 === 1;

    rowItems.forEach((item, posInRow) => {
      const colSpan = spans[posInRow];
      let colStart: number;

      if (rowItems.length === 1) {
        colStart = isOddRow ? 13 - colSpan : 1;
      } else if (posInRow === 0) {
        colStart = 1;
      } else {
        colStart = 13 - colSpan;
      }

      const centerCol = colStart + colSpan / 2;
      const side: 1 | -1 = centerCol < 6.5 ? 1 : -1;
      const offsetTop =
        isOddRow && posInRow === 1 ? "clamp(32px, 6vw, 96px)" : "0px";

      results[item.index] = {
        colStart,
        colSpan,
        row: rowNumber,
        side,
        offsetTop,
        aspect: item.aspect,
      };
    });
  });

  return results;
}

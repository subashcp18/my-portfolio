import { fetchGitHubData } from "@/lib/github";
import Link from "next/link";

// Monochrome color scale matching the design
const CONTRIBUTION_COLORS: Record<string, string> = {
  NONE: "bg-[#e5e4df] hover:ring-1 hover:ring-black/20",
  FIRST_QUARTILE: "bg-[#c5c4be]",
  SECOND_QUARTILE: "bg-[#888782]",
  THIRD_QUARTILE: "bg-[#454442]",
  FOURTH_QUARTILE: "bg-[#111111]",
};

export default async function SelectedWorkSection() {
  const username = process.env.NEXT_PUBLIC_GITHUB_USERNAME || "subashcp18";
  const data = await fetchGitHubData(username);

  const total = data?.totalContributions ?? 0;
  const days = data?.days ?? [];
  const repos = data?.repos ?? [];

  return (
    <section id="activity" className="relative w-full bg-[#f4f3f0] py-24 px-6 md:px-12 text-[#111111]">
      <div className="max-w-6xl mx-auto space-y-12">
        {/* Section Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-black/10 pb-6">
            <div>
              <span className="text-xs uppercase font-mono tracking-widest text-neutral-500">
                /OPEN SOURCE & RELEASES
              </span>
              <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tight mt-1">
                Selected Work
              </h2>
            </div>
            <Link
              className="self-start md:self-auto inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-neutral-900 text-sm font-semibold hover:bg-neutral-900 hover:text-white transition-colors"
              href={`https://github.com/${username}?tab=repositories`}
              rel="noopener noreferrer"
              target="_blank"
            >
              <span>View All Repos</span>
              <span>↗</span>
            </Link>
          </div>

        {/* 1. Contribution Graph Card */}
          <div className="w-full bg-white rounded-3xl p-6 md:p-8 border border-black/5 shadow-sm">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6">
              <div>
                <p className="font-bold text-base md:text-lg text-neutral-950">
                  @{username}
                </p>
                <p className="text-sm text-neutral-500 font-normal">
                  {total.toLocaleString()} contributions in the timeline
                </p>
              </div>
              <div className="flex items-center gap-4">
                {/* Monochromatic Legend */}
                <div className="flex items-center gap-1.5 text-xs text-neutral-400 font-mono">
                  <span>Less</span>
                  <span className="w-2.5 h-2.5 rounded-[2px] bg-[#e5e4df]" />
                  <span className="w-2.5 h-2.5 rounded-[2px] bg-[#c5c4be]" />
                  <span className="w-2.5 h-2.5 rounded-[2px] bg-[#888782]" />
                  <span className="w-2.5 h-2.5 rounded-[2px] bg-[#454442]" />
                  <span className="w-2.5 h-2.5 rounded-[2px] bg-[#111111]" />
                  <span>More</span>
                </div>
                <span className="text-xs font-mono text-neutral-400 uppercase hidden sm:inline">
                  LIVE METRICS
                </span>
              </div>
            </div>

            {/* Matrix Heatmap with Touch Panning */}
            <div className="overflow-x-auto pb-2 scrollbar-none touch-pan-x">
              <div className="grid grid-flow-col grid-rows-7 gap-1.5 w-max select-none">
                {days.map((day, idx) => (
                  <div
                    key={`${day.date}-${idx}`}
                    title={`${day.contributionCount} contributions on ${day.date}`}
                    className={`w-3 h-3 md:w-3.5 md:h-3.5 rounded-[3px] transition-transform hover:scale-125 cursor-pointer ${
                      CONTRIBUTION_COLORS[day.level] || CONTRIBUTION_COLORS.NONE
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>

        {/* 2. Live Repositories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
          {repos.map((repo, idx) => (
              <Link
                key={repo.url}
                className="group flex flex-col justify-between p-6 bg-white rounded-2xl border border-black/5 hover:border-black/20 shadow-sm transition-all duration-200 h-full"
                href={repo.url}
                rel="noopener noreferrer"
                target="_blank"
              >
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <h3 className="font-bold text-xl text-[#111111] group-hover:underline">
                      {repo.name}
                    </h3>
                    <span className="text-neutral-400 group-hover:text-black group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200">
                      ↗
                    </span>
                  </div>
                  <p className="text-sm text-neutral-600 line-clamp-2 mt-2 leading-relaxed">
                    {repo.description}
                  </p>
                </div>

                <div className="flex items-center gap-2 flex-wrap pt-6 mt-auto">
                  {repo.primaryLanguage && (
                    <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-neutral-100 text-neutral-800 flex items-center gap-1.5">
                      {repo.primaryLanguage.color && (
                        <span
                          className="w-2 h-2 rounded-full inline-block"
                          style={{ backgroundColor: repo.primaryLanguage.color }}
                        />
                      )}
                      {repo.primaryLanguage.name}
                    </span>
                  )}
                  {repo.topics.slice(0, 3).map((topic) => (
                    <span
                      key={topic}
                      className="text-xs font-medium px-2.5 py-1 rounded-full bg-neutral-100 text-neutral-600"
                    >
                      #{topic}
                    </span>
                  ))}
                  {repo.stargazerCount > 0 && (
                    <span className="text-xs text-neutral-500 ml-auto font-mono">
                      ★ {repo.stargazerCount}
                    </span>
                  )}
                </div>
              </Link>
          ))}
        </div>
      </div>
    </section>
  );
}


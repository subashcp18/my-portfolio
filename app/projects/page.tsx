import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Github, Star } from "lucide-react";
import { fetchGitHubData } from "@/lib/github";

export const metadata = {
  title: "Projects & Open Source — Subash",
  description: "All selected projects, repositories, and open-source contributions by Subash.",
};

export default async function ProjectsPage() {
  const username = process.env.NEXT_PUBLIC_GITHUB_USERNAME || "subashcp18";
  const data = await fetchGitHubData(username);
  const repos = data?.repos || [];

  return (
    <main className="min-h-screen bg-[#f4f3f0] text-[#111111] px-6 md:px-12 lg:px-16 py-16 md:py-24">
      <div className="max-w-5xl mx-auto">
        {/* Navigation Back */}
        <div className="mb-12">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm font-medium text-neutral-600 hover:text-black transition-colors px-4 py-2 rounded-full border border-neutral-300 hover:border-black bg-white/50"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Home</span>
          </Link>
        </div>

        {/* Page Header */}
        <div className="mb-16">
          <span className="text-xs uppercase font-mono tracking-widest text-neutral-500">
            /LIVE REPOSITORY ARCHIVE
          </span>
          <h1 className="text-4xl md:text-6xl font-black uppercase tracking-tight text-[#111111] mt-2">
            Projects & Open Source
          </h1>
          <p className="mt-3 text-base md:text-lg text-neutral-600 max-w-2xl leading-relaxed">
            Live repositories and open-source tools maintained by @{username}.
          </p>
        </div>

        {/* Repositories List */}
        <div className="flex flex-col border-t border-black/10">
          {repos.map((repo) => (
            <div
              key={repo.id}
              className="group border-b border-black/10 py-8 transition-colors hover:bg-black/[0.015] -mx-4 px-4 rounded-2xl"
            >
              <div className="flex flex-col md:flex-row md:items-baseline justify-between gap-4">
                <div>
                  <div className="flex items-center gap-3">
                    <h2 className="text-2xl font-bold tracking-tight text-[#111111]">
                      {repo.name}
                    </h2>
                    {repo.stargazerCount > 0 && (
                      <span className="flex items-center gap-1 font-mono text-xs text-neutral-500">
                        <Star className="w-3.5 h-3.5 fill-current" />
                        {repo.stargazerCount}
                      </span>
                    )}
                  </div>
                  <p className="mt-2 text-sm text-neutral-600 max-w-2xl leading-relaxed">
                    {repo.description}
                  </p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <a
                    href={repo.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2.5 rounded-full border border-neutral-300 hover:border-black hover:bg-white text-neutral-700 hover:text-black transition-all"
                    title="View GitHub Repository"
                  >
                    <Github className="w-4 h-4" />
                  </a>

                  {repo.homepageUrl && (
                    <a
                      href={repo.homepageUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2.5 rounded-full border border-neutral-300 hover:border-black hover:bg-white text-neutral-700 hover:text-black transition-all"
                      title="Open Live Preview"
                    >
                      <ArrowUpRight className="w-4 h-4" />
                    </a>
                  )}
                </div>
              </div>

              {/* Tech Pills */}
              <div className="mt-4 flex flex-wrap gap-2">
                {repo.primaryLanguage && (
                  <span className="text-xs bg-neutral-200/60 text-neutral-800 px-2.5 py-1 rounded-full font-medium flex items-center gap-1.5">
                    {repo.primaryLanguage.color && (
                      <span
                        className="w-2 h-2 rounded-full inline-block"
                        style={{ backgroundColor: repo.primaryLanguage.color }}
                      />
                    )}
                    {repo.primaryLanguage.name}
                  </span>
                )}
                {repo.topics.map((tag) => (
                  <span
                    key={tag}
                    className="text-xs bg-neutral-200/40 text-neutral-600 px-2.5 py-1 rounded-full font-medium"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}

import Link from "next/link";
import { fetchGitHubData } from "@/lib/github";
import { FEATURED_PREVIEWS } from "@/data/featuredPreviews";
import FeaturedFolders from "@/components/FeaturedFolders";
import type { FeaturedProject } from "@/components/FeaturedFolders";
import ContributionHeatmap from "@/components/ContributionHeatmap";

function formatRepoTitle(name: string): string {
  return name
    .replace(/[-_]+/g, " ")
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join(" ");
}

export default async function SelectedWorkSection() {
  const username = process.env.NEXT_PUBLIC_GITHUB_USERNAME || "subashcp18";
  const profileUrl = `https://github.com/${username}`;
  const data = await fetchGitHubData(username);

  const days = data?.days ?? [];
  const total = data?.totalContributions;
  const allRepos = data?.repos ?? [];

  const pinnedRepos = allRepos.filter((repo) => repo.isPinned);
  const recentRepos = allRepos
    .filter((repo) => !repo.isPinned && !repo.isFork)
    .sort((a, b) => Date.parse(b.updatedAt) - Date.parse(a.updatedAt));

  const seen = new Set<string>();
  const selectedRepos = [];
  for (const repo of [...pinnedRepos, ...recentRepos]) {
    if (seen.has(repo.id)) continue;
    seen.add(repo.id);
    selectedRepos.push(repo);
    if (selectedRepos.length === 4) break;
  }

  const projects: FeaturedProject[] = selectedRepos.map((repo) => {
    const categoryParts = [repo.primaryLanguage?.name, repo.topics[0]].filter(
      Boolean
    );
    const previewEntry = FEATURED_PREVIEWS[repo.name];
    const previewImages = previewEntry
      ? previewEntry.images.filter((img): img is string => Boolean(img))
      : null;

    return {
      id: repo.id,
      title: formatRepoTitle(repo.name),
      category:
        categoryParts.length > 0 ? categoryParts.join(" · ") : "Repository",
      description: repo.description,
      stars: repo.stargazerCount,
      language: repo.primaryLanguage
        ? {
            name: repo.primaryLanguage.name,
            color: repo.primaryLanguage.color,
          }
        : null,
      href: repo.homepageUrl?.trim() ? repo.homepageUrl.trim() : repo.url,
      previewImages:
        previewImages && previewImages.length > 0 ? previewImages : null,
    };
  });

  return (
    <section
      id="activity"
      className="relative w-full border-t border-[rgba(15,15,15,0.08)] bg-[#f4f3f0] px-6 py-28 text-[#0f0f0f] md:px-12 md:py-40 lg:px-16"
    >
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 className="font-display text-[clamp(2.75rem,7vw,6rem)] font-extrabold leading-[0.95] tracking-[-0.02em] text-[#0f0f0f]">
              Featured Projects
            </h2>
            <p className="mt-4 max-w-[460px] text-[17px] leading-relaxed text-[#6b6a66]">
              Selected projects and experiments. Open a folder to explore the
              code.
            </p>
          </div>
          <a
            href={profileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] shrink-0 items-center self-start text-[14px] font-medium text-[#0f0f0f] hover:underline md:self-end lg:min-h-0"
          >
            GitHub ↗
          </a>
        </div>

        <FeaturedFolders projects={projects} />

        <div className="mt-6 flex justify-end">
          <Link
            href="/projects"
            className="inline-flex min-h-[44px] items-center text-[14px] font-medium text-[#0f0f0f] hover:underline lg:min-h-0"
          >
            View all projects →
          </Link>
        </div>

        <ContributionHeatmap days={days} total={total} />
      </div>
    </section>
  );
}

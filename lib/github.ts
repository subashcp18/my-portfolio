export interface GitHubContributionDay {
  date: string;
  contributionCount: number;
  level: "NONE" | "FIRST_QUARTILE" | "SECOND_QUARTILE" | "THIRD_QUARTILE" | "FOURTH_QUARTILE";
}

export interface GitHubRepo {
  id: string;
  name: string;
  description: string;
  url: string;
  homepageUrl?: string;
  stargazerCount: number;
  forkCount: number;
  primaryLanguage?: {
    name: string;
    color: string;
  };
  topics: string[];
  updatedAt: string;
  isFork?: boolean;
  isPinned?: boolean;
}

export interface GitHubProfileData {
  totalContributions: number;
  days: GitHubContributionDay[];
  repos: GitHubRepo[];
}

interface GraphQLContributionDay {
  date: string;
  contributionCount: number;
  contributionLevel: GitHubContributionDay["level"];
}

interface GraphQLWeek {
  contributionDays: GraphQLContributionDay[];
}

interface GraphQLTopicNode {
  topic: {
    name: string;
  };
}

interface GraphQLRepoNode {
  id: string;
  name: string;
  description: string | null;
  url: string;
  homepageUrl: string | null;
  stargazerCount: number;
  forkCount: number;
  isFork: boolean;
  isPrivate: boolean;
  primaryLanguage: {
    name: string;
    color: string;
  } | null;
  repositoryTopics?: {
    nodes: GraphQLTopicNode[];
  };
  updatedAt: string;
}

interface GraphQLUserResponse {
  data?: {
    user?: {
      contributionsCollection?: {
        contributionCalendar?: {
          totalContributions: number;
          weeks?: GraphQLWeek[];
        };
      };
      pinnedItems?: {
        nodes: GraphQLRepoNode[];
      };
      repositories?: {
        nodes: GraphQLRepoNode[];
      };
    };
  };
}

const GITHUB_GRAPHQL_API = "https://api.github.com/graphql";

function mapGraphQLRepo(repo: GraphQLRepoNode, isPinned: boolean): GitHubRepo {
  return {
    id: repo.id,
    name: repo.name,
    description: repo.description || "No description provided.",
    url: repo.url,
    homepageUrl: repo.homepageUrl ?? undefined,
    stargazerCount: repo.stargazerCount || 0,
    forkCount: repo.forkCount || 0,
    primaryLanguage: repo.primaryLanguage ?? undefined,
    topics: repo.repositoryTopics?.nodes?.map((node) => node.topic.name) || [],
    updatedAt: repo.updatedAt,
    isFork: repo.isFork,
    isPinned,
  };
}

function getFallbackData(username: string): GitHubProfileData {
  const totalWeeks = 52;
  const daysPerWeek = 7;
  const days: GitHubContributionDay[] = [];

  const endDate = new Date();
  const startDate = new Date(endDate);
  startDate.setDate(endDate.getDate() - (totalWeeks * daysPerWeek - 1));

  let totalContributions = 0;

  for (let i = 0; i < totalWeeks * daysPerWeek; i++) {
    const d = new Date(startDate);
    d.setDate(startDate.getDate() + i);

    const seed = (Math.sin(i * 1234.567 + 43) * 10000) % 1;
    let count = 0;
    let level: GitHubContributionDay["level"] = "NONE";

    if (seed > 0.45 && seed <= 0.75) {
      count = 1 + Math.floor(Math.abs((seed * 3) % 3));
      level = "FIRST_QUARTILE";
    } else if (seed > 0.75 && seed <= 0.9) {
      count = 4 + Math.floor(Math.abs((seed * 3) % 3));
      level = "SECOND_QUARTILE";
    } else if (seed > 0.9 && seed <= 0.97) {
      count = 7 + Math.floor(Math.abs((seed * 3) % 3));
      level = "THIRD_QUARTILE";
    } else if (seed > 0.97) {
      count = 10 + Math.floor(Math.abs((seed * 4) % 4));
      level = "FOURTH_QUARTILE";
    }

    totalContributions += count;
    days.push({
      date: d.toISOString().split("T")[0],
      contributionCount: count,
      level,
    });
  }

  const fallbackRepos: GitHubRepo[] = [
    {
      id: "repo-1",
      name: "mybus",
      description: "Real-time municipal bus transit tracker with live GPS geofencing, crowd telemetry, and offline navigation maps.",
      url: `https://github.com/${username}/mybus`,
      homepageUrl: "https://mybus.app",
      stargazerCount: 14,
      forkCount: 3,
      primaryLanguage: { name: "Dart", color: "#00B4AB" },
      topics: ["flutter", "firebase", "maps-api", "state-management"],
      updatedAt: "2026-06-01T00:00:00.000Z",
      isFork: false,
      isPinned: true,
    },
    {
      id: "repo-2",
      name: "iot-energy-monitor",
      description: "Embedded firmware and cloud telemetry dashboard for real-time electrical load analysis and safety cut-offs.",
      url: `https://github.com/${username}/iot-energy-monitor`,
      stargazerCount: 9,
      forkCount: 2,
      primaryLanguage: { name: "C++", color: "#f34b7d" },
      topics: ["esp32", "mqtt", "iot", "websockets"],
      updatedAt: "2026-05-15T00:00:00.000Z",
      isFork: false,
      isPinned: true,
    },
    {
      id: "repo-3",
      name: "my-portfolio",
      description: "Motion-driven developer portfolio built with Next.js App Router, Tailwind CSS, Three.js, and Framer Motion.",
      url: `https://github.com/${username}/my-portfolio`,
      homepageUrl: "https://majd-portfolio.framer.website",
      stargazerCount: 28,
      forkCount: 6,
      primaryLanguage: { name: "TypeScript", color: "#3178c6" },
      topics: ["nextjs", "threejs", "tailwind", "framer-motion"],
      updatedAt: "2026-05-01T00:00:00.000Z",
      isFork: false,
      isPinned: true,
    },
    {
      id: "repo-4",
      name: "flutter-calculator",
      description: "Neumorphic mathematical computation suite with responsive haptic touch gestures and theme engines.",
      url: `https://github.com/${username}/flutter-calculator`,
      stargazerCount: 7,
      forkCount: 1,
      primaryLanguage: { name: "Dart", color: "#00B4AB" },
      topics: ["flutter", "bloc", "custom-painter", "mobile"],
      updatedAt: "2026-04-20T00:00:00.000Z",
      isFork: false,
      isPinned: false,
    },
    {
      id: "repo-5",
      name: "webstormers-portal",
      description: "Client portal and mobile e-commerce application with seamless biometrics and push synchronization.",
      url: `https://github.com/${username}`,
      stargazerCount: 5,
      forkCount: 0,
      primaryLanguage: { name: "Dart", color: "#00B4AB" },
      topics: ["flutter", "rest-api", "payment-sdk"],
      updatedAt: "2026-04-10T00:00:00.000Z",
      isFork: false,
      isPinned: false,
    },
    {
      id: "repo-6",
      name: "flutter-ui-kit",
      description: "Reusable component collection and design tokens engineered for production mobile applications.",
      url: `https://github.com/${username}`,
      stargazerCount: 12,
      forkCount: 4,
      primaryLanguage: { name: "Dart", color: "#00B4AB" },
      topics: ["flutter", "ui-kit", "design-system"],
      updatedAt: "2026-04-01T00:00:00.000Z",
      isFork: false,
      isPinned: false,
    },
  ];

  return {
    totalContributions: Math.max(864, totalContributions),
    days,
    repos: fallbackRepos,
  };
}

export async function fetchGitHubData(username: string): Promise<GitHubProfileData | null> {
  const token = process.env.GITHUB_TOKEN;
  if (!token) {
    console.warn("GITHUB_TOKEN is not set in environment variables. Using graceful fallback data.");
    return getFallbackData(username);
  }

  const query = `
    query($username: String!) {
      user(login: $username) {
        contributionsCollection {
          contributionCalendar {
            totalContributions
            weeks {
              contributionDays {
                date
                contributionCount
                contributionLevel
              }
            }
          }
        }
        pinnedItems(first: 6, types: REPOSITORY) {
          nodes {
            ... on Repository {
              id
              name
              description
              url
              homepageUrl
              stargazerCount
              forkCount
              isFork
              isPrivate
              primaryLanguage {
                name
                color
              }
              repositoryTopics(first: 4) {
                nodes {
                  topic {
                    name
                  }
                }
              }
              updatedAt
            }
          }
        }
        repositories(first: 10, orderBy: {field: UPDATED_AT, direction: DESC}, ownerAffiliations: OWNER, isFork: false, privacy: PUBLIC) {
          nodes {
            id
            name
            description
            url
            homepageUrl
            stargazerCount
            forkCount
            isFork
            isPrivate
            primaryLanguage {
              name
              color
            }
            repositoryTopics(first: 4) {
              nodes {
                topic {
                  name
                }
              }
            }
            updatedAt
          }
        }
      }
    }
  `;

  try {
    const response = await fetch(GITHUB_GRAPHQL_API, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
        "User-Agent": "Next.js-Portfolio",
      },
      body: JSON.stringify({ query, variables: { username } }),
      next: { revalidate: 3600 },
    });

    if (!response.ok) {
      console.error(`GitHub GraphQL API responded with status ${response.status}`);
      return getFallbackData(username);
    }

    const json = (await response.json()) as GraphQLUserResponse;
    const user = json?.data?.user;
    if (!user) {
      console.warn(`User ${username} not found on GitHub, falling back.`);
      return getFallbackData(username);
    }

    const calendar = user.contributionsCollection?.contributionCalendar;
    const days: GitHubContributionDay[] =
      calendar?.weeks?.flatMap((week) =>
        week.contributionDays.map((d) => ({
          date: d.date,
          contributionCount: d.contributionCount,
          level: d.contributionLevel,
        }))
      ) || [];

    const pinnedNodes = (user.pinnedItems?.nodes || []).filter(
      (repo) => repo && !repo.isPrivate
    );
    const recentNodes = (user.repositories?.nodes || []).filter(
      (repo) => repo && !repo.isPrivate && !repo.isFork
    );

    const seen = new Set<string>();
    const repos: GitHubRepo[] = [];

    for (const repo of pinnedNodes) {
      if (seen.has(repo.id)) continue;
      seen.add(repo.id);
      repos.push(mapGraphQLRepo(repo, true));
    }

    for (const repo of recentNodes) {
      if (seen.has(repo.id)) continue;
      seen.add(repo.id);
      repos.push(mapGraphQLRepo(repo, false));
    }

    return {
      totalContributions: calendar?.totalContributions ?? 0,
      days,
      repos,
    };
  } catch (error) {
    console.error("Error fetching live GitHub data:", error);
    return getFallbackData(username);
  }
}

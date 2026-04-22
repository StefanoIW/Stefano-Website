import { GITHUB_USERNAME } from "@/lib/site";
import type { GitHubProject, GitHubUser, PortfolioData } from "@/types/github";

const githubHeaders = {
  Accept: "application/vnd.github+json",
  ...(process.env.GITHUB_TOKEN
    ? { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` }
    : {}),
};

const fallbackUser: GitHubUser = {
  login: GITHUB_USERNAME,
  name: "Stefano Indra Wibowo",
  bio: "Fullstack developer focused on polished interfaces, practical backend architecture, and scalable web experiences.",
  avatarUrl: "https://avatars.githubusercontent.com/u/105740282?v=4",
  profileUrl: `https://github.com/${GITHUB_USERNAME}`,
  location: "Indonesia",
  followers: 0,
  publicRepos: 0,
};

const fallbackProjects: GitHubProject[] = [
  {
    id: 1,
    name: "Portfolio Showcase",
    description:
      "A premium personal portfolio crafted with smooth motion, thoughtful spacing, and production-ready performance patterns.",
    url: `https://github.com/${GITHUB_USERNAME}`,
    homepage: null,
    stars: 0,
    forks: 0,
    updatedAt: new Date().toISOString(),
    language: "TypeScript",
    languages: ["TypeScript", "Next.js", "Tailwind CSS"],
  },
];

type GitHubRepoResponse = {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  stargazers_count: number;
  forks_count: number;
  updated_at: string;
  language: string | null;
  languages_url: string;
  topics?: string[];
  fork: boolean;
};

type GitHubUserResponse = {
  login: string;
  name: string | null;
  bio: string | null;
  avatar_url: string;
  html_url: string;
  location: string | null;
  followers: number;
  public_repos: number;
};

async function fetchGitHub<T>(url: string): Promise<T> {
  const response = await fetch(url, {
    headers: githubHeaders,
    next: { revalidate: 1800 },
  });

  if (!response.ok) {
    throw new Error(`GitHub request failed: ${response.status}`);
  }

  return response.json() as Promise<T>;
}

function formatRepoDescription(repo: GitHubRepoResponse, languages: string[]) {
  if (repo.description?.trim()) {
    return repo.description.trim();
  }

  if (languages.length > 0) {
    return `A recent project built with ${languages.slice(0, 3).join(", ")} and focused on clean implementation details.`;
  }

  return "A recent repository from Stefano's GitHub profile showcasing hands-on product development work.";
}

async function getUser(username: string): Promise<GitHubUser> {
  try {
    const user = await fetchGitHub<GitHubUserResponse>(
      `https://api.github.com/users/${username}`,
    );

    return {
      login: user.login,
      name: user.name,
      bio: user.bio,
      avatarUrl: user.avatar_url,
      profileUrl: user.html_url,
      location: user.location,
      followers: user.followers,
      publicRepos: user.public_repos,
    };
  } catch {
    return fallbackUser;
  }
}

async function getProjects(username: string): Promise<GitHubProject[]> {
  try {
    const repos = await fetchGitHub<GitHubRepoResponse[]>(
      `https://api.github.com/users/${username}/repos?sort=updated&per_page=8`,
    );

    const latestRepos = repos.filter((repo) => !repo.fork).slice(0, 6);

    const projects = await Promise.all(
      latestRepos.map(async (repo) => {
        let languages: string[] = [];

        try {
          const languageMap = await fetchGitHub<Record<string, number>>(repo.languages_url);
          languages = Object.keys(languageMap).slice(0, 4);
        } catch {
          languages = repo.language ? [repo.language] : [];
        }

        return {
          id: repo.id,
          name: repo.name,
          description: formatRepoDescription(repo, languages),
          url: repo.html_url,
          homepage: repo.homepage,
          stars: repo.stargazers_count,
          forks: repo.forks_count,
          updatedAt: repo.updated_at,
          language: repo.language,
          languages,
        } satisfies GitHubProject;
      }),
    );

    return projects.length > 0 ? projects : fallbackProjects;
  } catch {
    return fallbackProjects;
  }
}

export async function getPortfolioData(): Promise<PortfolioData> {
  const [user, projects] = await Promise.all([getUser(GITHUB_USERNAME), getProjects(GITHUB_USERNAME)]);

  return { user, projects };
}

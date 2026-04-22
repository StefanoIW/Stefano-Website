export type GitHubUser = {
  login: string;
  name: string | null;
  bio: string | null;
  avatarUrl: string;
  profileUrl: string;
  location: string | null;
  followers: number;
  publicRepos: number;
};

export type GitHubProject = {
  id: number;
  name: string;
  description: string;
  url: string;
  homepage: string | null;
  stars: number;
  forks: number;
  updatedAt: string;
  language: string | null;
  languages: string[];
};

export type PortfolioData = {
  user: GitHubUser;
  projects: GitHubProject[];
};

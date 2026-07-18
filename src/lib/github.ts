import fallback from "@/data/repos-fallback.json";
import { SITE } from "@/data";

export interface Repo {
  name: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  html_url: string;
  topics?: string[];
  updated_at?: string;
}

const CACHE_KEY = "gh.repos.v1";

// language → dot colour (GitHub's linguist palette, common languages only)
export const LANG_COLOR: Record<string, string> = {
  TypeScript: "#3178c6",
  JavaScript: "#f1e05a",
  PHP: "#4F5D95",
  HTML: "#e34c26",
  CSS: "#563d7c",
  Vue: "#41b883",
  Shell: "#89e051",
  Dockerfile: "#384d54",
};

function sortRepos(repos: Repo[]): Repo[] {
  return [...repos].sort(
    (a, b) =>
      b.stargazers_count - a.stargazers_count ||
      (b.updated_at ?? "").localeCompare(a.updated_at ?? ""),
  );
}

/**
 * Live public repos for the profile, with a curated fallback so the section is
 * never empty (GitHub allows ~60 unauthenticated req/hr, and offline happens).
 * Result is cached in sessionStorage for the tab's lifetime.
 */
export async function fetchRepos(): Promise<{ repos: Repo[]; live: boolean }> {
  try {
    const cached = sessionStorage.getItem(CACHE_KEY);
    if (cached) return { repos: JSON.parse(cached) as Repo[], live: true };
  } catch {
    /* sessionStorage blocked - ignore */
  }

  try {
    const res = await fetch(
      `https://api.github.com/users/${SITE.githubUser}/repos?sort=updated&per_page=100`,
      { headers: { Accept: "application/vnd.github+json" } },
    );
    if (!res.ok) throw new Error(`GitHub ${res.status}`);
    const raw = (await res.json()) as (Repo & { fork: boolean })[];
    const repos = sortRepos(raw.filter((r) => !r.fork));
    if (!repos.length) throw new Error("no repos");
    try {
      sessionStorage.setItem(CACHE_KEY, JSON.stringify(repos));
    } catch {
      /* ignore */
    }
    return { repos, live: true };
  } catch {
    return { repos: sortRepos(fallback as Repo[]), live: false };
  }
}

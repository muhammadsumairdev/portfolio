import { useEffect, useState } from "react";
import { GitFork, Star } from "lucide-react";
import { SITE } from "@/data";
import { fetchRepos, LANG_COLOR, type Repo } from "@/lib/github";
import { Reveal, SectionHead, usePageMeta } from "@/lib/ui";

function RepoCard({ repo }: { repo: Repo }) {
  return (
    <a
      href={repo.html_url}
      target="_blank"
      rel="noreferrer"
      className="group bg-panel border border-line rounded-xl p-5 hover:border-mut/70 transition-colors flex flex-col"
    >
      <p className="font-mono text-sm text-blue group-hover:brightness-110 mb-2 break-all">
        {repo.name}
      </p>
      <p className="text-sm text-mut leading-relaxed flex-1 mb-4">
        {repo.description ?? "No description provided."}
      </p>
      <div className="flex items-center gap-4 font-mono text-xs text-mut">
        {repo.language && (
          <span className="inline-flex items-center gap-1.5">
            <span
              className="size-2.5 rounded-full"
              style={{ background: LANG_COLOR[repo.language] ?? "var(--color-mut)" }}
            />
            {repo.language}
          </span>
        )}
        {repo.stargazers_count > 0 && (
          <span className="inline-flex items-center gap-1">
            <Star size={12} /> {repo.stargazers_count}
          </span>
        )}
        {repo.forks_count > 0 && (
          <span className="inline-flex items-center gap-1">
            <GitFork size={12} /> {repo.forks_count}
          </span>
        )}
      </div>
    </a>
  );
}

function Skeleton() {
  return (
    <div className="bg-panel border border-line rounded-xl p-5 animate-pulse">
      <div className="h-4 w-32 bg-line rounded mb-3" />
      <div className="h-3 w-full bg-line/70 rounded mb-2" />
      <div className="h-3 w-3/4 bg-line/70 rounded mb-5" />
      <div className="h-3 w-20 bg-line/50 rounded" />
    </div>
  );
}

export default function Repositories() {
  usePageMeta(
    `Repositories - ${SITE.name}`,
    "Public GitHub repositories, pulled live from the GitHub API.",
  );

  const [repos, setRepos] = useState<Repo[] | null>(null);
  const [live, setLive] = useState(true);

  useEffect(() => {
    let alive = true;
    fetchRepos().then(({ repos, live }) => {
      if (!alive) return;
      setRepos(repos);
      setLive(live);
    });
    return () => {
      alive = false;
    };
  }, []);

  return (
    <div>
      <SectionHead
        method="GET"
        path="/repositories"
        comment={
          repos ? (live ? "live from api.github.com" : "cached snapshot") : "fetching…"
        }
        title="Repositories"
      />

      <Reveal>
        <p className="text-mut text-sm mb-6">
          Public repos from{" "}
          <a
            href={SITE.github}
            target="_blank"
            rel="noreferrer"
            className="text-blue hover:brightness-110"
          >
            @{SITE.githubUser}
          </a>
          {repos && !live && (
            <span className="text-mut/70"> · showing a saved snapshot (GitHub rate-limited).</span>
          )}
        </p>
      </Reveal>

      <div className="grid sm:grid-cols-2 gap-4">
        {!repos && Array.from({ length: 6 }).map((_, i) => <Skeleton key={i} />)}
        {repos?.map((r, i) => (
          <Reveal key={r.html_url} delay={Math.min(i, 6) * 0.04}>
            <RepoCard repo={r} />
          </Reveal>
        ))}
      </div>
    </div>
  );
}

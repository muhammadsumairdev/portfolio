import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, ArrowUpRight, Lock } from "lucide-react";
import { projects } from "@/data";
import { Reveal, usePageMeta } from "@/lib/ui";
import NotFound from "./NotFound";

function RedactedPanel() {
  return (
    <div className="bg-panel border border-line rounded-xl p-6 md:p-10 font-mono text-sm leading-loose">
      <p className="text-mut">
        <span className="text-blue">sumair@dev</span>:<span className="text-amber">~</span>$ cat
        case-study.md
      </p>
      <p className="text-mut mt-4">── built under NDA ──</p>
      <p className="mt-2">
        <span className="inline-block h-3.5 w-52 max-w-full bg-line rounded-sm align-middle" />
      </p>
      <p>
        <span className="inline-block h-3.5 w-80 max-w-full bg-line rounded-sm align-middle" />
      </p>
      <p>
        <span className="inline-block h-3.5 w-64 max-w-full bg-line rounded-sm align-middle" />
      </p>
      <p className="text-mut mt-4">
        // client details redacted - architecture walkthrough available on a call
      </p>
    </div>
  );
}

export default function CaseStudy() {
  const { slug } = useParams();
  const project = projects.find((p) => p.slug === slug);

  usePageMeta(
    project ? `${project.title} - ${project.tagline} · Sumair` : "Not found · Sumair",
    project?.summary,
  );

  if (!project) return <NotFound />;

  const idx = projects.indexOf(project);
  const next = projects[(idx + 1) % projects.length];
  const [hero, ...shots] = project.images;

  return (
    <article className="pt-28 md:pt-36 pb-24">
      <div className="max-w-6xl mx-auto px-5 md:px-8">
        <Link
          to="/explore/projects"
          className="inline-flex items-center gap-2 font-mono text-sm text-mut hover:text-ink transition-colors mb-10"
        >
          <ArrowLeft size={15} /> cd ~/work
        </Link>

        <Reveal>
          <p className="font-mono text-sm mb-4">
            <span className="text-amber">GET</span>{" "}
            <span className="text-blue">/work/{project.slug}</span>{" "}
            <span className="text-mut">
              → 200 {project.type === "client" ? "(redacted)" : "OK"}
            </span>
          </p>
          <h1 className="font-disp font-bold tracking-tight text-4xl md:text-6xl mb-5">
            {project.title}
          </h1>
          <p className="text-mut text-lg leading-relaxed max-w-3xl mb-10">{project.summary}</p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 border-y border-line py-6 mb-12 font-mono text-sm">
            <div>
              <p className="text-mut text-xs mb-1.5">role</p>
              <p>{project.role}</p>
            </div>
            <div>
              <p className="text-mut text-xs mb-1.5">type</p>
              {project.type === "demo" ? (
                <p>Live product demo</p>
              ) : (
                <p className="inline-flex items-center gap-1.5">
                  <Lock size={13} className="text-amber" /> Client work · NDA
                </p>
              )}
            </div>
            <div className="col-span-2">
              <p className="text-mut text-xs mb-1.5">stack</p>
              <p className="text-mut">{project.stack.join(" · ")}</p>
            </div>
          </div>

          {project.live && (
            <a
              href={project.live}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 bg-blue text-base font-medium rounded-md px-6 py-3.5 hover:brightness-110 transition mb-14"
            >
              Open the live demo <ArrowUpRight size={16} />
            </a>
          )}
        </Reveal>

        <Reveal className="mb-16 md:mb-20">
          {hero ? (
            <div className="rounded-xl border border-line overflow-hidden bg-panel">
              <img src={hero.src} alt={hero.alt} className="w-full" decoding="async" />
            </div>
          ) : (
            <RedactedPanel />
          )}
        </Reveal>

        <div className="grid md:grid-cols-12 gap-12 md:gap-16 mb-16 md:mb-24">
          <Reveal className="md:col-span-5">
            <h2 className="font-mono text-sm mb-4">
              <span className="text-amber">##</span> <span className="text-blue">problem</span>
            </h2>
            <p className="text-mut leading-relaxed">{project.problem}</p>
            <h2 className="font-mono text-sm mt-10 mb-4">
              <span className="text-amber">##</span> <span className="text-blue">result</span>
            </h2>
            <p className="text-mut leading-relaxed">{project.result}</p>
          </Reveal>

          <Reveal className="md:col-span-7" delay={0.08}>
            <h2 className="font-mono text-sm mb-5">
              <span className="text-amber">##</span> <span className="text-blue">what I built</span>
            </h2>
            <ul className="space-y-4">
              {project.built.map((b) => (
                <li key={b} className="flex gap-3.5 leading-relaxed text-ink/90">
                  <span className="font-mono text-blue shrink-0 mt-px">›</span>
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <Reveal className="mb-16 md:mb-24">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {project.metrics.map((m) => (
              <div key={m.label} className="bg-panel border border-line rounded-xl p-6">
                <p className="font-disp font-semibold text-3xl md:text-4xl text-amber mb-2">
                  {m.value}
                </p>
                <p className="font-mono text-xs text-mut">{m.label}</p>
              </div>
            ))}
          </div>
        </Reveal>

        {shots.length > 0 && (
          <div className="grid sm:grid-cols-2 gap-4 mb-16 md:mb-24">
            {shots.map((img) => (
              <Reveal key={img.src}>
                <div className="rounded-xl border border-line overflow-hidden bg-panel">
                  <img src={img.src} alt={img.alt} loading="lazy" decoding="async" className="w-full" />
                </div>
              </Reveal>
            ))}
          </div>
        )}

        <Reveal>
          <Link to={`/work/${next.slug}`} className="group block border-t border-line pt-10">
            <p className="font-mono text-sm text-mut mb-3">next case study</p>
            <p className="font-disp font-semibold tracking-tight text-3xl md:text-5xl inline-flex items-center gap-4 group-hover:text-blue transition-colors">
              {next.title}
              <ArrowRight className="transition-transform group-hover:translate-x-2" />
            </p>
          </Link>
        </Reveal>
      </div>
    </article>
  );
}

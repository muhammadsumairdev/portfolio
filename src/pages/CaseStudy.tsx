import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { projects } from "@/data";
import { Reveal, usePageMeta } from "@/lib/ui";
import NotFound from "./NotFound";

function ConfidentialPanel() {
  return (
    <div className="bg-panel border border-line rounded-2xl p-8 md:p-12 text-center">
      <p className="font-disp font-semibold text-2xl tracking-tight mb-2">A private, client-owned project</p>
      <p className="text-mut max-w-md mx-auto leading-relaxed">
        This was built for a client, so I can't share screenshots publicly - but I'm happy to
        walk you through how it works on a call.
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
    <article className="pt-24 md:pt-32 pb-24">
      <div className="max-w-5xl mx-auto px-5 md:px-8">
        <Link
          to="/explore/work"
          className="inline-flex items-center gap-2 text-sm text-mut hover:text-ink transition-colors mb-10"
        >
          <ArrowLeft size={15} /> Back to work
        </Link>

        <Reveal>
          <p className="text-xs font-semibold tracking-[0.16em] uppercase text-blue mb-3">
            {project.type === "demo" ? "Live demo" : "Client work"}
          </p>
          <h1 className="font-disp font-semibold tracking-tight text-4xl md:text-6xl mb-5 leading-[1.05]">
            {project.title}
          </h1>
          <p className="text-mut text-lg leading-relaxed max-w-3xl mb-10">{project.summary}</p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 border-y border-line py-6 mb-12 text-sm">
            <div>
              <p className="text-mut text-xs mb-1.5">My role</p>
              <p className="font-medium">{project.role}</p>
            </div>
            <div>
              <p className="text-mut text-xs mb-1.5">Type</p>
              <p className="font-medium">{project.type === "demo" ? "Live product demo" : "Client project"}</p>
            </div>
            <div className="col-span-2">
              <p className="text-mut text-xs mb-1.5">Built with</p>
              <p className="text-mut">{project.stack.join(" · ")}</p>
            </div>
          </div>

          {project.live && (
            <a
              href={project.live}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 bg-blue text-[var(--color-onbrand)] font-medium rounded-full px-6 py-3.5 hover:brightness-110 transition mb-14"
            >
              Try it live <ArrowUpRight size={16} />
            </a>
          )}
        </Reveal>

        <Reveal className="mb-16 md:mb-20">
          {hero ? (
            <div className="rounded-2xl border border-line overflow-hidden bg-panel shadow-lg shadow-black/5">
              <img src={hero.src} alt={hero.alt} className="w-full" decoding="async" />
            </div>
          ) : (
            <ConfidentialPanel />
          )}
        </Reveal>

        <div className="grid md:grid-cols-12 gap-12 md:gap-16 mb-16 md:mb-20">
          <Reveal className="md:col-span-5">
            <h2 className="font-disp font-semibold text-xl tracking-tight mb-3">The challenge</h2>
            <p className="text-mut leading-relaxed">{project.problem}</p>
            <h2 className="font-disp font-semibold text-xl tracking-tight mt-10 mb-3">The result</h2>
            <p className="text-mut leading-relaxed">{project.result}</p>
          </Reveal>

          <Reveal className="md:col-span-7" delay={0.08}>
            <h2 className="font-disp font-semibold text-xl tracking-tight mb-5">What I built</h2>
            <ul className="space-y-4">
              {project.built.map((b) => (
                <li key={b} className="flex gap-3.5 leading-relaxed text-ink/90">
                  <span className="text-blue shrink-0 mt-1">›</span>
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <Reveal className="mb-16 md:mb-20">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {project.metrics.map((m) => (
              <div key={m.label} className="bg-panel border border-line rounded-2xl p-6">
                <p className="font-disp font-semibold text-3xl md:text-4xl text-blue mb-2">{m.value}</p>
                <p className="text-sm text-mut">{m.label}</p>
              </div>
            ))}
          </div>
        </Reveal>

        {shots.length > 0 && (
          <div className="grid sm:grid-cols-2 gap-4 mb-16 md:mb-20">
            {shots.map((img) => (
              <Reveal key={img.src}>
                <div className="rounded-2xl border border-line overflow-hidden bg-panel">
                  <img src={img.src} alt={img.alt} loading="lazy" decoding="async" className="w-full" />
                </div>
              </Reveal>
            ))}
          </div>
        )}

        <Reveal>
          <Link to={`/work/${next.slug}`} className="group block border-t border-line pt-10">
            <p className="text-sm text-mut mb-3">Next project</p>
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

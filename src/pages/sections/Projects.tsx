import { Link } from "react-router-dom";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import { SITE, demos, clientWork, type Project } from "@/data";
import { Reveal, SectionHead, usePageMeta } from "@/lib/ui";

function BuiltWith({ items, max = 5 }: { items: string[]; max?: number }) {
  return (
    <ul className="flex flex-wrap gap-1.5">
      {items.slice(0, max).map((s) => (
        <li key={s} className="text-xs text-mut bg-base border border-line rounded-full px-2.5 py-1">
          {s}
        </li>
      ))}
    </ul>
  );
}

function DemoCard({ project }: { project: Project }) {
  const hero = project.images[0];
  return (
    <div className="group bg-panel border border-line rounded-2xl overflow-hidden hover:border-blue/40 hover:shadow-lg hover:shadow-black/5 transition-all flex flex-col">
      <Link to={`/work/${project.slug}`} className="block overflow-hidden border-b border-line">
        {hero && (
          <img
            src={hero.src}
            alt={hero.alt}
            loading="lazy"
            decoding="async"
            className="w-full aspect-[16/10] object-cover object-top transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
          />
        )}
      </Link>
      <div className="p-5 flex flex-col flex-1">
        <div className="flex items-center gap-2 mb-2">
          <h4 className="font-disp font-semibold text-xl tracking-tight">{project.title}</h4>
          <span className="text-xs text-blue bg-blue/10 rounded-full px-2 py-0.5">Live demo</span>
        </div>
        <p className="text-xs text-mut mb-3">{project.tagline}</p>
        <p className="text-sm text-mut leading-relaxed mb-4 flex-1">{project.summary}</p>
        <BuiltWith items={project.stack} />
        <div className="flex items-center gap-4 mt-4 pt-4 border-t border-line text-sm font-medium">
          {project.live && (
            <a
              href={project.live}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-blue hover:brightness-110"
            >
              <ExternalLink size={15} /> Try it live
            </a>
          )}
          <Link
            to={`/work/${project.slug}`}
            className="inline-flex items-center gap-1.5 text-mut hover:text-ink"
          >
            Read more <ArrowUpRight size={15} />
          </Link>
        </div>
      </div>
    </div>
  );
}

function ClientCard({ project }: { project: Project }) {
  return (
    <Link
      to={`/work/${project.slug}`}
      className="group bg-panel border border-line rounded-2xl p-5 hover:border-blue/40 hover:shadow-lg hover:shadow-black/5 transition-all flex flex-col"
    >
      <p className="text-xs text-mut mb-3">{project.tagline}</p>
      <h4 className="font-disp font-semibold text-lg tracking-tight mb-2 group-hover:text-blue transition-colors">
        {project.title}
      </h4>
      <p className="text-sm text-mut leading-relaxed mb-4 flex-1">{project.summary}</p>
      <BuiltWith items={project.stack} max={4} />
    </Link>
  );
}

export default function Projects() {
  usePageMeta(
    `Work - ${SITE.name}`,
    "Five live demos you can try, plus real production work built for clients.",
  );

  return (
    <div>
      <SectionHead
        eyebrow="Work"
        title="Things I've built"
        intro="Five demos you can click and try right now, plus a selection of real products I've built for clients and companies."
      />

      <Reveal>
        <h3 className="font-disp font-semibold text-2xl tracking-tight mb-1">Try them yourself</h3>
        <p className="text-mut mb-6">Fully working demos - no sign-up, just click and explore.</p>
      </Reveal>
      <div className="grid sm:grid-cols-2 gap-4 mb-14">
        {demos.map((p, i) => (
          <Reveal key={p.slug} delay={i * 0.05}>
            <DemoCard project={p} />
          </Reveal>
        ))}
      </div>

      <Reveal>
        <h3 className="font-disp font-semibold text-2xl tracking-tight mb-1">Built for clients</h3>
        <p className="text-mut mb-6">Production systems running real businesses.</p>
      </Reveal>
      <div className="grid sm:grid-cols-2 gap-4">
        {clientWork.map((p, i) => (
          <Reveal key={p.slug} delay={i * 0.04}>
            <ClientCard project={p} />
          </Reveal>
        ))}
      </div>
    </div>
  );
}

import { Link } from "react-router-dom";
import { ArrowUpRight, ExternalLink, Lock } from "lucide-react";
import { SITE, demos, clientWork, type Project } from "@/data";
import { Reveal, SectionHead, usePageMeta } from "@/lib/ui";

function TechTags({ items, max = 5 }: { items: string[]; max?: number }) {
  return (
    <ul className="flex flex-wrap gap-1.5">
      {items.slice(0, max).map((s) => (
        <li key={s} className="font-mono text-[11px] text-mut border border-line rounded px-2 py-0.5">
          {s}
        </li>
      ))}
    </ul>
  );
}

function DemoCard({ project }: { project: Project }) {
  const hero = project.images[0];
  return (
    <div className="group bg-panel border border-line rounded-xl overflow-hidden hover:border-mut/70 transition-colors flex flex-col">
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
        <div className="flex items-baseline justify-between gap-3 mb-2">
          <h4 className="font-disp font-semibold text-xl tracking-tight">{project.title}</h4>
          <span className="font-mono text-[11px] text-mut whitespace-nowrap">{project.tagline}</span>
        </div>
        <p className="text-sm text-mut leading-relaxed mb-4 flex-1">{project.summary}</p>
        <TechTags items={project.stack} />
        <div className="flex items-center gap-4 mt-4 pt-4 border-t border-line font-mono text-xs">
          {project.live && (
            <a
              href={project.live}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-blue hover:brightness-110"
            >
              <ExternalLink size={13} /> visit now
            </a>
          )}
          <Link
            to={`/work/${project.slug}`}
            className="inline-flex items-center gap-1.5 text-mut hover:text-ink"
          >
            case study <ArrowUpRight size={13} />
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
      className="group bg-panel border border-line rounded-xl p-5 hover:border-mut/70 transition-colors flex flex-col"
    >
      <div className="flex items-center gap-2 font-mono text-[11px] text-mut mb-3">
        <Lock size={11} className="text-amber" /> {project.tagline}
      </div>
      <h4 className="font-disp font-semibold text-lg tracking-tight mb-2 group-hover:text-blue transition-colors">
        {project.title}
      </h4>
      <p className="text-sm text-mut leading-relaxed mb-4 flex-1">{project.summary}</p>
      <TechTags items={project.stack} max={4} />
    </Link>
  );
}

export default function Projects() {
  usePageMeta(
    `Projects - ${SITE.name}`,
    "Five live product demos plus selected production client work.",
  );

  return (
    <div>
      <SectionHead
        method="GET"
        path="/projects"
        comment="things I've shipped"
        title="Projects"
      />

      <Reveal>
        <p className="font-mono text-sm mb-5">
          <span className="text-amber">##</span> <span className="text-blue">live demos</span>{" "}
          <span className="text-mut">// self-seeding, no sign-up wall</span>
        </p>
      </Reveal>
      <div className="grid sm:grid-cols-2 gap-4 mb-14">
        {demos.map((p, i) => (
          <Reveal key={p.slug} delay={i * 0.05}>
            <DemoCard project={p} />
          </Reveal>
        ))}
      </div>

      <Reveal>
        <p className="font-mono text-sm mb-5">
          <span className="text-amber">##</span> <span className="text-blue">selected work</span>{" "}
          <span className="text-mut">// production systems for clients</span>
        </p>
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

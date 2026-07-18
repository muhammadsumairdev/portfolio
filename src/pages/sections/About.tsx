import { Bot, Boxes, Check, CreditCard, GraduationCap } from "lucide-react";
import { SITE, services, competencies, passions, education } from "@/data";
import { Reveal, SectionHead, usePageMeta } from "@/lib/ui";

const ICONS = { ai: Bot, payments: CreditCard, saas: Boxes } as const;

export default function About() {
  usePageMeta(
    `About - ${SITE.name}`,
    "Senior full-stack developer: what I do, core competencies, and education.",
  );

  return (
    <div>
      <SectionHead method="GET" path="/about" comment="who I am" title="About me" />

      <Reveal>
        <div className="space-y-4 text-mut leading-relaxed max-w-2xl">
          <p>{SITE.bio}</p>
          <p>{SITE.bioAlt}</p>
        </div>
      </Reveal>

      <Reveal className="mt-12">
        <h3 className="font-mono text-sm mb-5">
          <span className="text-amber">##</span> <span className="text-blue">what I do</span>
        </h3>
        <div className="grid sm:grid-cols-3 gap-4">
          {services.map((s) => {
            const Icon = ICONS[s.id as keyof typeof ICONS] ?? Boxes;
            return (
              <div key={s.id} className="bg-panel border border-line rounded-xl p-5">
                <Icon size={20} className="text-blue mb-4" />
                <h4 className="font-disp font-semibold text-lg tracking-tight mb-2">{s.title}</h4>
                <p className="text-sm text-mut leading-relaxed">{s.blurb}</p>
              </div>
            );
          })}
        </div>
      </Reveal>

      <Reveal className="mt-12">
        <h3 className="font-mono text-sm mb-5">
          <span className="text-amber">##</span>{" "}
          <span className="text-blue">core competencies</span>
        </h3>
        <ul className="grid sm:grid-cols-2 gap-x-8 gap-y-3">
          {competencies.map((c) => (
            <li key={c} className="flex gap-3 text-sm text-ink/90 leading-relaxed">
              <Check size={16} className="text-emerald-400 shrink-0 mt-0.5" />
              <span>{c}</span>
            </li>
          ))}
        </ul>
      </Reveal>

      <Reveal className="mt-12">
        <h3 className="font-mono text-sm mb-5">
          <span className="text-amber">##</span> <span className="text-blue">education</span>
        </h3>
        <div className="space-y-3">
          {education.map((e) => (
            <div
              key={e.degree}
              className="flex items-start gap-4 bg-panel border border-line rounded-xl p-4"
            >
              <GraduationCap size={18} className="text-amber shrink-0 mt-0.5" />
              <div className="flex-1">
                <p className="font-medium">{e.degree}</p>
                <p className="font-mono text-xs text-mut mt-0.5">{e.org}</p>
              </div>
              <span className="font-mono text-xs text-mut whitespace-nowrap">{e.detail}</span>
            </div>
          ))}
        </div>
      </Reveal>

      <Reveal className="mt-12">
        <h3 className="font-mono text-sm mb-4">
          <span className="text-amber">##</span> <span className="text-blue">passions</span>
        </h3>
        <div className="flex flex-wrap gap-2">
          {passions.map((p) => (
            <span
              key={p}
              className="font-mono text-xs text-mut border border-line rounded-full px-3 py-1.5"
            >
              {p}
            </span>
          ))}
        </div>
      </Reveal>
    </div>
  );
}

import { SITE, skills } from "@/data";
import { Reveal, SectionHead, usePageMeta } from "@/lib/ui";

export default function Skills() {
  usePageMeta(
    `Skills - ${SITE.name}`,
    "Languages, front-end, back-end, databases, payments and DevOps skills.",
  );

  return (
    <div>
      <SectionHead
        method="GET"
        path="/skills"
        comment="the stack I build with"
        title="Skills"
      />

      <div className="space-y-8">
        {skills.map((group, i) => (
          <Reveal key={group.label} delay={i * 0.05}>
            <div className="grid sm:grid-cols-[160px_1fr] gap-3 sm:gap-6">
              <p className="font-mono text-sm text-mut pt-1.5">
                <span className="text-blue">0{i + 1}</span> {group.label}
              </p>
              <div className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="font-mono text-sm text-ink/90 bg-panel border border-line rounded-md px-3 py-1.5 hover:border-blue/50 hover:text-blue transition-colors"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
            {i < skills.length - 1 && <div className="border-b border-line/60 mt-8" />}
          </Reveal>
        ))}
      </div>
    </div>
  );
}

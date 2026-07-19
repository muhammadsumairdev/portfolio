import { SITE, skills } from "@/data";
import { Reveal, SectionHead, usePageMeta } from "@/lib/ui";

export default function Skills() {
  usePageMeta(
    `Skills - ${SITE.name}`,
    "The tools and technologies I use to build fast, reliable web apps.",
  );

  return (
    <div>
      <SectionHead
        eyebrow="Skills"
        title="Tools I build with"
        intro="You don't need to know any of these names - that's my job. But if you're curious, here's the toolkit I reach for to build fast, reliable products."
      />

      <div className="space-y-4">
        {skills.map((group, i) => (
          <Reveal key={group.label} delay={i * 0.05}>
            <div className="bg-panel border border-line rounded-2xl p-5 sm:p-6 grid sm:grid-cols-[180px_1fr] gap-3 sm:gap-6 items-start">
              <p className="font-medium text-ink">{group.label}</p>
              <div className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="text-sm text-mut bg-base border border-line rounded-full px-3 py-1.5 hover:border-blue/40 hover:text-blue transition-colors"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  );
}

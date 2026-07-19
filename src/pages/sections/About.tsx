import {
  Bot,
  CalendarCheck,
  GraduationCap,
  LayoutGrid,
  MessagesSquare,
  ReceiptText,
  Rocket,
  ShoppingBag,
  Wrench,
} from "lucide-react";
import { SITE, services, education } from "@/data";
import { Reveal, SectionHead, usePageMeta } from "@/lib/ui";

const SERVICE_ICONS: Record<string, typeof Bot> = {
  stores: ShoppingBag,
  booking: CalendarCheck,
  invoicing: ReceiptText,
  ai: Bot,
  apps: LayoutGrid,
};

const STEPS = [
  {
    icon: MessagesSquare,
    title: "1 · We talk it through",
    body: "You tell me what you need. I ask the right questions and come back with a clear plan, timeline, and price - no jargon.",
  },
  {
    icon: Wrench,
    title: "2 · I build it in the open",
    body: "I share progress as I go, so you always know where things stand. You see it working, not just hear about it.",
  },
  {
    icon: Rocket,
    title: "3 · We launch & I stick around",
    body: "We go live together, and I'm here afterwards to fix, tweak, and improve as your business grows.",
  },
];

export default function About() {
  usePageMeta(
    `About - ${SITE.name}`,
    "A full-stack developer who builds web apps businesses rely on, from idea to launch.",
  );

  return (
    <div>
      <SectionHead eyebrow="About" title="A developer who ships" intro={SITE.bio} />

      <Reveal>
        <div className="grid sm:grid-cols-[auto_1fr] gap-6 items-center bg-panel border border-line rounded-2xl p-6">
          <img
            src={SITE.avatar}
            alt={SITE.name}
            width={96}
            height={96}
            className="w-24 h-24 rounded-2xl object-cover border border-line"
          />
          <p className="text-mut leading-relaxed">{SITE.bioAlt}</p>
        </div>
      </Reveal>

      {/* how I work */}
      <div className="mt-14">
        <Reveal>
          <h3 className="font-disp font-semibold text-2xl tracking-tight mb-6">How working together works</h3>
        </Reveal>
        <div className="grid sm:grid-cols-3 gap-4">
          {STEPS.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.08}>
              <div className="h-full bg-panel border border-line rounded-2xl p-6">
                <div className="grid place-items-center size-11 rounded-xl bg-blue/10 text-blue mb-4">
                  <s.icon size={20} />
                </div>
                <h4 className="font-medium mb-2">{s.title}</h4>
                <p className="text-sm text-mut leading-relaxed">{s.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      {/* what I can build */}
      <div className="mt-14">
        <Reveal>
          <h3 className="font-disp font-semibold text-2xl tracking-tight mb-2">What I can build for you</h3>
          <p className="text-mut mb-6">From a first idea to a running product - here's where I help most.</p>
        </Reveal>
        <div className="grid sm:grid-cols-2 gap-4">
          {services.map((s, i) => {
            const Icon = SERVICE_ICONS[s.id] ?? LayoutGrid;
            return (
              <Reveal key={s.id} delay={i * 0.05}>
                <div className="h-full bg-panel border border-line rounded-2xl p-6 hover:border-blue/40 transition-colors">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="grid place-items-center size-10 rounded-xl bg-amber/12 text-amber">
                      <Icon size={19} />
                    </div>
                    <h4 className="font-disp font-semibold text-lg tracking-tight">{s.title}</h4>
                  </div>
                  <p className="text-sm text-mut leading-relaxed mb-4">{s.blurb}</p>
                  <ul className="flex flex-wrap gap-1.5">
                    {s.deliverables.map((d) => (
                      <li key={d} className="text-xs text-mut bg-base border border-line rounded-full px-2.5 py-1">
                        {d}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>

      {/* education */}
      <div className="mt-14">
        <Reveal>
          <h3 className="font-disp font-semibold text-2xl tracking-tight mb-6">Education</h3>
        </Reveal>
        <div className="space-y-3">
          {education.map((e, i) => (
            <Reveal key={e.degree} delay={i * 0.05}>
              <div className="flex items-start gap-4 bg-panel border border-line rounded-2xl p-4">
                <GraduationCap size={18} className="text-blue shrink-0 mt-0.5" />
                <div className="flex-1">
                  <p className="font-medium">{e.degree}</p>
                  <p className="text-sm text-mut mt-0.5">{e.org}</p>
                </div>
                <span className="text-sm text-mut whitespace-nowrap">{e.detail}</span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  );
}

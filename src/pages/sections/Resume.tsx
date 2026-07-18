import { Download, Github, Linkedin, Mail, MapPin, Phone } from "lucide-react";
import { SITE, experience, education, skills, competencies } from "@/data";
import { Reveal, SectionHead, usePageMeta } from "@/lib/ui";

export default function Resume() {
  usePageMeta(
    `Resume - ${SITE.name}`,
    "Experience, education and skills. Download or print as PDF.",
  );

  const download = () => {
    if (SITE.cv) window.open(SITE.cv, "_blank");
    else window.print();
  };

  return (
    <div>
      <div className="flex items-start justify-between gap-4 flex-wrap">
        <SectionHead method="GET" path="/resume" comment="the short version" title="Résumé" />
        <button
          onClick={download}
          className="no-print inline-flex items-center gap-2 font-mono text-sm bg-blue text-base font-medium rounded-md px-4 py-2.5 hover:brightness-110 transition shrink-0"
        >
          <Download size={15} /> {SITE.cv ? "Download PDF" : "Save as PDF"}
        </button>
      </div>

      <div className="printable bg-panel/40 border border-line rounded-xl p-6 md:p-8">
        {/* header */}
        <header className="pb-6 border-b border-line">
          <h2 className="font-disp font-bold text-3xl tracking-tight print-ink">{SITE.name}</h2>
          <p className="font-mono text-sm text-blue mt-1">{SITE.title}</p>
          <div className="flex flex-wrap gap-x-5 gap-y-1.5 mt-4 font-mono text-xs text-mut">
            <a href={`mailto:${SITE.email}`} className="inline-flex items-center gap-1.5 hover:text-ink">
              <Mail size={12} /> {SITE.email}
            </a>
            <span className="inline-flex items-center gap-1.5">
              <Phone size={12} /> {SITE.phone}
            </span>
            <a href={SITE.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 hover:text-ink">
              <Github size={12} /> {SITE.githubUser}
            </a>
            <a href={SITE.linkedin} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 hover:text-ink">
              <Linkedin size={12} /> sumair8683
            </a>
            <span className="inline-flex items-center gap-1.5">
              <MapPin size={12} /> {SITE.location}
            </span>
          </div>
        </header>

        {/* summary */}
        <section className="py-6 border-b border-line">
          <p className="text-sm text-mut print-ink leading-relaxed">{SITE.bio}</p>
        </section>

        {/* experience */}
        <section className="py-6 border-b border-line">
          <h3 className="font-mono text-xs uppercase tracking-widest text-amber mb-5">Experience</h3>
          <div className="space-y-6">
            {experience.map((e) => (
              <Reveal key={e.period}>
                <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-0.5">
                  <p className="font-semibold print-ink">
                    {e.role} <span className="text-mut font-normal">· {e.org}</span>
                  </p>
                  <p className="font-mono text-xs text-mut whitespace-nowrap">{e.period}</p>
                </div>
                <p className="text-sm text-mut print-ink leading-relaxed mt-1.5">{e.note}</p>
                <div className="flex flex-wrap gap-1.5 mt-2.5">
                  {e.stack.map((s) => (
                    <span
                      key={s}
                      className="font-mono text-[11px] text-mut border border-line rounded px-1.5 py-0.5"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* skills */}
        <section className="py-6 border-b border-line">
          <h3 className="font-mono text-xs uppercase tracking-widest text-amber mb-4">Skills</h3>
          <div className="space-y-2.5">
            {skills.map((g) => (
              <p key={g.label} className="text-sm print-ink">
                <span className="font-mono text-xs text-mut inline-block w-44 align-top">
                  {g.label}
                </span>
                <span className="text-mut">{g.items.join(" · ")}</span>
              </p>
            ))}
          </div>
        </section>

        {/* competencies + education */}
        <section className="pt-6 grid sm:grid-cols-2 gap-8">
          <div>
            <h3 className="font-mono text-xs uppercase tracking-widest text-amber mb-4">
              Core competencies
            </h3>
            <ul className="space-y-2">
              {competencies.slice(0, 6).map((c) => (
                <li key={c} className="text-sm text-mut print-ink flex gap-2">
                  <span className="text-blue">›</span> {c}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="font-mono text-xs uppercase tracking-widest text-amber mb-4">Education</h3>
            <ul className="space-y-3">
              {education.map((e) => (
                <li key={e.degree} className="text-sm">
                  <p className="print-ink">{e.degree}</p>
                  <p className="font-mono text-xs text-mut">
                    {e.org} · {e.detail}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </div>
    </div>
  );
}

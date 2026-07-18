import { useEffect, useState, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { ArrowRight, Check, Copy } from "lucide-react";
import { CountUp, EASE, Magnetic, usePageMeta, useTyped } from "@/lib/ui";
import { SITE } from "@/data";
import { SocialRow } from "@/components/socials";

const TITLE = "Senior Full-Stack Developer";

/* colour the framework names inside the typed subtitle line */
function highlight(text: string): ReactNode[] {
  const terms: [string, string][] = [
    ["Next.js", "text-blue"],
    ["React", "text-blue"],
    ["Node.js", "text-amber"],
    ["NestJS", "text-amber"],
    ["Laravel", "text-blue"],
  ];
  let nodes: ReactNode[] = [text];
  for (const [term, cls] of terms) {
    nodes = nodes.flatMap((node) => {
      if (typeof node !== "string") return [node];
      const out: ReactNode[] = [];
      let rest = node;
      let key = 0;
      let idx = rest.indexOf(term);
      while (idx !== -1) {
        out.push(rest.slice(0, idx));
        out.push(
          <span key={term + key++} className={cls}>
            {term}
          </span>,
        );
        rest = rest.slice(idx + term.length);
        idx = rest.indexOf(term);
      }
      out.push(rest);
      return out;
    });
  }
  return nodes;
}

function CopyEmail() {
  const [copied, setCopied] = useState(false);
  return (
    <button
      onClick={() =>
        navigator.clipboard.writeText(SITE.email).then(() => {
          setCopied(true);
          setTimeout(() => setCopied(false), 2000);
        })
      }
      className="inline-flex items-center gap-2 font-mono text-sm text-mut border border-line rounded-md px-4 py-2.5 hover:border-mut hover:text-ink transition-colors"
    >
      {copied ? (
        <>
          <Check size={15} className="text-emerald-400" /> copied
        </>
      ) : (
        <>
          <Copy size={15} /> {SITE.email}
        </>
      )}
    </button>
  );
}

export default function Landing() {
  usePageMeta(
    `${SITE.name} - ${SITE.title}`,
    SITE.bio,
  );

  const [start, setStart] = useState(false);
  useEffect(() => {
    const id = setTimeout(() => setStart(true), 500);
    return () => clearTimeout(id);
  }, []);

  const subtitle = useTyped(SITE.subtitle, start, 55);
  const revealed = subtitle.done;

  return (
    <section className="min-h-[100svh] flex flex-col justify-center py-24">
      <div className="max-w-5xl mx-auto px-5 md:px-8 w-full">
        <motion.div
          className="flex items-center gap-4 mb-8"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: EASE }}
        >
          <img
            src={SITE.avatar}
            alt={SITE.name}
            width={56}
            height={56}
            className="size-14 rounded-xl border border-line object-cover"
          />
          <p className="font-mono text-sm text-mut">
            <span className="text-blue">{SITE.githubUser}</span>
            <span className="text-amber">@</span>dev:<span className="text-amber">~</span>$ whoami
          </p>
        </motion.div>

        <motion.h1
          className="font-disp font-bold tracking-tight leading-[1.04] text-[clamp(2.6rem,8vw,5.5rem)] mb-4"
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: EASE, delay: 0.1 }}
        >
          {SITE.name.split(" ")[0]}{" "}
          <span className="text-transparent" style={{ WebkitTextStroke: "1.5px var(--color-blue)" }}>
            {SITE.name.split(" ").slice(1).join(" ")}
          </span>
        </motion.h1>

        <p className="font-mono text-mut text-[clamp(1rem,2.4vw,1.4rem)] min-h-[1.5em] mb-6">
          {TITLE} <span className="text-line">·</span> {highlight(subtitle.typed)}
          {!subtitle.done && <span className="caret" aria-hidden />}
        </p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={revealed ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: EASE }}
        >
          <p className="text-mut leading-relaxed max-w-2xl mb-8">{SITE.bio}</p>

          <div className="flex flex-wrap items-center gap-4 mb-8">
            <SocialRow />
            <CopyEmail />
            <span className="relative inline-flex items-center gap-2.5 font-mono text-xs text-mut border border-line rounded-full px-4 py-2">
              <span className="relative inline-flex size-2 rounded-full bg-emerald-400 text-emerald-400 pulse-dot" />
              Available for projects
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-8 mb-12">
            {[
              { to: 6, suffix: "+", label: "years shipping" },
              { to: 15, suffix: "+", label: "production projects" },
              { to: 5, suffix: "", label: "live demos" },
            ].map((s) => (
              <div key={s.label}>
                <CountUp to={s.to} suffix={s.suffix} className="font-disp font-semibold text-2xl md:text-3xl" />
                <span className="block font-mono text-[11px] text-mut mt-0.5">{s.label}</span>
              </div>
            ))}
          </div>

          <Magnetic>
            <Link
              to="/explore/about"
              className="group inline-flex items-center gap-3 bg-amber text-base font-semibold rounded-lg px-7 py-4 hover:brightness-110 transition text-lg"
            >
              Explore
              <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
            </Link>
          </Magnetic>
          <p className="font-mono text-xs text-mut mt-3">
            // about · skills · projects · repositories · résumé
          </p>
        </motion.div>
      </div>
    </section>
  );
}

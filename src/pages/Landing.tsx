import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { ArrowRight, Check, Copy, Sparkles } from "lucide-react";
import { CountUp, EASE, Magnetic, usePageMeta } from "@/lib/ui";
import { SITE } from "@/data";
import { SocialRow } from "@/components/socials";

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
      className="inline-flex items-center gap-2 text-sm text-mut border border-line rounded-full px-4 py-2.5 hover:border-blue/40 hover:text-ink transition-colors"
    >
      {copied ? (
        <>
          <Check size={15} className="text-emerald-500" /> Email copied
        </>
      ) : (
        <>
          <Copy size={15} /> {SITE.email}
        </>
      )}
    </button>
  );
}

const fade = {
  initial: { opacity: 0, y: 22 },
  animate: { opacity: 1, y: 0 },
};

export default function Landing() {
  usePageMeta(`${SITE.name} - ${SITE.title}`, SITE.heroPitch);

  return (
    <>
      {/* slim, friendly top bar */}
      <header className="absolute top-0 inset-x-0 z-20">
        <div className="max-w-6xl mx-auto px-5 md:px-8 h-20 flex items-center justify-between">
          <Link to="/" className="font-disp font-semibold text-xl tracking-tight">
            Sumair<span className="text-blue">.</span>
          </Link>
          <nav className="flex items-center gap-6 text-sm">
            <Link to="/explore/work" className="text-mut hover:text-ink transition-colors hidden sm:inline">
              Work
            </Link>
            <Link to="/explore/about" className="text-mut hover:text-ink transition-colors hidden sm:inline">
              About
            </Link>
            <Link
              to="/explore/contact"
              className="bg-blue text-[var(--color-onbrand)] font-medium rounded-full px-4 py-2 hover:brightness-110 transition"
            >
              Get in touch
            </Link>
          </nav>
        </div>
      </header>

      <section className="min-h-[100svh] flex items-center py-28">
        <div className="max-w-6xl mx-auto px-5 md:px-8 w-full grid md:grid-cols-[1.15fr_0.85fr] gap-12 md:gap-16 items-center">
          {/* text */}
          <div>
            <motion.span
              {...fade}
              transition={{ duration: 0.5, ease: EASE }}
              className="inline-flex items-center gap-2 text-sm font-medium text-blue bg-blue/10 rounded-full px-3.5 py-1.5 mb-6"
            >
              <Sparkles size={14} /> Full-stack developer · 6+ years
            </motion.span>

            <motion.h1
              {...fade}
              transition={{ duration: 0.6, ease: EASE, delay: 0.08 }}
              className="font-disp font-semibold tracking-tight leading-[1.05] text-[clamp(2.4rem,6vw,4.25rem)] mb-6"
            >
              {SITE.heroHeadline}
            </motion.h1>

            <motion.p
              {...fade}
              transition={{ duration: 0.6, ease: EASE, delay: 0.16 }}
              className="text-lg text-mut leading-relaxed max-w-xl mb-8"
            >
              {SITE.heroPitch}
            </motion.p>

            <motion.div
              {...fade}
              transition={{ duration: 0.6, ease: EASE, delay: 0.24 }}
              className="flex flex-wrap items-center gap-3 mb-8"
            >
              <Magnetic>
                <Link
                  to="/explore/work"
                  className="group inline-flex items-center gap-2.5 bg-blue text-[var(--color-onbrand)] font-medium rounded-full px-6 py-3.5 hover:brightness-110 transition text-base"
                >
                  See my work
                  <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
                </Link>
              </Magnetic>
              <Link
                to="/explore/contact"
                className="inline-flex items-center gap-2 border border-line rounded-full px-6 py-3.5 hover:border-blue/40 hover:text-ink text-mut transition-colors text-base"
              >
                Get in touch
              </Link>
            </motion.div>

            <motion.div
              {...fade}
              transition={{ duration: 0.6, ease: EASE, delay: 0.32 }}
              className="flex flex-wrap items-center gap-3"
            >
              <CopyEmail />
              <SocialRow />
            </motion.div>
          </div>

          {/* photo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, ease: EASE, delay: 0.15 }}
            className="relative w-fit mx-auto md:ml-auto md:mr-0 order-first md:order-last"
          >
            <div className="absolute -inset-4 -z-10 rounded-[2rem] bg-gradient-to-br from-blue/15 via-amber/10 to-transparent blur-2xl" />
            <div className="relative w-fit rounded-[1.75rem] border border-line bg-panel p-2.5 shadow-xl shadow-black/5">
              <img
                src={SITE.avatarFlipped}
                alt={SITE.name}
                width={320}
                height={320}
                className="w-56 h-56 md:w-72 md:h-72 rounded-[1.35rem] object-cover"
              />
            </div>
            {/* trust stats card */}
            <div className="absolute -bottom-6 -left-4 md:-left-8 bg-panel border border-line rounded-2xl shadow-lg shadow-black/5 px-5 py-3.5 flex gap-5">
              {[
                { to: 6, suffix: "+", label: "years" },
                { to: 15, suffix: "+", label: "projects" },
                { to: 5, suffix: "", label: "live demos" },
              ].map((s) => (
                <div key={s.label} className="text-center">
                  <CountUp to={s.to} suffix={s.suffix} className="font-disp font-semibold text-2xl block leading-none" />
                  <span className="text-[11px] text-mut">{s.label}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}

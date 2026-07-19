import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  animate,
  motion,
  useInView,
  useReducedMotion,
  useSpring,
} from "motion/react";
import type Lenis from "lenis";

export const EASE = [0.22, 1, 0.36, 1] as const;

/* ---- lenis singleton so nav/footer/hash links can drive smooth scroll ---- */
let lenisRef: Lenis | null = null;
export const setLenis = (l: Lenis | null) => (lenisRef = l);

export function scrollToTarget(target: string | number, immediate = false) {
  if (lenisRef) {
    lenisRef.scrollTo(target, { offset: typeof target === "string" ? -72 : 0, immediate });
    return;
  }
  if (typeof target === "number") {
    window.scrollTo({ top: target, behavior: immediate ? "auto" : "smooth" });
  } else {
    document.querySelector(target)?.scrollIntoView({ behavior: immediate ? "auto" : "smooth" });
  }
}

/* ---- page <title> / description ---- */
export function usePageMeta(title: string, description?: string) {
  useEffect(() => {
    document.title = title;
    if (description) {
      document.querySelector('meta[name="description"]')?.setAttribute("content", description);
    }
  }, [title, description]);
}

/* ---- scroll reveal (once, y: 24, fade) ---- */
export function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, ease: EASE, delay }}
    >
      {children}
    </motion.div>
  );
}

/* ---- friendly section header: eyebrow + serif heading + optional intro ---- */
export function SectionHead({
  eyebrow,
  title,
  intro,
}: {
  eyebrow: string;
  title: string;
  intro?: string;
}) {
  return (
    <Reveal className="mb-10 md:mb-12">
      <p className="text-xs font-semibold tracking-[0.16em] uppercase text-blue mb-3">{eyebrow}</p>
      <h2 className="font-disp font-semibold tracking-tight text-[2rem] md:text-[2.75rem] leading-[1.08]">
        {title}
      </h2>
      {intro && <p className="text-mut leading-relaxed max-w-2xl mt-4 text-lg">{intro}</p>}
    </Reveal>
  );
}

/* ---- magnetic hover for primary CTAs ---- */
export function Magnetic({
  children,
  strength = 0.25,
  className,
}: {
  children: ReactNode;
  strength?: number;
  className?: string;
}) {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const x = useSpring(0, { stiffness: 200, damping: 18 });
  const y = useSpring(0, { stiffness: 200, damping: 18 });

  const canHover =
    typeof window !== "undefined" && window.matchMedia("(hover: hover)").matches;

  if (reduced || !canHover) return <div className={className}>{children}</div>;

  return (
    <motion.div
      ref={ref}
      className={className}
      style={{ x, y, display: "inline-block" }}
      onPointerMove={(e) => {
        const r = ref.current!.getBoundingClientRect();
        x.set((e.clientX - r.left - r.width / 2) * strength);
        y.set((e.clientY - r.top - r.height / 2) * strength);
      }}
      onPointerLeave={() => {
        x.set(0);
        y.set(0);
      }}
    >
      {children}
    </motion.div>
  );
}

/* ---- count-up stat ---- */
export function CountUp({
  to,
  suffix = "",
  className,
}: {
  to: number;
  suffix?: string;
  className?: string;
}) {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const [val, setVal] = useState(reduced ? to : 0);

  useEffect(() => {
    if (!inView || reduced) return;
    const controls = animate(0, to, {
      duration: 1.4,
      ease: EASE,
      onUpdate: (v) => setVal(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, reduced, to]);

  return (
    <span ref={ref} className={className}>
      {reduced ? to : val}
      {suffix}
    </span>
  );
}

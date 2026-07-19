import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "motion/react";
import {
  Briefcase,
  ChevronDown,
  Code2,
  FileText,
  Mail,
  User,
  Wrench,
} from "lucide-react";
import { SITE } from "@/data";
import { EASE } from "@/lib/ui";
import { SocialRow } from "./socials";

export const SECTIONS = [
  { slug: "about", label: "About", icon: User },
  { slug: "skills", label: "Skills", icon: Wrench },
  { slug: "work", label: "Work", icon: Briefcase },
  { slug: "repositories", label: "Code", icon: Code2 },
  { slug: "resume", label: "Résumé", icon: FileText },
  { slug: "contact", label: "Contact", icon: Mail },
] as const;

function NavList({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <nav className="flex flex-col gap-1" aria-label="Sections">
      {SECTIONS.map((s) => (
        <NavLink
          key={s.slug}
          to={`/explore/${s.slug}`}
          onClick={onNavigate}
          className={({ isActive }) =>
            `group flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-[15px] transition-colors ${
              isActive
                ? "bg-blue/10 text-ink font-medium"
                : "text-mut hover:text-ink hover:bg-blue/5"
            }`
          }
        >
          {({ isActive }) => (
            <>
              <s.icon size={18} className={isActive ? "text-blue" : "text-mut group-hover:text-blue"} />
              <span>{s.label}</span>
            </>
          )}
        </NavLink>
      ))}
    </nav>
  );
}

function ProfileCard() {
  return (
    <div>
      <Link to="/" className="inline-block group">
        <img
          src={SITE.avatar}
          alt={SITE.name}
          width={88}
          height={88}
          className="w-[88px] h-[88px] rounded-2xl border border-line object-cover shadow-sm mb-4"
        />
      </Link>
      <p className="font-disp font-semibold text-2xl tracking-tight leading-tight">{SITE.name}</p>
      <p className="text-sm text-mut mt-1">{SITE.title}</p>
      <p className="text-xs text-mut/80 mt-1">{SITE.location}</p>
      <span className="mt-4 inline-flex items-center gap-2 text-xs font-medium text-mut border border-line rounded-full px-3 py-1.5">
        <span className="relative inline-flex size-2 rounded-full bg-emerald-500 text-emerald-500 pulse-dot" />
        Available for projects
      </span>
    </div>
  );
}

export default function ProfileSidebar() {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const current = SECTIONS.find((s) => pathname.includes(s.slug))?.label ?? "Menu";

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      {/* desktop: sticky rail */}
      <aside className="hidden md:flex flex-col gap-7 sticky top-24 h-fit">
        <ProfileCard />
        <NavList />
        <Link
          to="/explore/contact"
          className="inline-flex items-center justify-center gap-2 bg-blue text-[var(--color-onbrand)] font-medium rounded-xl px-4 py-3 hover:brightness-110 transition text-sm"
        >
          <Mail size={16} /> Get in touch
        </Link>
        <SocialRow />
      </aside>

      {/* mobile: labeled menu bar + dropdown */}
      <div className="md:hidden sticky top-16 z-30 -mx-5 px-5 py-3 bg-base/90 backdrop-blur border-b border-line">
        <button
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          className="w-full flex items-center justify-between"
        >
          <span className="flex items-center gap-3">
            <img
              src={SITE.avatar}
              alt=""
              width={32}
              height={32}
              className="size-8 rounded-lg object-cover border border-line"
            />
            <span className="text-sm">
              <span className="text-mut">Menu · </span>
              <span className="font-medium text-ink">{current}</span>
            </span>
          </span>
          <ChevronDown size={18} className={`text-mut transition-transform ${open ? "rotate-180" : ""}`} />
        </button>
        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25, ease: EASE }}
              className="overflow-hidden"
            >
              <div className="pt-3 pb-1">
                <NavList onNavigate={() => setOpen(false)} />
              </div>
              <div className="py-3">
                <SocialRow />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </>
  );
}

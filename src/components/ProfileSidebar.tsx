import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "motion/react";
import { ChevronDown, FolderTree } from "lucide-react";
import { SITE } from "@/data";
import { EASE } from "@/lib/ui";
import { SocialRow } from "./socials";

export const SECTIONS = [
  { slug: "about", label: "about" },
  { slug: "skills", label: "skills" },
  { slug: "projects", label: "projects" },
  { slug: "repositories", label: "repositories" },
  { slug: "resume", label: "resume" },
] as const;

function NavList({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <nav className="flex flex-col gap-0.5" aria-label="Explorer sections">
      {SECTIONS.map((s, i) => (
        <NavLink
          key={s.slug}
          to={`/explore/${s.slug}`}
          onClick={onNavigate}
          className={({ isActive }) =>
            `group flex items-center gap-3 rounded-md px-3 py-2.5 font-mono text-sm transition-colors ${
              isActive ? "bg-blue/10 text-ink" : "text-mut hover:text-ink hover:bg-panel"
            }`
          }
        >
          {({ isActive }) => (
            <>
              <span className={`w-5 ${isActive ? "text-amber" : "text-line group-hover:text-mut"}`}>
                0{i + 1}
              </span>
              <span className={isActive ? "text-blue" : ""}>{isActive ? "›" : " "}</span>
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
    <Link to="/" className="block group">
      <img
        src={SITE.avatar}
        alt={SITE.name}
        width={72}
        height={72}
        className="w-[72px] h-[72px] rounded-xl border border-line object-cover mb-4"
      />
      <p className="font-disp font-semibold text-xl tracking-tight group-hover:text-blue transition-colors">
        {SITE.name}
      </p>
      <p className="font-mono text-xs text-mut mt-1">{SITE.title}</p>
      <p className="font-mono text-[11px] text-mut/80 mt-0.5">{SITE.location}</p>
    </Link>
  );
}

export default function ProfileSidebar() {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const current = SECTIONS.find((s) => pathname.includes(s.slug))?.label ?? "explore";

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
      <aside className="hidden md:flex flex-col gap-8 sticky top-24 h-fit">
        <ProfileCard />
        <div>
          <p className="font-mono text-[11px] uppercase tracking-widest text-mut/70 mb-2 px-3">
            explorer
          </p>
          <NavList />
        </div>
        <div className="px-3">
          <SocialRow />
        </div>
      </aside>

      {/* mobile: top bar + drawer */}
      <div className="md:hidden sticky top-16 z-30 -mx-5 px-5 py-3 bg-base/85 backdrop-blur border-b border-line">
        <button
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          className="w-full flex items-center justify-between font-mono text-sm"
        >
          <span className="flex items-center gap-2.5 text-ink">
            <FolderTree size={16} className="text-blue" />
            explorer / <span className="text-amber">{current}</span>
          </span>
          <ChevronDown
            size={16}
            className={`text-mut transition-transform ${open ? "rotate-180" : ""}`}
          />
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
              <div className="pt-3 pb-1 flex items-center gap-3">
                <img
                  src={SITE.avatar}
                  alt={SITE.name}
                  width={40}
                  height={40}
                  className="size-10 rounded-lg border border-line object-cover"
                />
                <div>
                  <p className="font-disp font-semibold">{SITE.name}</p>
                  <p className="font-mono text-[11px] text-mut">{SITE.title}</p>
                </div>
              </div>
              <div className="py-3">
                <NavList onNavigate={() => setOpen(false)} />
              </div>
              <div className="pb-2">
                <SocialRow />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </>
  );
}

import { Link } from "react-router-dom";
import { ArrowUp } from "lucide-react";
import { SITE } from "@/data";
import { scrollToTarget } from "@/lib/ui";
import { SECTIONS } from "@/components/ProfileSidebar";

export default function Footer() {
  return (
    <footer className="no-print border-t border-line overflow-hidden mt-auto">
      <div className="max-w-6xl mx-auto px-5 md:px-8 pt-12 pb-8">
        <nav className="flex flex-wrap gap-x-6 gap-y-2 mb-8 font-mono text-sm">
          {SECTIONS.map((s) => (
            <Link key={s.slug} to={`/explore/${s.slug}`} className="text-mut hover:text-ink transition-colors">
              {s.label}
            </Link>
          ))}
        </nav>
        <p
          aria-hidden
          className="font-disp font-bold tracking-tight leading-none select-none text-[15vw] md:text-[12vw] text-transparent"
          style={{ WebkitTextStroke: "1px var(--color-hair)" }}
        >
          {SITE.name.split(" ")[1]?.toUpperCase() ?? "SUMAIR"}
        </p>
      </div>
      <div className="border-t border-line">
        <div className="max-w-6xl mx-auto px-5 md:px-8 h-14 flex items-center justify-between font-mono text-xs text-mut">
          <span>© 2026 {SITE.name} - React · TypeScript · Motion</span>
          <button
            onClick={() => scrollToTarget(0)}
            aria-label="Back to top"
            className="flex items-center gap-2 hover:text-ink transition-colors"
          >
            <span className="hidden sm:inline">top</span>
            <ArrowUp size={14} />
          </button>
        </div>
      </div>
    </footer>
  );
}

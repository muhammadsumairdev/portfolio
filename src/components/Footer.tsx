import { Link } from "react-router-dom";
import { ArrowUp } from "lucide-react";
import { SITE } from "@/data";
import { scrollToTarget } from "@/lib/ui";
import { SECTIONS } from "@/components/ProfileSidebar";
import { SocialRow } from "@/components/socials";

export default function Footer() {
  return (
    <footer className="no-print border-t border-line mt-auto">
      <div className="max-w-6xl mx-auto px-5 md:px-8 py-12">
        <div className="flex flex-col md:flex-row gap-8 md:items-end md:justify-between">
          <div>
            <p className="font-disp font-semibold text-2xl tracking-tight mb-3">
              Let's build something together.
            </p>
            <Link
              to="/explore/contact"
              className="inline-flex items-center gap-2 bg-blue text-[var(--color-onbrand)] font-medium rounded-full px-5 py-2.5 hover:brightness-110 transition text-sm"
            >
              Get in touch
            </Link>
          </div>
          <SocialRow />
        </div>

        <div className="border-t border-line mt-10 pt-6 flex flex-col sm:flex-row gap-4 sm:items-center sm:justify-between text-sm text-mut">
          <nav className="flex flex-wrap gap-x-5 gap-y-2">
            {SECTIONS.map((s) => (
              <Link key={s.slug} to={`/explore/${s.slug}`} className="hover:text-ink transition-colors">
                {s.label}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-4">
            <span>© 2026 {SITE.name}</span>
            <button
              onClick={() => scrollToTarget(0)}
              aria-label="Back to top"
              className="inline-flex items-center gap-1.5 hover:text-ink transition-colors"
            >
              Top <ArrowUp size={14} />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}

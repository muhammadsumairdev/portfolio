import { Github, Linkedin, Mail, Phone } from "lucide-react";
import { SITE } from "@/data";

export const SOCIALS = [
  { label: "GitHub", href: SITE.github, icon: Github, external: true },
  { label: "LinkedIn", href: SITE.linkedin, icon: Linkedin, external: true },
  { label: "Email", href: `mailto:${SITE.email}`, icon: Mail, external: false },
  { label: "Phone", href: `tel:${SITE.phone.replace(/[^+\d]/g, "")}`, icon: Phone, external: false },
] as const;

export function SocialRow({ size = 18, className = "" }: { size?: number; className?: string }) {
  return (
    <div className={`flex flex-wrap items-center gap-3 ${className}`}>
      {SOCIALS.map((s) => (
        <a
          key={s.label}
          href={s.href}
          {...(s.external ? { target: "_blank", rel: "noreferrer" } : {})}
          aria-label={s.label}
          title={s.label}
          className="grid place-items-center size-9 rounded-md border border-line text-mut hover:text-ink hover:border-mut transition-colors"
        >
          <s.icon size={size} />
        </a>
      ))}
    </div>
  );
}

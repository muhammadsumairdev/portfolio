import { Github, Linkedin, Mail, MessageCircle } from "lucide-react";
import { SITE } from "@/data";

export const SOCIALS = [
  { label: "Email", href: `mailto:${SITE.email}`, icon: Mail, external: false },
  { label: "WhatsApp", href: `https://wa.me/${SITE.whatsapp}`, icon: MessageCircle, external: true },
  { label: "LinkedIn", href: SITE.linkedin, icon: Linkedin, external: true },
  { label: "GitHub", href: SITE.github, icon: Github, external: true },
] as const;

export function SocialRow({ size = 18, className = "" }: { size?: number; className?: string }) {
  return (
    <div className={`flex flex-wrap items-center gap-2.5 ${className}`}>
      {SOCIALS.map((s) => (
        <a
          key={s.label}
          href={s.href}
          {...(s.external ? { target: "_blank", rel: "noreferrer" } : {})}
          aria-label={s.label}
          title={s.label}
          className="grid place-items-center size-10 rounded-full border border-line text-mut hover:text-blue hover:border-blue/40 hover:bg-blue/5 transition-colors"
        >
          <s.icon size={size} />
        </a>
      ))}
    </div>
  );
}

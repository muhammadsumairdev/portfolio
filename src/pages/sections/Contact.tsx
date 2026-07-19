import { useState } from "react";
import { ArrowUpRight, CheckCircle2, Copy, Linkedin, Mail, MessageCircle } from "lucide-react";
import { SITE } from "@/data";
import { Reveal, SectionHead, usePageMeta } from "@/lib/ui";

export default function Contact() {
  usePageMeta(`Contact - ${SITE.name}`, "Get in touch - I reply within 24 hours.");

  const [copied, setCopied] = useState(false);
  const copyEmail = () =>
    navigator.clipboard.writeText(SITE.email).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });

  return (
    <div>
      <SectionHead
        eyebrow="Contact"
        title="Let's build something"
        intro="Have a project in mind, or just want to see if it's a fit? Reach out any way you like - I reply within 24 hours, usually much sooner."
      />

      <div className="grid sm:grid-cols-2 gap-4 max-w-2xl">
        {/* WhatsApp - primary */}
        <Reveal>
          <a
            href={`https://wa.me/${SITE.whatsapp}`}
            target="_blank"
            rel="noreferrer"
            className="group h-full flex flex-col justify-between gap-6 bg-blue text-[var(--color-onbrand)] rounded-2xl p-6 hover:brightness-110 transition"
          >
            <span className="grid place-items-center size-12 rounded-xl bg-[var(--color-onbrand)]/15">
              <MessageCircle size={22} />
            </span>
            <span>
              <span className="flex items-center gap-1.5 font-disp font-semibold text-xl tracking-tight">
                WhatsApp <ArrowUpRight size={18} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
              <span className="block text-sm text-[var(--color-onbrand)]/80 mt-1">Fastest way to reach me - chat directly.</span>
            </span>
          </a>
        </Reveal>

        {/* Email */}
        <Reveal delay={0.06}>
          <div className="h-full flex flex-col justify-between gap-6 bg-panel border border-line rounded-2xl p-6">
            <span className="grid place-items-center size-12 rounded-xl bg-blue/10 text-blue">
              <Mail size={22} />
            </span>
            <div>
              <p className="font-disp font-semibold text-xl tracking-tight">Email</p>
              <p className="text-sm text-mut mt-1 mb-3 break-words">{SITE.email}</p>
              <div className="flex flex-wrap gap-2">
                <a
                  href={`mailto:${SITE.email}?subject=Project enquiry`}
                  className="inline-flex items-center gap-1.5 text-sm bg-blue text-[var(--color-onbrand)] font-medium rounded-full px-4 py-2 hover:brightness-110 transition"
                >
                  <Mail size={14} /> Write
                </a>
                <button
                  onClick={copyEmail}
                  className="inline-flex items-center gap-1.5 text-sm border border-line rounded-full px-4 py-2 text-mut hover:text-ink hover:border-blue/40 transition-colors"
                >
                  {copied ? <CheckCircle2 size={14} className="text-emerald-500" /> : <Copy size={14} />}
                  {copied ? "Copied" : "Copy"}
                </button>
              </div>
            </div>
          </div>
        </Reveal>

        {/* LinkedIn */}
        <Reveal delay={0.12}>
          <a
            href={SITE.linkedin}
            target="_blank"
            rel="noreferrer"
            className="group h-full flex items-center gap-4 bg-panel border border-line rounded-2xl p-6 hover:border-blue/40 transition-colors"
          >
            <span className="grid place-items-center size-12 rounded-xl bg-blue/10 text-blue">
              <Linkedin size={22} />
            </span>
            <span>
              <span className="flex items-center gap-1.5 font-disp font-semibold text-xl tracking-tight">
                LinkedIn <ArrowUpRight size={16} className="text-mut transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
              <span className="block text-sm text-mut mt-1">Connect and see my background.</span>
            </span>
          </a>
        </Reveal>

        {/* Availability */}
        <Reveal delay={0.18}>
          <div className="h-full flex items-center gap-3 bg-emerald-500/5 border border-emerald-500/20 rounded-2xl p-6">
            <span className="relative inline-flex size-2.5 rounded-full bg-emerald-500 text-emerald-500 pulse-dot ml-1" />
            <span className="text-sm">
              <span className="block font-medium text-ink">Available for new projects</span>
              <span className="block text-mut">{SITE.location}</span>
            </span>
          </div>
        </Reveal>
      </div>
    </div>
  );
}

import { Link } from "react-router-dom";
import { ArrowLeft, Compass } from "lucide-react";
import { usePageMeta } from "@/lib/ui";

export default function NotFound() {
  usePageMeta("Page not found · Sumair");

  return (
    <section className="min-h-[80svh] flex items-center pt-16">
      <div className="max-w-5xl mx-auto px-5 md:px-8 w-full text-center">
        <div className="grid place-items-center size-16 rounded-2xl bg-blue/10 text-blue mx-auto mb-6">
          <Compass size={30} />
        </div>
        <p className="font-disp font-semibold tracking-tight text-[clamp(3rem,12vw,7rem)] leading-none mb-4">404</p>
        <p className="text-mut text-lg mb-10 max-w-md mx-auto">
          This page took a wrong turn. Let's get you back to something useful.
        </p>
        <Link
          to="/"
          className="inline-flex items-center gap-2 bg-blue text-[var(--color-onbrand)] font-medium rounded-full px-6 py-3.5 hover:brightness-110 transition"
        >
          <ArrowLeft size={16} /> Back home
        </Link>
      </div>
    </section>
  );
}

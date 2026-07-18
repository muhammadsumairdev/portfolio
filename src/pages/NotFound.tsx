import { Link, useLocation } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { usePageMeta } from "@/lib/ui";

export default function NotFound() {
  const { pathname } = useLocation();
  usePageMeta("404 - route not found · Sumair");

  return (
    <section className="min-h-[80svh] flex items-center pt-16">
      <div className="max-w-6xl mx-auto px-5 md:px-8 w-full">
        <p className="font-mono text-sm text-mut mb-6">
          <span className="text-blue">sumair@dev</span>:<span className="text-amber">~</span>$ curl
          sumair.dev{pathname}
        </p>
        <h1 className="font-disp font-bold tracking-tight text-[clamp(4rem,18vw,12rem)] leading-none mb-4">
          404
        </h1>
        <p className="font-mono text-mut mb-10">
          <span className="text-amber">error:</span> route not found - nothing is served here.
        </p>
        <Link
          to="/"
          className="inline-flex items-center gap-2 font-mono text-sm bg-blue text-base font-medium rounded-md px-6 py-3.5 hover:brightness-110 transition"
        >
          <ArrowLeft size={15} /> cd ~
        </Link>
      </div>
    </section>
  );
}

import { useEffect } from "react";
import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import Lenis from "lenis";
import { EASE, scrollToTarget, setLenis } from "@/lib/ui";
import Footer from "@/components/Footer";
import Landing from "@/pages/Landing";
import Explore from "@/pages/Explore";
import About from "@/pages/sections/About";
import Skills from "@/pages/sections/Skills";
import Projects from "@/pages/sections/Projects";
import Repositories from "@/pages/sections/Repositories";
import Resume from "@/pages/sections/Resume";
import Contact from "@/pages/sections/Contact";
import CaseStudy from "@/pages/CaseStudy";
import NotFound from "@/pages/NotFound";

export default function App() {
  const location = useLocation();
  const reduced = useReducedMotion();

  // route-transition key: keep the whole /explore area mounted so the sidebar
  // persists - only re-run the wipe on top-level route changes.
  const routeKey = location.pathname.startsWith("/explore")
    ? "explore"
    : location.pathname.startsWith("/work")
      ? location.pathname
      : location.pathname;

  useEffect(() => {
    if (reduced) return;
    const lenis = new Lenis({ lerp: 0.12 });
    setLenis(lenis);
    let raf = requestAnimationFrame(function loop(time) {
      lenis.raf(time);
      raf = requestAnimationFrame(loop);
    });
    return () => {
      cancelAnimationFrame(raf);
      lenis.destroy();
      setLenis(null);
    };
  }, [reduced]);

  useEffect(() => {
    scrollToTarget(0, true);
  }, [location.pathname]);

  return (
    <div className="min-h-screen flex flex-col">
      <AnimatePresence mode="wait">
        <motion.main
          key={routeKey}
          className="flex-1"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
          <motion.div
            aria-hidden
            className="no-print fixed inset-0 z-[60] bg-panel pointer-events-none"
            style={{ transformOrigin: "top" }}
            initial={{ scaleY: 1 }}
            animate={{ scaleY: 0 }}
            transition={{ duration: 0.5, ease: EASE }}
          />
          <Routes location={location}>
            <Route path="/" element={<Landing />} />
            <Route path="/explore" element={<Explore />}>
              <Route index element={<Navigate to="/explore/about" replace />} />
              <Route path="about" element={<About />} />
              <Route path="skills" element={<Skills />} />
              <Route path="work" element={<Projects />} />
              <Route path="projects" element={<Navigate to="/explore/work" replace />} />
              <Route path="repositories" element={<Repositories />} />
              <Route path="resume" element={<Resume />} />
              <Route path="contact" element={<Contact />} />
            </Route>
            <Route path="/work/:slug" element={<CaseStudy />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </motion.main>
      </AnimatePresence>
      <Footer />
    </div>
  );
}

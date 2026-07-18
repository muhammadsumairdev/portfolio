import { Outlet, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "motion/react";
import { EASE } from "@/lib/ui";
import ProfileSidebar from "@/components/ProfileSidebar";

export default function Explore() {
  const { pathname } = useLocation();

  return (
    <div className="max-w-6xl mx-auto px-5 md:px-8 pt-20 md:pt-28 pb-24">
      <div className="grid md:grid-cols-[260px_1fr] gap-8 md:gap-14">
        <ProfileSidebar />
        <div className="min-w-0">
          <AnimatePresence mode="wait">
            <motion.section
              key={pathname}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3, ease: EASE }}
            >
              <Outlet />
            </motion.section>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

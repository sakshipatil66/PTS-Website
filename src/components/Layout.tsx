import { ReactNode } from "react";
import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import Navbar from "./Navbar";
import Footer from "./Footer";
import WhatsAppButton from "./WhatsAppButton";
import PTSGuideWidget from "./PTSGuideWidget";
import BrandLoader from "./BrandLoader";
import AmbientCursor from "./AmbientCursor";

interface LayoutProps {
  children: ReactNode;
}

const Layout = ({ children }: LayoutProps) => {
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <div className="min-h-screen bg-[#040A13] text-[#F7F9FC] antialiased">
      <BrandLoader />
      <AmbientCursor />

      {/* Subtle architectural reading progress hairline */}
      <motion.div
        aria-hidden="true"
        className="fixed left-0 right-0 top-0 z-[120] h-[2px] origin-left bg-gradient-to-r from-[#3478F6] via-[#00D9FF] to-[#35E6FF]"
        style={{ scaleX: prefersReduced ? scrollYProgress : scaleX }}
      />

      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-lg focus:bg-[#3478F6] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#F7F9FC]"
      >
        Skip to main content
      </a>

      <Navbar />

      <main id="main-content" className="relative">
        {children}
      </main>

      <Footer />
      <PTSGuideWidget />
      <WhatsAppButton />
    </div>
  );
};

export default Layout;

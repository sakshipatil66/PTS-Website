import { ReactNode, useEffect, useLayoutEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { ArrowUp } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Navbar from "./Navbar";
import Footer from "./Footer";
import WhatsAppButton from "./WhatsAppButton";
import PTSGuideWidget from "./PTSGuideWidget";
import AmbientCursor from "./AmbientCursor";
import { applyPendingRouteScroll } from "@/lib/scrollManager";

gsap.registerPlugin(ScrollTrigger);

interface LayoutProps {
  children: ReactNode;
}

const Layout = ({ children }: LayoutProps) => {
  const prefersReduced = useReducedMotion();
  const { pathname, key } = useLocation();
  const { scrollYProgress } = useScroll();
  const [showScrollTop, setShowScrollTop] = useState(false);
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 32,
    restDelta: 0.001,
  });

  useLayoutEffect(() => {
    applyPendingRouteScroll(pathname);
  }, [pathname, key]);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 180);
    return () => window.clearTimeout(timer);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => {
      const distFromBottom =
        document.documentElement.scrollHeight -
        (window.scrollY + window.innerHeight);
      setShowScrollTop(window.scrollY > 520 && distFromBottom > 380);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [pathname]);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: prefersReduced ? "auto" : "smooth",
    });
  };

  return (
    <div className="min-h-screen bg-[#040A13] text-[#F7F9FC] antialiased">
      <AmbientCursor />

      {/* Subtle architectural reading progress hairline */}
      <motion.div
        aria-hidden="true"
        className="fixed left-0 right-0 top-0 z-[120] h-[2.5px] origin-left bg-gradient-to-r from-[#3478F6] via-[#00D9FF] to-[#35E6FF] shadow-[0_0_10px_rgba(0,217,255,0.45)]"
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
        <motion.div
          key={pathname}
          initial={false}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
        >
          {children}
        </motion.div>
      </main>

      <Footer />

      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            initial={prefersReduced ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReduced ? undefined : { opacity: 0, y: 10 }}
            transition={{ duration: 0.2 }}
            className="fixed bottom-4 left-5 z-40 hidden h-10 w-10 items-center justify-center rounded-xl border border-[#00D9FF]/45 bg-[#071525]/92 text-[#35E6FF] shadow-[0_12px_32px_rgba(4,10,19,0.72)] backdrop-blur-md transition hover:-translate-y-0.5 hover:border-[#00D9FF] hover:bg-[#0B1930] sm:flex"
          >
            <ArrowUp className="h-4 w-4" />
          </motion.button>
        )}
      </AnimatePresence>

      <PTSGuideWidget />
      <WhatsAppButton />
    </div>
  );
};

export default Layout;

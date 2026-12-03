import { useCallback, useEffect, useState } from "react";
import { motion } from "framer-motion";

const INTRO_SESSION_KEY = "pts_intro_seen_v1";

export default function EntranceSplash() {
  const [mounted, setMounted] = useState<boolean>(() => {
    if (typeof window === "undefined") return false;
    try {
      const reduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      if (reduced) return false;
      const alreadySeen = window.sessionStorage.getItem(INTRO_SESSION_KEY);
      if (alreadySeen === "1") return false;
      return window.location.pathname === "/";
    } catch {
      return false;
    }
  });
  const [exiting, setExiting] = useState(false);

  const dismiss = useCallback(() => {
    try {
      window.sessionStorage.setItem(INTRO_SESSION_KEY, "1");
    } catch {
      // Ignore storage access errors in private browsing
    }
    setExiting(true);
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const onReplay = () => {
      const reduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      if (reduced) return;
      setExiting(false);
      setMounted(true);
    };
    window.addEventListener("pts-replay-intro", onReplay);
    return () => window.removeEventListener("pts-replay-intro", onReplay);
  }, []);

  useEffect(() => {
    if (!mounted || exiting) return;
    try {
      window.sessionStorage.setItem(INTRO_SESSION_KEY, "1");
    } catch {
      // Ignore
    }
    const timer = window.setTimeout(() => {
      dismiss();
    }, 1450);
    const hardStopTimer = window.setTimeout(() => {
      setMounted(false);
      setExiting(false);
    }, 2300);
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") dismiss();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.clearTimeout(timer);
      window.clearTimeout(hardStopTimer);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [mounted, exiting, dismiss]);

  useEffect(() => {
    if (!exiting) return;
    const unmountTimer = window.setTimeout(() => {
      setMounted(false);
      setExiting(false);
    }, 320);
    return () => window.clearTimeout(unmountTimer);
  }, [exiting]);

  if (!mounted) return null;

  return (
    <div
      aria-label="Pawar Technology Services brand entrance"
      role="dialog"
      aria-modal="false"
      onClick={dismiss}
      className={`fixed inset-0 z-[150] flex cursor-pointer flex-col items-center justify-center overflow-hidden bg-[#040A13] px-6 text-[#F7F9FC] select-none transition-opacity duration-300 ease-out ${
        exiting ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
    >
          {/* Architectural Grid Backdrop */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-architectural-grid opacity-45"
          />

          {/* Ambient Cyan Core Bloom */}
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 0, scale: 0.72 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="pointer-events-none absolute h-[380px] w-[380px] rounded-full bg-[radial-gradient(circle,rgba(0,217,255,0.22)_0%,rgba(52,120,246,0.1)_42%,transparent_72%)] sm:h-[520px] sm:w-[520px]"
          />

          {/* Top Skip Control */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              dismiss();
            }}
            aria-label="Skip entrance animation"
            className="absolute right-5 top-5 z-20 rounded-lg border border-[#1E3A5F] bg-[#07111F]/90 px-3.5 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#C5D0DC] transition hover:border-[#00D9FF] hover:text-[#35E6FF] sm:right-8 sm:top-7"
          >
            Skip Intro →
          </button>

          {/* Animated SVG Architectural Reticle + Official Brand Mark */}
          <div className="relative z-10 flex flex-col items-center">
            <div className="relative flex h-[156px] w-[260px] items-center justify-center sm:h-[180px] sm:w-[320px]">
              {/* Precision SVG Corner Frame */}
              <svg
                aria-hidden="true"
                viewBox="0 0 320 180"
                className="pointer-events-none absolute inset-0 h-full w-full"
                fill="none"
              >
                <motion.path
                  d="M28 8 H8 V28 M292 8 H312 V28 M28 172 H8 V152 M292 172 H312 V152"
                  stroke="#00D9FF"
                  strokeWidth="2"
                  strokeLinecap="square"
                  initial={{ pathLength: 0, opacity: 0.3 }}
                  animate={{ pathLength: 1, opacity: 1 }}
                  transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                />
                <motion.rect
                  x="18"
                  y="16"
                  width="284"
                  height="148"
                  rx="12"
                  stroke="#1E3A5F"
                  strokeWidth="1"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 0.9 }}
                  transition={{ duration: 0.4, delay: 0.12 }}
                />
              </svg>

              {/* Horizontal Cyan Scanning Beam */}
              <motion.div
                aria-hidden="true"
                initial={{ scaleX: 0, opacity: 0 }}
                animate={{
                  scaleX: [0, 1, 0.85],
                  opacity: [0, 0.9, 0],
                }}
                transition={{ duration: 0.9, delay: 0.12, ease: "easeOut" }}
                className="pointer-events-none absolute inset-x-8 top-1/2 h-[2px] -translate-y-1/2 bg-gradient-to-r from-transparent via-[#35E6FF] to-transparent"
              />

              {/* PTS Authentic Logo */}
              <motion.div
                initial={{ opacity: 0.85, scale: 0.94, y: 4 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{
                  duration: 0.42,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="relative flex items-center justify-center px-6"
              >
                <img
                  src="/image/log.png"
                  alt="Pawar Technology Services"
                  loading="eager"
                  decoding="sync"
                  className="pts-img-crisp h-14 w-auto object-contain drop-shadow-[0_0_24px_rgba(0,217,255,0.35)] sm:h-16"
                />
              </motion.div>
            </div>

            {/* Animated Hairline Divider */}
            <motion.div
              aria-hidden="true"
              initial={{ scaleX: 0.2, opacity: 0.5 }}
              animate={{ scaleX: 1, opacity: 1 }}
              transition={{ duration: 0.4, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
              className="mt-4 h-[1.5px] w-44 origin-center bg-gradient-to-r from-transparent via-[#00D9FF] to-transparent sm:w-56"
            />

            {/* Staggered Wordmark & Tagline */}
            <motion.p
              initial={{ opacity: 0.6, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.32, delay: 0.18, ease: "easeOut" }}
              className="mt-3.5 text-center font-mono text-[11px] font-semibold uppercase tracking-[0.28em] text-[#35E6FF] sm:text-xs"
            >
              Pawar Technology Services
            </motion.p>

            <motion.p
              initial={{ opacity: 0.4, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.36, delay: 0.24, ease: "easeOut" }}
              className="mt-1.5 text-center font-editorial text-lg italic text-[#E2E8F0] sm:text-xl"
            >
              We don&apos;t just build software. We build business.
            </motion.p>
          </div>

          {/* Bottom Edge Architectural Progress Rule */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-[3px] bg-[#0B192B]"
          >
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 1.4, ease: "linear" }}
              className="h-full w-full origin-left bg-gradient-to-r from-[#3478F6] via-[#00D9FF] to-[#35E6FF]"
            />
          </div>
    </div>
  );
}

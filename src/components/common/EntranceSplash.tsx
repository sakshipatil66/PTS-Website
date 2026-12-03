import { useCallback, useEffect, useState } from "react";
import { motion } from "framer-motion";
import IntroCrest3D from "@/components/three/IntroCrest3D";

const INTRO_SESSION_KEY = "pts_intro_seen_v1";

function shouldPlayInitialIntro(): boolean {
  if (typeof window === "undefined") return false;
  if (window.location.pathname !== "/") return false;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    return false;
  }
  try {
    return !window.sessionStorage.getItem(INTRO_SESSION_KEY);
  } catch {
    return false;
  }
}

export default function EntranceSplash() {
  const [mounted, setMounted] = useState<boolean>(() =>
    shouldPlayInitialIntro()
  );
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
    }, 2600);
    const hardStopTimer = window.setTimeout(() => {
      setMounted(false);
      setExiting(false);
    }, 3400);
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
    }, 380);
    return () => window.clearTimeout(unmountTimer);
  }, [exiting]);

  if (!mounted) return null;

  return (
    <div
      aria-label="Pawar Technology Services brand entrance"
      role="dialog"
      aria-modal="false"
      onClick={dismiss}
      className={`fixed inset-0 z-[150] flex cursor-pointer flex-col items-center justify-center overflow-hidden bg-[radial-gradient(ellipse_75%_65%_at_50%_46%,#0A1E36_0%,#061120_48%,#040A13_100%)] px-6 text-[#F7F9FC] select-none transition-[opacity,transform] duration-350 ease-out ${
        exiting
          ? "pointer-events-none scale-[1.03] opacity-0"
          : "scale-100 opacity-100"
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
        initial={{ opacity: 0.35, scale: 0.78 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
        className="pointer-events-none absolute h-[340px] w-[340px] rounded-full bg-[radial-gradient(circle,rgba(0,217,255,0.22)_0%,rgba(52,120,246,0.12)_42%,transparent_72%)] sm:h-[520px] sm:w-[520px]"
      />

      {/* Top Left Corporate Coordinates */}
      <motion.div
        initial={{ opacity: 0, x: -10 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.45, delay: 0.1 }}
        className="pointer-events-none absolute left-4 top-5 z-20 hidden items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-[#94A3B8] sm:left-8 sm:top-7 sm:flex"
      >
        <span className="h-1.5 w-1.5 rounded-full bg-[#00D9FF]" />
        <span>18.5196° N · 73.8787° E · Pune HQ</span>
      </motion.div>

      {/* Top Right Skip Control (44px accessible touch target) */}
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          dismiss();
        }}
        className="absolute right-4 top-4 z-30 inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[#1E3A5F] bg-[#071525]/92 px-4 py-2 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#E2E8F0] shadow-lg transition hover:border-[#00D9FF] hover:text-[#35E6FF] sm:right-8 sm:top-6"
      >
        <span>Skip Intro</span>
        <span aria-hidden="true">→</span>
      </button>

      {/* 3D Architectural Emblem + Official Brand Mark */}
      <div className="relative z-10 flex w-full max-w-xl flex-col items-center">
        <div className="relative flex h-[220px] w-[260px] items-center justify-center sm:h-[268px] sm:w-[330px]">
          {/* 3D WebGL Crest Stage */}
          <IntroCrest3D className="absolute inset-0 h-full w-full" />

          {/* Precision SVG Corner Reticle */}
          <svg
            aria-hidden="true"
            viewBox="0 0 320 220"
            className="pointer-events-none absolute inset-0 h-full w-full"
            fill="none"
          >
            <motion.path
              d="M32 10 H10 V32 M288 10 H310 V32 M32 210 H10 V188 M288 210 H310 V188"
              stroke="#00D9FF"
              strokeWidth="1.75"
              strokeLinecap="square"
              initial={{ pathLength: 0, opacity: 0.35 }}
              animate={{ pathLength: 1, opacity: 0.92 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            />
          </svg>

          {/* Horizontal Cyan Scanning Beam */}
          <motion.div
            aria-hidden="true"
            initial={{ scaleX: 0, opacity: 0 }}
            animate={{
              scaleX: [0, 1, 0.78],
              opacity: [0, 0.95, 0],
            }}
            transition={{ duration: 1.0, delay: 0.14, ease: "easeOut" }}
            className="pointer-events-none absolute inset-x-10 top-1/2 h-[2px] -translate-y-1/2 bg-gradient-to-r from-transparent via-[#35E6FF] to-transparent"
          />

          {/* Official PTS Emblem */}
          <motion.div
            initial={{ opacity: 0.65, scale: 0.88, y: 6 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{
              duration: 0.55,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="relative z-10 flex items-center justify-center px-6"
          >
            <img
              src="/image/log.png"
              alt="Pawar Technology Services"
              loading="eager"
              decoding="sync"
              className="pts-img-crisp h-14 w-auto object-contain drop-shadow-[0_0_26px_rgba(0,217,255,0.45)] sm:h-16"
            />
          </motion.div>
        </div>

        {/* Animated Hairline Divider */}
        <motion.div
          aria-hidden="true"
          initial={{ scaleX: 0.15, opacity: 0.4 }}
          animate={{ scaleX: 1, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
          className="mt-2 h-[1.5px] w-48 origin-center bg-gradient-to-r from-transparent via-[#00D9FF] to-transparent sm:w-64"
        />

        {/* Animated Corporate Identity Typography */}
        <motion.h1
          initial={{ opacity: 0, y: 8, letterSpacing: "0.34em" }}
          animate={{ opacity: 1, y: 0, letterSpacing: "0.24em" }}
          transition={{ duration: 0.58, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="mt-4 text-center font-display text-sm font-bold uppercase text-[#35E6FF] sm:text-base md:text-lg"
        >
          PAWAR TECHNOLOGY SERVICES
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.32, ease: "easeOut" }}
          className="mt-2 text-center font-editorial text-lg italic text-[#E2E8F0] sm:text-xl"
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
          transition={{ duration: 2.55, ease: "linear" }}
          className="h-full w-full origin-left bg-gradient-to-r from-[#3478F6] via-[#00D9FF] to-[#35E6FF]"
        />
      </div>
    </div>
  );
}

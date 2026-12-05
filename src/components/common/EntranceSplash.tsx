import { useCallback, useEffect, useState } from "react";
import { motion } from "framer-motion";
import IntroCrest3D from "@/components/three/IntroCrest3D";
import {
  INTRO_SESSION_KEY,
  setIntroActive,
  shouldPlayInitialIntro,
} from "@/lib/introState";

const SUBTLE_PARTICLES = [
  { left: "14%", top: "24%", delay: "0.1s", size: 2.5 },
  { left: "26%", top: "72%", delay: "0.45s", size: 2 },
  { left: "34%", top: "19%", delay: "0.8s", size: 2 },
  { left: "68%", top: "22%", delay: "0.25s", size: 2.5 },
  { left: "78%", top: "68%", delay: "0.65s", size: 2 },
  { left: "84%", top: "32%", delay: "0.35s", size: 2.5 },
  { left: "20%", top: "48%", delay: "0.55s", size: 2 },
  { left: "62%", top: "78%", delay: "0.9s", size: 2 },
];

export default function EntranceSplash() {
  const [mounted, setMounted] = useState<boolean>(() => {
    const play = shouldPlayInitialIntro();
    if (play) setIntroActive(true);
    return play;
  });
  const [closingSweep, setClosingSweep] = useState(false);
  const [exiting, setExiting] = useState(false);
  const [playNonce, setPlayNonce] = useState(0);

  const dismiss = useCallback(() => {
    try {
      window.sessionStorage.setItem(INTRO_SESSION_KEY, "1");
    } catch {
      // Ignore storage access errors in private browsing
    }
    setIntroActive(false);
    setExiting(true);
    window.dispatchEvent(new CustomEvent("pts-intro-done"));
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const onReplay = () => {
      const reduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      if (reduced) return;
      setIntroActive(true);
      setClosingSweep(false);
      setExiting(false);
      setPlayNonce((n) => n + 1);
      setMounted(true);
    };
    window.addEventListener("pts-replay-intro", onReplay);
    return () => window.removeEventListener("pts-replay-intro", onReplay);
  }, []);

  useEffect(() => {
    if (!mounted || exiting) return;
    setIntroActive(true);
    try {
      window.sessionStorage.setItem(INTRO_SESSION_KEY, "1");
    } catch {
      // Ignore
    }

    let sweepTimer: number | null = null;
    let dismissTimer: number | null = null;
    let hardStopTimer: number | null = null;
    let raf1: number | null = null;
    let raf2: number | null = null;

    // Wait for initial paint so first-visit 3.45s choreography plays completely on screen
    raf1 = window.requestAnimationFrame(() => {
      raf2 = window.requestAnimationFrame(() => {
        sweepTimer = window.setTimeout(() => {
          setClosingSweep(true);
        }, 3050);

        dismissTimer = window.setTimeout(() => {
          dismiss();
        }, 3450);

        hardStopTimer = window.setTimeout(() => {
          setIntroActive(false);
          setMounted(false);
          setExiting(false);
          setClosingSweep(false);
          window.dispatchEvent(new CustomEvent("pts-intro-done"));
        }, 4500);
      });
    });

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") dismiss();
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      if (raf1 !== null) window.cancelAnimationFrame(raf1);
      if (raf2 !== null) window.cancelAnimationFrame(raf2);
      if (sweepTimer !== null) window.clearTimeout(sweepTimer);
      if (dismissTimer !== null) window.clearTimeout(dismissTimer);
      if (hardStopTimer !== null) window.clearTimeout(hardStopTimer);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [mounted, exiting, dismiss, playNonce]);

  useEffect(() => {
    if (!exiting) return;
    const unmountTimer = window.setTimeout(() => {
      setMounted(false);
      setExiting(false);
      setClosingSweep(false);
    }, 460);
    return () => window.clearTimeout(unmountTimer);
  }, [exiting]);

  if (!mounted) return null;

  return (
    <div
      key={playNonce}
      aria-label="Pawar Technology Services brand entrance"
      role="dialog"
      aria-modal="false"
      onClick={dismiss}
      className={`fixed inset-0 z-[150] flex cursor-pointer flex-col items-center justify-center overflow-hidden bg-[radial-gradient(ellipse_78%_68%_at_50%_46%,#0B1728_0%,#07111F_52%,#040A13_100%)] px-5 text-[#F5F7FA] select-none transition-[opacity,transform] duration-[460ms] ease-out sm:px-8 ${
        exiting
          ? "pointer-events-none scale-[1.035] opacity-0"
          : "scale-100 opacity-100"
      }`}
    >
      {/* Architectural Blueprint Grid Backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-architectural-grid opacity-35"
      />

      {/* Ambient Subtle Cinematic Particles (Fallback + Extra Atmosphere) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        {SUBTLE_PARTICLES.map((p, idx) => (
          <motion.span
            key={idx}
            initial={{ opacity: 0, y: 8 }}
            animate={{
              opacity: [0, 0.72, 0.25, 0.65],
              y: [8, -10],
            }}
            transition={{
              duration: 3.1,
              delay: parseFloat(p.delay),
              ease: "easeOut",
            }}
            style={{
              left: p.left,
              top: p.top,
              width: `${p.size}px`,
              height: `${p.size}px`,
            }}
            className="absolute rotate-45 bg-[#35E6FF] shadow-[0_0_8px_rgba(0,217,255,0.7)]"
          />
        ))}
      </div>

      {/* Opening Horizontal Electric Cyan Light Sweep */}
      <motion.div
        aria-hidden="true"
        initial={{ x: "-115%", opacity: 0 }}
        animate={{ x: ["-115%", "115%"], opacity: [0, 0.9, 0.9, 0] }}
        transition={{ duration: 1.45, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none absolute inset-y-0 w-44 bg-gradient-to-r from-transparent via-[#00D9FF]/18 to-transparent blur-xl sm:w-72"
      />

      {/* Soft Ambient Cyan Core Bloom */}
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0.15, scale: 0.7 }}
        animate={{ opacity: 0.95, scale: 1 }}
        transition={{ duration: 1.05, ease: [0.16, 1, 0.3, 1] }}
        className="pointer-events-none absolute h-[320px] w-[320px] rounded-full bg-[radial-gradient(circle,rgba(0,217,255,0.22)_0%,rgba(11,23,40,0.4)_46%,transparent_72%)] sm:h-[540px] sm:w-[540px]"
      />

      {/* Top-Left Corporate Coordinates */}
      <motion.div
        initial={{ opacity: 0, x: -12 }}
        animate={{ opacity: 0.9, x: 0 }}
        transition={{ duration: 0.55, delay: 0.22 }}
        className="pointer-events-none absolute left-4 top-5 z-20 hidden items-center gap-2.5 font-mono text-[10px] uppercase tracking-[0.2em] text-[#C5CDD6] sm:left-8 sm:top-7 sm:flex"
      >
        <span className="h-1.5 w-1.5 rotate-45 bg-[#00D9FF]" />
        <span>18.5196° N · 73.8787° E · Pune HQ</span>
      </motion.div>

      {/* Top-Right Accessible Skip Control */}
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          dismiss();
        }}
        className="absolute right-4 top-4 z-30 inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[#1E3A5F] bg-[#0B1728]/90 px-4 py-2 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#F5F7FA] shadow-lg backdrop-blur-sm transition hover:border-[#00D9FF] hover:text-[#35E6FF] sm:right-8 sm:top-6"
      >
        <span>Skip Intro</span>
        <span aria-hidden="true">→</span>
      </button>

      {/* Center Stage: 3D Energy Ring Crest + Official PTS Chrome Emblem */}
      <div className="relative z-10 flex w-full max-w-2xl flex-col items-center">
        <div className="relative flex h-[215px] w-[260px] items-center justify-center sm:h-[260px] sm:w-[340px]">
          {/* WebGL 3D Crest + Animated CSS Orbital Fallback */}
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
            <IntroCrest3D className="h-full w-full" />
          </div>

          {/* Cyan Orbital Scanning Energy Ring Around Logo */}
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 0, scale: 0.72, rotate: -40 }}
            animate={{ opacity: [0, 0.95, 0.78], scale: [0.72, 1.02, 1], rotate: 50 }}
            transition={{ duration: 1.65, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="pointer-events-none absolute h-[162px] w-[162px] rounded-full border border-[#00D9FF]/45 shadow-[0_0_28px_rgba(0,217,255,0.22)] sm:h-[196px] sm:w-[196px]"
          >
            <span className="absolute inset-0 rounded-full border-t-2 border-r border-[#35E6FF]/90 border-r-transparent" />
          </motion.div>

          {/* Precision Corner Reticle Brackets */}
          <svg
            aria-hidden="true"
            viewBox="0 0 340 230"
            className="pointer-events-none absolute inset-0 h-full w-full"
            fill="none"
          >
            <motion.path
              d="M34 10 H10 V34 M306 10 H330 V34 M34 220 H10 V196 M306 220 H330 V196"
              stroke="#00D9FF"
              strokeWidth="1.6"
              strokeLinecap="square"
              initial={{ pathLength: 0, opacity: 0.2 }}
              animate={{ pathLength: 1, opacity: 0.85 }}
              transition={{ duration: 0.75, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            />
          </svg>

          {/* Horizontal Laser Scanning Beam Across Emblem */}
          <motion.div
            aria-hidden="true"
            initial={{ scaleX: 0, opacity: 0, y: -28 }}
            animate={{
              scaleX: [0, 1, 0.9, 0],
              opacity: [0, 0.95, 0.8, 0],
              y: [-28, 0, 24, 34],
            }}
            transition={{ duration: 1.3, delay: 0.35, ease: "easeInOut" }}
            className="pointer-events-none absolute inset-x-10 top-1/2 h-[2px] bg-gradient-to-r from-transparent via-[#35E6FF] to-transparent shadow-[0_0_16px_rgba(53,230,255,0.9)]"
          />

          {/* Official PTS Logo with 3D Perspective Reveal & Chrome Specular Sheen */}
          <motion.div
            initial={{
              opacity: 0,
              scale: 0.74,
              rotateX: 18,
              rotateY: -22,
              y: 12,
            }}
            animate={{
              opacity: 1,
              scale: 1,
              rotateX: 0,
              rotateY: 0,
              y: 0,
            }}
            transition={{
              duration: 1.05,
              delay: 0.28,
              ease: [0.16, 1, 0.3, 1],
            }}
            style={{ perspective: 1000, transformStyle: "preserve-3d" }}
            className="relative z-10 flex items-center justify-center px-6"
          >
            <div className="relative inline-flex items-center justify-center">
              <img
                src="/image/log.png"
                alt="Pawar Technology Services"
                loading="eager"
                decoding="sync"
                className="pts-img-crisp relative z-10 h-14 w-auto object-contain drop-shadow-[0_0_26px_rgba(0,217,255,0.42)] drop-shadow-[0_10px_24px_rgba(0,0,0,0.65)] sm:h-[68px]"
              />
              {/* Masked Specular Chrome & Cyan Metallic Sheen Sweep across exact logo outline */}
              <div
                aria-hidden="true"
                className="pts-logo-chrome-sheen pointer-events-none absolute inset-0 z-20"
              />
            </div>
          </motion.div>
        </div>

        {/* Hairline Metallic Cyan Divider */}
        <motion.div
          aria-hidden="true"
          initial={{ scaleX: 0, opacity: 0 }}
          animate={{ scaleX: 1, opacity: 1 }}
          transition={{ duration: 0.65, delay: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="mt-2 h-[1.5px] w-52 origin-center bg-gradient-to-r from-transparent via-[#00D9FF] to-transparent sm:w-72"
        />

        {/* Exact Corporate Name Reveal */}
        <motion.h1
          initial={{ opacity: 0, y: 12, letterSpacing: "0.34em" }}
          animate={{ opacity: 1, y: 0, letterSpacing: "0.22em" }}
          transition={{ duration: 0.72, delay: 1.05, ease: [0.16, 1, 0.3, 1] }}
          className="mt-4 text-center font-display text-sm font-bold uppercase text-[#FFFFFF] [text-shadow:0_2px_18px_rgba(0,217,255,0.28)] sm:text-lg md:text-xl"
        >
          PAWAR TECHNOLOGY SERVICES
        </motion.h1>

        {/* Refined Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.45, ease: "easeOut" }}
          className="mt-2 text-center font-mono text-[11px] font-medium uppercase tracking-[0.26em] text-[#35E6FF] sm:text-xs"
        >
          Technology. Innovation. Growth.
        </motion.p>

        {/* Subtle Brand Signature */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.85 }}
          transition={{ duration: 0.55, delay: 1.75, ease: "easeOut" }}
          className="mt-2 text-center font-editorial text-base italic text-[#C5CDD6] sm:text-lg"
        >
          We don&apos;t just build software. We build business.
        </motion.p>
      </div>

      {/* Closing Cinematic Cyan Light Sweep Curtain */}
      {closingSweep && (
        <motion.div
          aria-hidden="true"
          initial={{ x: "-120%", opacity: 0.4 }}
          animate={{ x: "130%", opacity: [0.4, 1, 0.9] }}
          transition={{ duration: 0.62, ease: [0.22, 1, 0.36, 1] }}
          className="pointer-events-none absolute inset-y-0 z-40 w-[55vw] bg-gradient-to-r from-transparent via-[#35E6FF]/30 to-transparent blur-md"
        />
      )}

      {/* Bottom Precision Progress Bar */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[3px] bg-[#0B1728]"
      >
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 3.45, ease: "linear" }}
          className="h-full w-full origin-left bg-gradient-to-r from-[#0B1728] via-[#00D9FF] to-[#35E6FF]"
        />
      </div>
    </div>
  );
}

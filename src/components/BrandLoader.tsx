import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { FastForward } from "lucide-react";

const PTS_LOGO_SRC = "/image/log.png";

const ORBIT_SPARKLES = [
  { id: 1, angle: 0, size: 6, delay: 0 },
  { id: 2, angle: 72, size: 4, delay: 0.25 },
  { id: 3, angle: 144, size: 5, delay: 0.45 },
  { id: 4, angle: 216, size: 4, delay: 0.65 },
  { id: 5, angle: 288, size: 6, delay: 0.85 },
];

const AMBIENT_STARS = [
  { id: "s1", left: "14%", top: "22%", size: 2, delay: 0.2 },
  { id: "s2", left: "82%", top: "18%", size: 2.5, delay: 0.5 },
  { id: "s3", left: "24%", top: "76%", size: 2, delay: 0.35 },
  { id: "s4", left: "78%", top: "74%", size: 2, delay: 0.65 },
  { id: "s5", left: "48%", top: "14%", size: 1.5, delay: 0.4 },
  { id: "s6", left: "66%", top: "86%", size: 2, delay: 0.7 },
  { id: "s7", left: "10%", top: "52%", size: 1.5, delay: 0.15 },
  { id: "s8", left: "90%", top: "48%", size: 2, delay: 0.8 },
];

/**
 * Cinematic PTS Animated Logo Intro (~3.4s) played once per session on homepage load
 * (or on manual replay trigger). Skippable at any moment, respects prefers-reduced-motion,
 * and safely guards against asset load failure so content is never blocked.
 */
export default function BrandLoader() {
  const prefersReduced = useReducedMotion();
  const [visible, setVisible] = useState(false);
  const [logoError, setLogoError] = useState(false);
  const [stage, setStage] = useState<"ring" | "logo" | "title" | "expand">(
    "ring"
  );
  const timersRef = useRef<number[]>([]);

  const clearTimers = useCallback(() => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  }, []);

  const finishIntro = useCallback(() => {
    clearTimers();
    setVisible(false);
  }, [clearTimers]);

  const startIntro = useCallback(() => {
    if (prefersReduced) return;
    clearTimers();
    setLogoError(false);
    setStage("ring");
    setVisible(true);

    timersRef.current = [
      window.setTimeout(() => setStage("logo"), 500),
      window.setTimeout(() => setStage("title"), 1250),
      window.setTimeout(() => setStage("expand"), 2150),
      window.setTimeout(() => setVisible(false), 2750),
    ];
  }, [clearTimers, prefersReduced]);

  useEffect(() => {
    return () => clearTimers();
  }, [clearTimers]);

  useEffect(() => {
    if (typeof window === "undefined" || prefersReduced) return;
    if (window.location.pathname !== "/") return;
    try {
      if (window.sessionStorage.getItem("pts_intro_played")) return;
      window.sessionStorage.setItem("pts_intro_played", "1");
    } catch {
      // Ignore storage access restrictions
    }
    startIntro();
  }, [prefersReduced, startIntro]);

  useEffect(() => {
    const handleReplay = () => {
      if (!prefersReduced) {
        startIntro();
      }
    };
    window.addEventListener("pts:replay-intro", handleReplay);
    return () => window.removeEventListener("pts:replay-intro", handleReplay);
  }, [prefersReduced, startIntro]);

  useEffect(() => {
    if (!visible) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        finishIntro();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [finishIntro, visible]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Pawar Technology Services brand intro"
          initial={{ opacity: 1 }}
          animate={{ opacity: 1 }}
          exit={{
            opacity: 0,
            scale: 1.04,
            transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
          }}
          className="fixed inset-0 z-[240] flex flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-[#07111F] via-[#0A1626] to-[#0B192B] px-6 text-[#F7F9FC]"
        >
          {/* Ambient radial glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(circle at 50% 46%, rgba(52,120,246,0.22) 0%, rgba(53,230,255,0.08) 32%, rgba(7,17,31,0) 68%)",
            }}
          />

          {/* Subtle ambient stars / dust specks */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-0">
            {AMBIENT_STARS.map((star) => (
              <motion.span
                key={star.id}
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{
                  opacity: [0, 0.65, 0.25],
                  scale: [0.6, 1.15, 0.9],
                }}
                transition={{
                  duration: 2.6,
                  delay: star.delay,
                  ease: "easeInOut",
                }}
                style={{
                  left: star.left,
                  top: star.top,
                  width: `${star.size}px`,
                  height: `${star.size}px`,
                }}
                className="absolute rounded-full bg-[#C5D0DC]"
              />
            ))}
          </div>

          {/* Central Circular Ring + PTS Emblem Stage */}
          <div className="relative flex flex-col items-center justify-center">
            <motion.div
              animate={
                stage === "expand"
                  ? { scale: 2.35, opacity: 0 }
                  : { scale: 1, opacity: 1 }
              }
              transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
              className="relative flex h-56 w-56 items-center justify-center sm:h-64 sm:w-64"
            >
              {/* Soft outer ambient ring glow */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 0.9, scale: 1 }}
                transition={{ duration: 0.9, ease: "easeOut" }}
                className="absolute inset-0 rounded-full bg-[#3478F6]/15 blur-2xl"
              />

              {/* Rotating thin metallic silver & electric-blue circular ring */}
              <motion.div
                initial={{ opacity: 0, scale: 0.78, rotate: -40 }}
                animate={{ opacity: 1, scale: 1, rotate: 320 }}
                transition={{
                  opacity: { duration: 0.65, ease: "easeOut" },
                  scale: { duration: 0.85, ease: [0.16, 1, 0.3, 1] },
                  rotate: { duration: 6, ease: "linear", repeat: Infinity },
                }}
                className="absolute inset-0 rounded-full p-[1.5px]"
                style={{
                  background:
                    "conic-gradient(from 0deg, rgba(197,208,220,0.85) 0deg, rgba(52,120,246,0.9) 85deg, rgba(53,230,255,0.95) 140deg, rgba(20,40,61,0.35) 235deg, rgba(197,208,220,0.8) 360deg)",
                }}
              >
                <div className="h-full w-full rounded-full bg-[#07111F]" />
              </motion.div>

              {/* Counter-rotating inner precision hairline ring */}
              <motion.div
                initial={{ opacity: 0, scale: 0.85, rotate: 0 }}
                animate={{ opacity: 0.85, scale: 1, rotate: -180 }}
                transition={{
                  opacity: { duration: 0.75 },
                  scale: { duration: 0.8 },
                  rotate: { duration: 8, ease: "linear", repeat: Infinity },
                }}
                className="absolute inset-3.5 rounded-full border border-dashed border-[#00D9FF]/40"
              />

              {/* Orbiting light particles around circular frame */}
              <motion.div
                initial={{ opacity: 0, rotate: 0 }}
                animate={{ opacity: 1, rotate: 360 }}
                transition={{
                  opacity: { duration: 0.6 },
                  rotate: { duration: 4.8, ease: "linear", repeat: Infinity },
                }}
                className="pointer-events-none absolute inset-[-6px]"
              >
                {ORBIT_SPARKLES.map((sparkle) => {
                  const rad = (sparkle.angle * Math.PI) / 180;
                  const xPct = 50 + Math.cos(rad) * 50;
                  const yPct = 50 + Math.sin(rad) * 50;
                  return (
                    <span
                      key={sparkle.id}
                      style={{
                        left: `${xPct}%`,
                        top: `${yPct}%`,
                        width: `${sparkle.size}px`,
                        height: `${sparkle.size}px`,
                      }}
                      className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#35E6FF] shadow-[0_0_12px_rgba(0,217,255,0.95)]"
                    />
                  );
                })}
              </motion.div>

              {/* Official PTS Logo Inside Circular Ring */}
              <motion.div
                initial={{ opacity: 0, scale: 0.84, filter: "blur(6px)" }}
                animate={
                  stage === "ring"
                    ? { opacity: 0, scale: 0.84, filter: "blur(6px)" }
                    : { opacity: 1, scale: 1, filter: "blur(0px)" }
                }
                transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
                className="relative z-10 flex h-40 w-40 items-center justify-center overflow-hidden rounded-full bg-[#07111F]/80 px-5 sm:h-44 sm:w-44"
              >
                {!logoError ? (
                  <img
                    src={PTS_LOGO_SRC}
                    alt="Pawar Technology Services Logo"
                    decoding="async"
                    onError={() => setLogoError(true)}
                    className="pts-img-crisp relative z-10 max-h-24 w-auto object-contain drop-shadow-[0_0_24px_rgba(0,217,255,0.38)] sm:max-h-28"
                  />
                ) : (
                  <span className="relative z-10 font-display text-4xl font-extrabold tracking-[0.18em] text-[#F7F9FC]">
                    PTS
                  </span>
                )}

                {/* Cinematic diagonal light sweep sheen across logo */}
                {stage !== "ring" && (
                  <motion.span
                    aria-hidden="true"
                    initial={{ x: "-140%", opacity: 0 }}
                    animate={{ x: "160%", opacity: [0, 0.85, 0] }}
                    transition={{ duration: 1.1, delay: 0.25, ease: "easeInOut" }}
                    className="pointer-events-none absolute inset-y-0 z-20 w-16 -skew-x-12 bg-gradient-to-r from-transparent via-[#F7F9FC]/35 to-transparent"
                  />
                )}
              </motion.div>
            </motion.div>

            {/* Brand Name & Positioning Tagline */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={
                stage === "title"
                  ? { opacity: 1, y: 0 }
                  : stage === "expand"
                  ? { opacity: 0, y: -10 }
                  : { opacity: 0, y: 14 }
              }
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="mt-7 flex flex-col items-center text-center"
            >
              <p className="font-display text-base font-bold uppercase tracking-[0.26em] text-[#F7F9FC] sm:text-lg">
                Pawar Technology Services
              </p>
              <div className="mt-3 h-px w-36 bg-gradient-to-r from-transparent via-[#35E6FF] to-transparent" />
              <p className="mt-3 font-mono text-xs font-semibold uppercase tracking-[0.22em] text-[#35E6FF]">
                Your 360° Business &amp; Technology Partner
              </p>
            </motion.div>
          </div>

          {/* Non-blocking Skip Intro Control */}
          <button
            type="button"
            onClick={finishIntro}
            className="absolute bottom-7 right-6 z-30 inline-flex items-center gap-2 rounded-lg border border-[#1E3A5F] bg-[#0B192B]/90 px-4 py-2 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#C5D0DC] transition-colors hover:border-[#35E6FF] hover:text-[#F7F9FC] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#35E6FF]"
          >
            <span>Skip Intro</span>
            <FastForward className="h-3.5 w-3.5 text-[#35E6FF]" />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

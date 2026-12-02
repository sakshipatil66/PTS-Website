import { ReactNode, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion, useReducedMotion } from "framer-motion";

gsap.registerPlugin(ScrollTrigger);

const EASE_PTS: [number, number, number, number] = [0.16, 1, 0.3, 1];

interface ImageRevealProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  aspectClassName?: string;
  overlayClassName?: string;
  children?: ReactNode;
  priority?: boolean;
  frameAccent?: boolean;
  objectPosition?: "center" | "top" | "portrait";
  hoverZoom?: boolean;
  parallax?: boolean;
  kenBurns?: boolean;
  sizes?: string;
}

/**
 * GSAP ScrollTrigger photographic reveal frame with clip-path curtain mask,
 * crisp zoom settle, styled fallback emblem on error, and architectural cyan accents.
 * Respects prefers-reduced-motion automatically.
 */
export function ImageReveal({
  src,
  alt,
  className = "",
  imgClassName = "",
  aspectClassName = "aspect-[16/10]",
  overlayClassName = "bg-gradient-to-t from-[#040A13]/75 via-[#07111F]/20 to-transparent",
  children,
  priority = false,
  frameAccent = false,
  objectPosition = "center",
  hoverZoom = true,
  parallax = false,
  kenBurns = false,
  sizes,
}: ImageRevealProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const imgRef = useRef<HTMLImageElement | null>(null);
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    setImgFailed(false);
  }, [src]);

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced || priority || !containerRef.current || !imgRef.current) return;

    const el = containerRef.current;
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.92) {
      return;
    }

    const isMobile =
      typeof window !== "undefined" && window.innerWidth < 768;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { clipPath: isMobile ? "inset(4% 0% 0% 0%)" : "inset(8% 0% 0% 0%)" },
        {
          clipPath: "inset(0% 0% 0% 0%)",
          duration: isMobile ? 0.55 : 0.75,
          ease: "power3.out",
          clearProps: "clipPath",
          scrollTrigger: {
            trigger: el,
            start: "top 95%",
            once: true,
          },
        }
      );

      gsap.fromTo(
        imgRef.current,
        { scale: isMobile ? 1.03 : 1.06, opacity: 0.9 },
        {
          scale: 1,
          opacity: 1,
          duration: isMobile ? 0.65 : 0.9,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: el,
            start: "top 95%",
            once: true,
          },
        }
      );

      if (parallax && !isMobile) {
        gsap.fromTo(
          imgRef.current,
          { yPercent: -3.5 },
          {
            yPercent: 3.5,
            ease: "none",
            scrollTrigger: {
              trigger: el,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.6,
            },
          }
        );
      }
    }, containerRef);

    return () => ctx.revert();
  }, [parallax, priority, src]);

  const posClass =
    objectPosition === "portrait"
      ? "object-cover object-[50%_18%]"
      : objectPosition === "top"
      ? "object-cover object-top"
      : "object-cover object-center";

  return (
    <div
      ref={containerRef}
      className={`group/img relative overflow-hidden bg-[#07111F] ${aspectClassName} ${className}`}
    >
      {!imgFailed ? (
        <img
          ref={imgRef}
          src={src}
          alt={alt}
          sizes={sizes}
          loading={priority ? "eager" : "lazy"}
          decoding={priority ? "sync" : "async"}
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className={`pts-img-crisp h-full w-full ${posClass} transition-transform duration-700 ease-out will-change-transform ${
            hoverZoom ? "group-hover/img:scale-[1.04]" : ""
          } ${kenBurns ? "pts-ken-burns" : ""} ${imgClassName}`}
        />
      ) : (
        <div
          aria-label={alt}
          className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#071525] via-[#0B1930] to-[#040A13] p-6 text-center"
        >
          <span className="font-display text-lg font-extrabold tracking-[0.2em] text-[#00D9FF]">
            PTS
          </span>
          <span className="mt-1 font-mono text-xs uppercase tracking-[0.14em] text-[#C7D2DE]">
            Pawar Technology Services
          </span>
        </div>
      )}

      {overlayClassName && (
        <div
          className={`pointer-events-none absolute inset-0 ${overlayClassName}`}
        />
      )}
      {frameAccent && (
        <>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute left-3 top-3 z-20 h-3 w-3 border-l border-t border-[#00D9FF]/75"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute right-3 top-3 z-20 h-3 w-3 border-r border-t border-[#35E6FF]/65"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-3 left-3 z-20 h-3 w-3 border-b border-l border-[#35E6FF]/65"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-3 right-3 z-20 h-3 w-3 border-b border-r border-[#00D9FF]/75"
          />
        </>
      )}
      {children}
    </div>
  );
}

interface SpotlightFrameProps {
  children: ReactNode;
  className?: string;
  theme?: "dark" | "light";
  tilt?: boolean;
}

/**
 * Interactive pointer-reactive architectural spotlight border card with optional subtle 3D tilt.
 * Updates CSS variables and DOM transforms directly via ref to achieve 60fps zero-rerender fluidity.
 */
export function SpotlightFrame({
  children,
  className = "",
  theme = "dark",
  tilt = false,
}: SpotlightFrameProps) {
  const frameRef = useRef<HTMLDivElement | null>(null);
  const glowRef = useRef<HTMLDivElement | null>(null);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = frameRef.current;
    if (!el) return;
    if (
      typeof window !== "undefined" &&
      (window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
        window.matchMedia("(pointer: coarse)").matches)
    ) {
      return;
    }

    const clientX = e.clientX;
    const clientY = e.clientY;
    if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);

    rafRef.current = requestAnimationFrame(() => {
      rafRef.current = null;
      const rect = el.getBoundingClientRect();
      const x = clientX - rect.left;
      const y = clientY - rect.top;

      el.style.setProperty("--spot-x", `${x.toFixed(1)}px`);
      el.style.setProperty("--spot-y", `${y.toFixed(1)}px`);
      if (glowRef.current) {
        glowRef.current.style.opacity = "1";
      }

      if (tilt && rect.width > 0 && rect.height > 0) {
        const nx = x / rect.width - 0.5;
        const ny = y / rect.height - 0.5;
        el.style.transition = "transform 0.1s linear";
        el.style.transform = `perspective(1100px) rotateX(${(-ny * 3.0).toFixed(2)}deg) rotateY(${(nx * 3.0).toFixed(2)}deg)`;
      }
    });
  };

  const handleMouseLeave = () => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    if (glowRef.current) {
      glowRef.current.style.opacity = "0";
    }
    if (tilt && frameRef.current) {
      frameRef.current.style.transition =
        "transform 0.45s cubic-bezier(0.16, 1, 0.3, 1)";
      frameRef.current.style.transform =
        "perspective(1100px) rotateX(0deg) rotateY(0deg)";
    }
  };

  return (
    <div
      ref={frameRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`group relative overflow-hidden ${className}`}
    >
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-0 top-0 z-20 h-px opacity-0 transition-opacity duration-300 group-hover:opacity-100 ${
          theme === "dark" ? "pts-hairline-cyan" : "pts-hairline-bright"
        }`}
      />
      <div
        ref={glowRef}
        aria-hidden="true"
        style={{ opacity: 0 }}
        className={`pointer-events-none absolute inset-0 z-0 transition-opacity duration-300 ${
          theme === "dark" ? "pts-spotlight-dark" : "pts-spotlight-light"
        }`}
      />
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}

interface MagneticButtonProps {
  children: ReactNode;
  className?: string;
  strength?: number;
  onClick?: React.MouseEventHandler<HTMLElement>;
  type?: "button" | "submit" | "reset";
  "aria-label"?: string;
}

/**
 * Subtle magnetic pointer-follow wrapper for executive CTAs.
 * Renders a native accessible <button> when onClick is provided, or a <div> wrapper around Links/buttons.
 * Uses direct DOM transforms via ref and disables automatically on coarse pointers or reduced motion.
 */
export function MagneticButton({
  children,
  className = "inline-block",
  strength = 0.24,
  onClick,
  type = "button",
  "aria-label": ariaLabel,
}: MagneticButtonProps) {
  const ref = useRef<HTMLElement | null>(null);
  const enabledRef = useRef(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    enabledRef.current = finePointer && !reduced;
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const el = ref.current;
    if (!enabledRef.current || !el) return;
    const rect = el.getBoundingClientRect();
    const relX = e.clientX - (rect.left + rect.width / 2);
    const relY = e.clientY - (rect.top + rect.height / 2);
    const clampedX = Math.max(-8, Math.min(8, relX * strength));
    const clampedY = Math.max(-6, Math.min(6, relY * strength));
    el.style.transition = "transform 0.1s linear";
    el.style.transform = `translate3d(${clampedX.toFixed(1)}px, ${clampedY.toFixed(1)}px, 0)`;
  };

  const handleMouseLeave = () => {
    const el = ref.current;
    if (!el) return;
    el.style.transition = "transform 0.35s cubic-bezier(0.22, 1, 0.36, 1)";
    el.style.transform = "translate3d(0px, 0px, 0)";
  };

  if (onClick) {
    return (
      <button
        ref={ref as React.RefObject<HTMLButtonElement>}
        type={type}
        aria-label={ariaLabel}
        onClick={onClick}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className={className}
      >
        {children}
      </button>
    );
  }

  return (
    <div
      ref={ref as React.RefObject<HTMLDivElement>}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={className}
    >
      {children}
    </div>
  );
}

interface ArchitecturalCornersProps {
  theme?: "dark" | "light";
  className?: string;
}

/**
 * Precision drafting corner ticks that elevate hero frames, media stages, and 3D canvases.
 */
export function ArchitecturalCorners({
  theme = "dark",
  className = "",
}: ArchitecturalCornersProps) {
  const primary = theme === "dark" ? "border-[#00D9FF]/60" : "border-[#0077B6]/50";
  const secondary = theme === "dark" ? "border-[#35E6FF]/50" : "border-[#00D9FF]/60";

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 z-20 ${className}`}
    >
      <span className={`absolute left-3 top-3 h-3.5 w-3.5 border-l border-t ${primary}`} />
      <span className={`absolute right-3 top-3 h-3.5 w-3.5 border-r border-t ${secondary}`} />
      <span className={`absolute bottom-3 left-3 h-3.5 w-3.5 border-b border-l ${secondary}`} />
      <span className={`absolute bottom-3 right-3 h-3.5 w-3.5 border-b border-r ${primary}`} />
    </div>
  );
}

interface ParallaxStageProps {
  children: ReactNode;
  className?: string;
  yOffset?: number;
}

/**
 * Scroll-scrubbed vertical parallax container for layered imagery and bento stages.
 * Scales down automatically on narrow mobile screens for smooth scrolling.
 */
export function ParallaxStage({
  children,
  className = "",
  yOffset = 28,
}: ParallaxStageProps) {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced || !ref.current) return;

    const effectiveOffset =
      typeof window !== "undefined" && window.innerWidth < 768
        ? Math.min(12, yOffset * 0.45)
        : yOffset;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ref.current,
        { y: effectiveOffset },
        {
          y: -effectiveOffset,
          ease: "none",
          scrollTrigger: {
            trigger: ref.current,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.7,
          },
        }
      );
    }, ref);

    return () => ctx.revert();
  }, [yOffset]);

  return (
    <div ref={ref} className={`will-change-transform ${className}`}>
      {children}
    </div>
  );
}

interface RevealBlockProps {
  children: ReactNode;
  className?: string;
  direction?: "up" | "down" | "left" | "right" | "scale";
  delay?: number;
  duration?: number;
}

/**
 * Responsive scroll-triggered reveal wrapper tuned for mobile and desktop travel distances.
 */
export function RevealBlock({
  children,
  className = "",
  direction = "up",
  delay = 0,
  duration = 0.55,
}: RevealBlockProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  const initialVariant =
    direction === "up"
      ? { opacity: 0, y: 18 }
      : direction === "down"
      ? { opacity: 0, y: -18 }
      : direction === "left"
      ? { opacity: 0, x: -20 }
      : direction === "right"
      ? { opacity: 0, x: 20 }
      : { opacity: 0, scale: 0.96 };

  return (
    <motion.div
      initial={initialVariant}
      whileInView={{ opacity: 1, x: 0, y: 0, scale: 1 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration, delay, ease: EASE_PTS }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * Orchestrated staggered grid container + items for crisp card sequences across pages.
 */
export function StaggerGrid({
  children,
  className = "",
  stagger = 0.06,
  role,
  "aria-label": ariaLabel,
  onKeyDown,
}: {
  children: ReactNode;
  className?: string;
  stagger?: number;
  role?: string;
  "aria-label"?: string;
  onKeyDown?: React.KeyboardEventHandler<HTMLDivElement>;
}) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return (
      <div
        role={role}
        aria-label={ariaLabel}
        onKeyDown={onKeyDown}
        className={className}
      >
        {children}
      </div>
    );
  }

  return (
    <motion.div
      role={role}
      aria-label={ariaLabel}
      onKeyDown={onKeyDown}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: "some" }}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: stagger,
          },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 16 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.48, ease: EASE_PTS },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * GPU-lightweight subtle cyan ambient field + floating architectural rings for dark flagship sections.
 * Automatically simplifies on mobile and pauses animation under prefers-reduced-motion.
 */
export function AmbientCyanField({
  className = "",
  intensity = "normal",
}: {
  className?: string;
  intensity?: "normal" | "subtle";
}) {
  const prefersReduced = useReducedMotion();
  const primaryGlow = intensity === "subtle" ? "bg-[#00D9FF]/5" : "bg-[#00D9FF]/8";
  const secondaryGlow = intensity === "subtle" ? "bg-[#3478F6]/6" : "bg-[#3478F6]/10";

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      <div
        className={`absolute -left-24 top-12 h-72 w-72 rounded-full ${primaryGlow} blur-[120px] ${
          prefersReduced ? "" : "pts-float-slow"
        }`}
      />
      <div
        className={`hidden sm:block absolute -right-24 bottom-10 h-80 w-80 rounded-full ${secondaryGlow} blur-[140px] ${
          prefersReduced ? "" : "pts-float-slow"
        }`}
      />
      <FloatingTechElements />
      {!prefersReduced && (
        <span className="pts-hairline-sweep absolute inset-x-0 top-0 h-px w-1/2 bg-gradient-to-r from-transparent via-[#00D9FF]/60 to-transparent" />
      )}
    </div>
  );
}

/**
 * Understated floating technology HUD geometry (orbital arcs & drafting nodes)
 * tailored for desktop/tablet without obscuring readable copy or interactive controls.
 */
export function FloatingTechElements({
  theme = "dark",
  className = "",
}: {
  theme?: "dark" | "light";
  className?: string;
}) {
  const prefersReduced = useReducedMotion();
  const strokeMain =
    theme === "dark" ? "rgba(0, 217, 255, 0.16)" : "rgba(0, 119, 182, 0.11)";
  const strokeAccent =
    theme === "dark" ? "rgba(53, 230, 255, 0.24)" : "rgba(52, 120, 246, 0.14)";

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      <svg
        viewBox="0 0 260 260"
        className={`hidden md:block absolute -right-14 top-10 h-56 w-56 opacity-70 ${
          prefersReduced ? "" : "pts-orbit-slow"
        }`}
        fill="none"
      >
        <circle
          cx="130"
          cy="130"
          r="102"
          stroke={strokeMain}
          strokeWidth="1"
          strokeDasharray="6 10"
        />
        <circle
          cx="130"
          cy="130"
          r="68"
          stroke={strokeAccent}
          strokeWidth="0.85"
          strokeDasharray="24 14"
        />
        <circle cx="232" cy="130" r="2.5" fill={strokeAccent} />
      </svg>

      <div
        className={`hidden lg:block absolute bottom-16 left-8 h-3 w-3 rotate-45 border ${
          theme === "dark" ? "border-[#00D9FF]/30" : "border-[#0077B6]/20"
        } ${prefersReduced ? "" : "pts-float-slow"}`}
      />
    </div>
  );
}

/**
 * Smooth text reveal mask for headlines, taglines, and chapter kickers.
 */
export function TextReveal({
  children,
  className = "",
  delay = 0,
  duration = 0.55,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
}) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div className={`overflow-hidden ${className}`}>
      <motion.div
        initial={{ y: "100%", opacity: 0.15 }}
        whileInView={{ y: "0%", opacity: 1 }}
        viewport={{ once: true, amount: "some" }}
        transition={{ duration, delay, ease: EASE_PTS }}
      >
        {children}
      </motion.div>
    </div>
  );
}

/**
 * Cinematic curtain mask container for high-resolution photography, mockups, and dashboards.
 */
export function CinematicMask({
  children,
  className = "",
  direction = "up",
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  direction?: "up" | "left" | "right";
  delay?: number;
}) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  const initialClip =
    direction === "left"
      ? "inset(0% 100% 0% 0%)"
      : direction === "right"
      ? "inset(0% 0% 0% 100%)"
      : "inset(12% 0% 0% 0%)";

  return (
    <motion.div
      initial={{ clipPath: initialClip, opacity: 0.82 }}
      whileInView={{ clipPath: "inset(0% 0% 0% 0%)", opacity: 1 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.68, delay, ease: EASE_PTS }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface SectionIndexRailProps {
  chapter: string;
  label: string;
  theme?: "dark" | "light";
  rightLabel?: string;
}

/**
 * Editorial architectural divider rail with animated cyan beam & chapter index.
 * Text colors are strictly preserved.
 */
export function SectionIndexRail({
  chapter,
  label,
  theme = "dark",
  rightLabel,
}: SectionIndexRailProps) {
  const isDark = theme === "dark";
  const prefersReduced = useReducedMotion();

  return (
    <motion.div
      initial={prefersReduced ? false : { opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.45, ease: EASE_PTS }}
      className={`relative mb-8 flex items-center justify-between gap-4 border-b pb-3.5 ${
        isDark ? "border-[#14283D]" : "border-[#D5DEE8]"
      }`}
    >
      <motion.span
        aria-hidden="true"
        initial={prefersReduced ? false : { scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, amount: "some" }}
        transition={{ duration: 0.75, ease: EASE_PTS }}
        className={`pointer-events-none absolute -bottom-px left-0 h-[1.5px] w-28 origin-left sm:w-44 ${
          isDark
            ? "bg-gradient-to-r from-[#00D9FF] via-[#35E6FF] to-transparent"
            : "bg-gradient-to-r from-[#0077B6] via-[#00D9FF] to-transparent"
        }`}
      />

      <div className="flex items-center gap-3">
        <span
          className={`font-mono text-xs font-bold tracking-[0.14em] tabular-nums ${
            isDark ? "text-[#00D9FF]" : "text-[#0077B6]"
          }`}
        >
          {chapter}
        </span>
        <span
          className={`h-px w-8 ${
            isDark ? "bg-[#00D9FF]/55" : "bg-[#0077B6]/45"
          }`}
        />
        <span
          className={`pts-eyebrow ${
            isDark ? "text-[#C7D2DE]" : "text-[#475569]"
          }`}
        >
          {label}
        </span>
      </div>
      {rightLabel && (
        <span
          className={`hidden font-mono text-xs uppercase tracking-[0.14em] sm:inline ${
            isDark ? "text-[#94A3B8]" : "text-[#475569]"
          }`}
        >
          {rightLabel}
        </span>
      )}
    </motion.div>
  );
}

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  accentWord?: string;
  editorialAccent?: string;
  description?: string;
  align?: "left" | "center";
  theme?: "light" | "dark";
  rightSlot?: ReactNode;
}

/**
 * Editorial heading block across Deep Navy Dark and Ivory Light chapters
 * with cohesive scroll-triggered eyebrow rule & headline stagger.
 * Preserves established typography text color combinations verbatim.
 */
export function SectionHeader({
  eyebrow,
  title,
  accentWord,
  editorialAccent,
  description,
  align = "left",
  theme = "light",
  rightSlot,
}: SectionHeaderProps) {
  const isLight = theme === "light";
  const isCenter = align === "center";
  const prefersReduced = useReducedMotion();

  return (
    <motion.div
      initial={prefersReduced ? false : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.55, ease: EASE_PTS }}
      className={`mb-10 flex flex-col gap-5 sm:mb-14 ${
        isCenter
          ? "items-center text-center"
          : "md:flex-row md:items-end md:justify-between"
      }`}
    >
      <div className={isCenter ? "max-w-3xl" : "max-w-2xl"}>
        <div
          className={`flex items-center gap-3 ${
            isCenter ? "justify-center" : ""
          }`}
        >
          <span
            className={`h-px w-7 ${
              isLight
                ? "bg-gradient-to-r from-[#0077B6] to-[#00D9FF]"
                : "bg-gradient-to-r from-[#00D9FF] to-[#35E6FF]"
            }`}
          />
          <p
            className={`pts-eyebrow ${
              isLight ? "text-[#0077B6]" : "text-[#00D9FF]"
            }`}
          >
            {eyebrow}
          </p>
        </div>

        <h2
          className={`pts-section-title mt-3.5 ${
            isLight ? "text-[#07111F]" : "text-[#FFFFFF]"
          }`}
        >
          {title}{" "}
          {accentWord && (
            <span className={isLight ? "text-[#0077B6]" : "text-[#35E6FF]"}>
              {accentWord}
            </span>
          )}
          {editorialAccent && (
            <span
              className={`font-editorial italic font-normal ${
                isLight ? "text-[#0077B6]" : "text-[#35E6FF]"
              }`}
            >
              {" "}
              {editorialAccent}
            </span>
          )}
        </h2>

        {description && (
          <p
            className={`pts-lead mt-4 ${
              isCenter ? "mx-auto max-w-2xl" : "max-w-xl"
            } ${isLight ? "text-[#475569]" : "text-[#C5D0DC]"}`}
          >
            {description}
          </p>
        )}
      </div>

      {rightSlot && <div className="shrink-0">{rightSlot}</div>}
    </motion.div>
  );
}

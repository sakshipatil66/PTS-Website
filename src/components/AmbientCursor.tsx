import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";

/**
 * Subtle desktop radial ambient cursor spotlight layered behind interactive content.
 * Automatically disabled on touch devices and prefers-reduced-motion.
 */
export default function AmbientCursor() {
  const prefersReduced = useReducedMotion();
  const glowRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (prefersReduced || typeof window === "undefined") return;
    if (window.matchMedia("(pointer: coarse)").matches) return;

    let rafId = 0;
    let targetX = -400;
    let targetY = -400;
    let currentX = -400;
    let currentY = -400;

    const handleMove = (e: MouseEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
    };

    const tick = () => {
      currentX += (targetX - currentX) * 0.14;
      currentY += (targetY - currentY) * 0.14;
      if (glowRef.current) {
        glowRef.current.style.transform = `translate3d(${currentX - 220}px, ${currentY - 220}px, 0)`;
      }
      rafId = window.requestAnimationFrame(tick);
    };

    window.addEventListener("mousemove", handleMove, { passive: true });
    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("mousemove", handleMove);
      window.cancelAnimationFrame(rafId);
    };
  }, [prefersReduced]);

  if (prefersReduced) return null;

  return (
    <div
      ref={glowRef}
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[5] hidden h-[440px] w-[440px] rounded-full opacity-55 will-change-transform lg:block"
      style={{
        transform: "translate3d(-440px, -440px, 0)",
        background:
          "radial-gradient(circle, rgba(0, 217, 255, 0.08) 0%, rgba(53, 230, 255, 0.04) 38%, transparent 72%)",
      }}
    />
  );
}

import { useEffect, useRef, useState } from "react";

interface CinematicVideoBackdropProps {
  desktopSrc: string;
  mobileSrc?: string;
  poster: string;
  posterAlt: string;
  className?: string;
  videoClassName?: string;
  overlayStyle?: string;
  preload?: "auto" | "metadata" | "none";
  playbackRate?: number;
}

/**
 * Reusable Midnight Luxury video layer.
 * Handles responsive source selection, poster fallback, error recovery,
 * prefers-reduced-motion compliance, and controlled low-veil contrast scrims.
 */
export default function CinematicVideoBackdrop({
  desktopSrc,
  mobileSrc,
  poster,
  posterAlt,
  className = "",
  videoClassName = "",
  overlayStyle = "linear-gradient(102deg, rgba(7,17,31,0.78) 0%, rgba(7,17,31,0.54) 50%, rgba(11,25,43,0.30) 100%)",
  preload = "metadata",
  playbackRate = 1,
}: CinematicVideoBackdropProps) {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [videoReady, setVideoReady] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const mqMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const mqMobile = window.matchMedia("(max-width: 767px)");

    const sync = () => {
      setPrefersReducedMotion(mqMotion.matches);
      setIsMobile(mqMobile.matches);
    };
    sync();

    mqMotion.addEventListener("change", sync);
    mqMobile.addEventListener("change", sync);
    return () => {
      mqMotion.removeEventListener("change", sync);
      mqMobile.removeEventListener("change", sync);
    };
  }, []);

  const activeSrc = isMobile && mobileSrc ? mobileSrc : desktopSrc;

  useEffect(() => {
    const vid = videoRef.current;
    if (!vid) return;

    setVideoFailed(false);
    vid.playbackRate = playbackRate;
    if (vid.readyState >= 2) {
      setVideoReady(true);
    }

    if (prefersReducedMotion) {
      vid.pause();
    } else {
      vid.muted = true;
      vid.play().catch(() => {
        // Fallback poster stays visible if browser defers autoplay
      });
    }
  }, [activeSrc, prefersReducedMotion, playbackRate]);

  return (
    <div
      className={`pointer-events-none absolute inset-0 overflow-hidden bg-[#07111F] ${className}`}
      aria-hidden="true"
    >
      {/* Crisp Poster Fallback Layer */}
      <img
        src={poster}
        alt={posterAlt}
        referrerPolicy="no-referrer"
        className={`absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-700 ${
          prefersReducedMotion || videoFailed || !videoReady
            ? "opacity-100"
            : "opacity-0"
        }`}
      />

      {/* Responsive Background Video */}
      {!prefersReducedMotion && !videoFailed && (
        <video
          ref={videoRef}
          key={activeSrc}
          src={activeSrc}
          poster={poster}
          autoPlay
          muted
          loop
          playsInline
          preload={preload}
          onLoadedData={() => setVideoReady(true)}
          onCanPlay={() => setVideoReady(true)}
          onPlaying={() => setVideoReady(true)}
          onError={() => setVideoFailed(true)}
          className={`absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-700 ${
            videoReady ? "opacity-100" : "opacity-0"
          } ${videoClassName}`}
        />
      )}

      {/* Controlled Scrim Protecting Contrast Without Burying Footage */}
      <div
        className="absolute inset-0"
        style={{ background: overlayStyle }}
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(to bottom, rgba(7,17,31,0.42) 0%, rgba(7,17,31,0.06) 24%, rgba(7,17,31,0.10) 76%, rgba(7,17,31,0.88) 100%)",
        }}
      />
    </div>
  );
}

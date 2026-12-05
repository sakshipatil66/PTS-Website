import { useEffect, useRef, useState } from "react";
import HeroBuilding3DStage from "../three/HeroBuilding3DStage";
import SectionErrorBoundary from "../common/SectionErrorBoundary";

export interface HeroVideoSlideMedia {
  id: string;
  desktopSrc: string;
  mobileSrc?: string;
  poster: string;
  mobilePoster?: string;
  posterAlt: string;
  playbackRate?: number;
  objectPositionClass?: string;
}

interface HeroVideoStageProps {
  slides: HeroVideoSlideMedia[];
  activeSlide: number;
  prefersReducedMotion: boolean;
  introWaiting?: boolean;
  className?: string;
}

/**
 * Multi-slide video backdrop stage:
 * - Each slide owns its dedicated video background + mobile fallback + poster fallback.
 * - Preloads the upcoming slide cleanly to prevent black frames or flicker.
 * - Immediately pauses all inactive slide videos to save CPU/GPU budget.
 * - Respects prefers-reduced-motion by pausing playback and showing crisp high-res posters.
 */
export default function HeroVideoStage({
  slides,
  activeSlide,
  prefersReducedMotion,
  introWaiting = false,
  className = "",
}: HeroVideoStageProps) {
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== "undefined"
      ? window.matchMedia("(max-width: 1023px)").matches
      : false
  );
  const [readyMap, setReadyMap] = useState<Record<string, boolean>>({});
  const [failedMap, setFailedMap] = useState<Record<string, boolean>>({});
  const videoRefs = useRef<Array<HTMLVideoElement | null>>([]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const mqMobile = window.matchMedia("(max-width: 1023px)");
    const sync = () => setIsMobile(mqMobile.matches);
    sync();
    mqMobile.addEventListener("change", sync);
    return () => mqMobile.removeEventListener("change", sync);
  }, []);

  const [slide0PanActive, setSlide0PanActive] = useState(
    activeSlide === 0 && !introWaiting
  );

  const totalSlides = slides.length;
  const nextSlide = totalSlides > 0 ? (activeSlide + 1) % totalSlides : 0;

  useEffect(() => {
    if (activeSlide === 0 && !introWaiting) {
      setSlide0PanActive(true);
      return;
    }
    if (introWaiting) {
      setSlide0PanActive(false);
      return;
    }
    const timer = window.setTimeout(() => {
      setSlide0PanActive(false);
    }, 560);
    return () => window.clearTimeout(timer);
  }, [activeSlide, introWaiting]);

  useEffect(() => {
    if (totalSlides === 0) return;

    videoRefs.current.forEach((vid, idx) => {
      if (!vid) return;
      const slide = slides[idx];
      if (!slide) return;

      vid.playbackRate = slide.playbackRate ?? 0.92;

      if (prefersReducedMotion || idx !== activeSlide) {
        if (!vid.paused) {
          vid.pause();
        }
        // Explicitly warm-buffer the next slide so transition has frames ready
        if (!prefersReducedMotion && idx === nextSlide && vid.readyState === 0) {
          vid.preload = "auto";
          vid.load();
        }
        return;
      }

      // Active slide: play muted inline
      vid.muted = true;
      if (vid.readyState >= 2) {
        setReadyMap((prev) => (prev[slide.id] ? prev : { ...prev, [slide.id]: true }));
      }
      const playPromise = vid.play();
      if (playPromise && typeof playPromise.catch === "function") {
        playPromise.catch(() => {
          // Poster layer remains gracefully visible if browser defers autoplay
        });
      }
    });
  }, [activeSlide, nextSlide, prefersReducedMotion, isMobile, slides, totalSlides]);

  return (
    <div
      className={`pointer-events-none absolute inset-0 overflow-hidden bg-[#040A13] ${className}`}
      aria-hidden="true"
    >
      {slides.map((slide, idx) => {
        const isActive = idx === activeSlide;
        const isNext = idx === nextSlide;
        const activeSrc =
          isMobile && slide.mobileSrc ? slide.mobileSrc : slide.desktopSrc;
        const hasVideo = Boolean(activeSrc && activeSrc.trim().length > 0);
        const activePoster =
          isMobile && slide.mobilePoster ? slide.mobilePoster : slide.poster;
        const hasFailed = Boolean(failedMap[slide.id]);
        const isVideoReady = hasVideo && Boolean(readyMap[slide.id]);
        const keepPosterVisible = !hasVideo || prefersReducedMotion || hasFailed || !isVideoReady;

        return (
          <div
            key={slide.id}
            data-slide-video={slide.id}
            data-active={isActive ? "true" : "false"}
            className="absolute inset-0 transition-opacity duration-500 ease-out"
            style={{
              opacity: isActive ? 1 : 0,
              zIndex: isActive ? 2 : isNext ? 1 : 0,
            }}
          >
            {/* Always-present crisp architectural photo / poster layer */}
            <img
              src={activePoster}
              alt={slide.posterAlt}
              loading={isActive || isNext ? "eager" : "lazy"}
              decoding="async"
              referrerPolicy="no-referrer"
              className={`pts-img-crisp absolute inset-0 h-full w-full object-cover ${
                slide.objectPositionClass ?? "object-center"
              } ${
                idx === 0 && !prefersReducedMotion && slide0PanActive
                  ? "pts-hero-pan-ltr"
                  : idx > 0 && !prefersReducedMotion && isActive && keepPosterVisible
                  ? "pts-ken-burns"
                  : ""
              }`}
            />

            {idx === 0 && !introWaiting && (
              <SectionErrorBoundary name="HeroBuilding3DStage" fallback={null}>
                <HeroBuilding3DStage
                  desktopImage={slide.poster}
                  mobileImage={slide.mobilePoster ?? slide.poster}
                  isActive={isActive}
                  isMobile={isMobile}
                  prefersReducedMotion={prefersReducedMotion}
                />
              </SectionErrorBoundary>
            )}

            {hasVideo && !prefersReducedMotion && !hasFailed && (
              <video
                ref={(el) => {
                  videoRefs.current[idx] = el;
                }}
                key={`${slide.id}-${activeSrc}`}
                src={activeSrc}
                poster={activePoster}
                muted
                loop
                playsInline
                autoPlay={isActive}
                preload={isActive || isNext ? "auto" : "metadata"}
                onPlaying={() =>
                  setReadyMap((prev) =>
                    prev[slide.id] ? prev : { ...prev, [slide.id]: true }
                  )
                }
                onTimeUpdate={(e) => {
                  if (e.currentTarget.currentTime > 0.04) {
                    setReadyMap((prev) =>
                      prev[slide.id] ? prev : { ...prev, [slide.id]: true }
                    );
                  }
                }}
                onError={() =>
                  setFailedMap((prev) => ({ ...prev, [slide.id]: true }))
                }
                className={`absolute inset-0 h-full w-full object-cover ${
                  slide.objectPositionClass ?? "object-center"
                } transition-opacity duration-500 ${
                  isVideoReady ? "opacity-100" : "opacity-0"
                }`}
              />
            )}
          </div>
        );
      })}

      {/* Balanced Directional Readability Scrim: Protects Left Hero Copy, Keeps Right Video & Building Clear */}
      <div
        className="absolute inset-0 z-[3] hidden lg:block"
        style={{
          background:
            "linear-gradient(96deg, rgba(4,10,19,0.88) 0%, rgba(4,10,19,0.60) 36%, rgba(4,10,19,0.16) 56%, rgba(4,10,19,0.03) 100%)",
        }}
      />
      <div
        className="absolute inset-0 z-[3] lg:hidden"
        style={{
          background:
            "linear-gradient(to bottom, rgba(4,10,19,0.80) 0%, rgba(4,10,19,0.44) 36%, rgba(4,10,19,0.04) 56%, rgba(4,10,19,0.06) 80%, rgba(4,10,19,0.72) 100%)",
        }}
      />
      <div
        className="absolute inset-0 z-[3]"
        style={{
          background:
            "linear-gradient(to bottom, rgba(4,10,19,0.38) 0%, rgba(4,10,19,0.02) 20%, rgba(4,10,19,0.04) 80%, rgba(4,10,19,0.78) 100%)",
        }}
      />
    </div>
  );
}

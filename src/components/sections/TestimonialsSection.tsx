import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import {
  ArchitecturalCorners,
  RevealBlock,
  SectionHeader,
  SectionIndexRail,
  SpotlightFrame,
} from "@/components/common/MotionPrimitives";

interface Testimonial {
  id: number;
  company: string;
  industry: string;
  services: string[];
  testimonial: string;
  category: string;
  rating: number;
  highlight: string;
  date: string;
  logo: string;
}

const TestimonialsSection = () => {
  const testimonials: Testimonial[] = [
    {
      id: 1,
      company: "Zarinova",
      industry: "Event Management & Entertainment",
      services: ["Branding", "Tech Support"],
      testimonial:
        "Collaborating with Pawar Technology Services has been a smooth and motivating experience. Their team handles everything from branding to backend tech support, keeping our digital presence and business operations running well.",
      category: "Brand Identity",
      rating: 5,
      highlight: "Ideal Technology Partner",
      date: "2024-01-15",
      logo: "/image/brand/11.png",
    },
    {
      id: 2,
      company: "Delight Properties",
      industry: "Real Estate",
      services: ["Website", "Branding"],
      testimonial:
        "Collaborating with Pawar Technology Services was one of the smartest things we did for our brand. They caught our vision and turned it into an effective brand image with a stunning, easy-to-use website.",
      category: "Website",
      rating: 5,
      highlight: "Credible Digital Presence",
      date: "2024-02-20",
      logo: "/image/brand/18.png",
    },
    {
      id: 3,
      company: "Celeb",
      industry: "Fashion Brand",
      services: ["Branding", "Website", "Social Media"],
      testimonial:
        "The Celeb brand owes its successful launch to PTS who served as an essential partner in its creation. They managed every aspect of our branding development with high levels of creativity and precision.",
      category: "Branding",
      rating: 5,
      highlight: "Precision Brand Execution",
      date: "2024-03-10",
      logo: "/image/brand/6.jpg",
    },
    {
      id: 4,
      company: "Al Buraak Fashion",
      industry: "Fashion E-Commerce",
      services: ["Website", "Design", "Technical Support"],
      testimonial:
        "PTS took responsibility for handling our fashion website and they surpassed our anticipations. Their team delivers continuous updates and design improvements that keep our platform contemporary and speedy.",
      category: "Website",
      rating: 5,
      highlight: "Continuous Technical Care",
      date: "2024-04-05",
      logo: "/image/brand/Alburaak Fashion.png",
    },
    {
      id: 5,
      company: "Vistabella Realty",
      industry: "Real Estate",
      services: ["Website", "Brand Identity"],
      testimonial:
        "PTS played a crucial role in boosting our market standing in the competitive real estate sector. We received complete solutions that matched our high-end positioning.",
      category: "Brand Identity",
      rating: 5,
      highlight: "High-End Brand Positioning",
      date: "2024-05-12",
      logo: "/image/brand/Vistabella Realty.png",
    },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [isHovered, setIsHovered] = useState(false);
  const [userPaused, setUserPaused] = useState(false);

  const currentTestimonial = testimonials[currentIndex];
  const isPaused = isHovered || userPaused;

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion || isPaused) return;

    const interval = setInterval(() => {
      setDirection(1);
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 6500);

    return () => clearInterval(interval);
  }, [testimonials.length, isPaused]);

  const goToNext = () => {
    setDirection(1);
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const goToPrev = () => {
    setDirection(-1);
    setCurrentIndex((prev) =>
      prev === 0 ? testimonials.length - 1 : prev - 1
    );
  };

  const goToSlide = (index: number) => {
    setDirection(index >= currentIndex ? 1 : -1);
    setCurrentIndex(index);
  };

  const slideVariants = {
    enter: (dir: number) => ({
      x: dir > 0 ? 30 : -30,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
      transition: {
        duration: 0.4,
        ease: [0.22, 1, 0.36, 1] as const,
      },
    },
    exit: (dir: number) => ({
      x: dir > 0 ? -24 : 24,
      opacity: 0,
      transition: {
        duration: 0.25,
        ease: [0.22, 1, 0.36, 1] as const,
      },
    }),
  };

  return (
    <section
      id="testimonials"
      className="bg-ivory-editorial pts-section relative overflow-x-clip border-t border-[#D5DEE8] text-[#07111F]"
    >
      <div className="pts-container relative z-10">
        <SectionIndexRail
          chapter="08B"
          label="Client Proof"
          theme="light"
          rightLabel="Client Testimonials"
        />

        <SectionHeader
          eyebrow="Client Voices"
          title="Trusted by"
          editorialAccent="Growing Businesses."
          description="Hear directly from leadership teams we partner with across real estate, apparel commerce, architecture, and live entertainment."
          align="center"
          theme="light"
        />

        <RevealBlock
          delay={0.08}
          className="relative z-10"
        >
          <div
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            onFocusCapture={() => setIsHovered(true)}
            onBlurCapture={() => setIsHovered(false)}
          >
          <SpotlightFrame
            theme="light"
            className="pts-surface-light relative overflow-hidden border-[#D5DEE8] bg-white shadow-[0_24px_64px_rgba(7,17,31,0.08)]"
          >
            <ArchitecturalCorners theme="light" />
            <div className="pts-hairline-cyan pts-hairline-sweep pointer-events-none absolute inset-x-0 top-0 h-[2px]" />

            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={currentTestimonial.id}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                className="relative z-10 px-5 pb-4 pt-5 sm:px-7 sm:pt-5 lg:px-8"
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-baseline gap-3 tabular-nums">
                    <span className="font-editorial text-2xl italic leading-none text-[#0077B6]">
                      {String(currentIndex + 1).padStart(2, "0")}
                    </span>
                    <span className="font-mono text-xs font-medium text-[#64748B]">
                      / {String(testimonials.length).padStart(2, "0")} ·{" "}
                      {currentTestimonial.highlight}
                    </span>
                  </div>

                  <span className="rounded-md border border-[#D5DEE8] bg-[#FAFBFD] px-2.5 py-1 font-mono text-xs font-semibold uppercase tracking-wider text-[#0077B6]">
                    {currentTestimonial.category}
                  </span>
                </div>

                <div className="relative mt-3 grid gap-3 lg:grid-cols-[72px_1fr] lg:items-start">
                  <div className="pointer-events-none hidden lg:block">
                    <div className="select-none font-editorial text-[88px] leading-[0.68] text-[#0077B6]/20">
                      &ldquo;
                    </div>
                  </div>

                  <div className="max-w-[900px]">
                    <p className="font-editorial text-[17px] italic leading-[1.45] tracking-[-0.01em] text-[#07111F] sm:text-[20px] lg:text-[22px]">
                      {currentTestimonial.testimonial}
                    </p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Persistent Bottom Identity + Navigation + Progress */}
            <div className="relative z-10 border-t border-[#E2E8F0] bg-[#FAFBFD] px-5 pb-4 pt-3.5 sm:px-7 sm:pb-4 lg:px-8">
              <div className="grid gap-3 pb-3 lg:grid-cols-[1fr_auto] lg:items-end">
                <div className="flex items-center gap-3.5">
                  <motion.div
                    key={`logo-${currentTestimonial.id}`}
                    initial={{ scale: 0.9, opacity: 0.6 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ type: "spring", stiffness: 360, damping: 24 }}
                    className="grid h-12 w-20 shrink-0 place-items-center overflow-hidden rounded-xl border border-[#1E3A5F] bg-[#071525] p-1.5 shadow-sm sm:w-22"
                  >
                    <img
                      src={currentTestimonial.logo}
                      alt={currentTestimonial.company}
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      className="pts-img-crisp h-full w-full object-contain"
                    />
                  </motion.div>

                  <div>
                    <h3 className="pts-card-title text-[#07111F]">
                      {currentTestimonial.company}
                    </h3>
                    <p className="mt-0.5 text-xs font-medium text-[#475569] sm:text-sm">
                      {currentTestimonial.industry}{" "}
                      <span className="mx-1 text-[#0077B6]" aria-hidden="true">
                        ·
                      </span>{" "}
                      <span className="text-[#3478F6]">
                        {currentTestimonial.services.join(" / ")}
                      </span>
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-end gap-3">
                  <Link
                    to="/case-studies"
                    className="pts-link-underline mr-2 min-h-[44px] sm:min-h-0 text-xs font-semibold text-[#3478F6]"
                  >
                    Explore Case Studies →
                  </Link>

                  <button
                    type="button"
                    onClick={() => setUserPaused((p) => !p)}
                    aria-pressed={userPaused}
                    aria-label={
                      userPaused
                        ? "Resume testimonials carousel"
                        : "Pause testimonials carousel"
                    }
                    className="grid h-11 w-11 place-items-center rounded-lg border border-[#C5D0DC] bg-[#FFFFFF] text-[#07111F] transition-colors duration-150 hover:border-[#0077B6] hover:text-[#0077B6]"
                  >
                    {userPaused ? (
                      <Play className="h-4 w-4" />
                    ) : (
                      <Pause className="h-4 w-4" />
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={goToPrev}
                    aria-label="Previous testimonial"
                    className="grid h-11 w-11 place-items-center rounded-lg border border-[#C5D0DC] bg-[#FFFFFF] text-[#07111F] transition-colors duration-150 hover:border-[#0077B6] hover:text-[#0077B6]"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>

                  <button
                    type="button"
                    onClick={goToNext}
                    aria-label="Next testimonial"
                    className="grid h-11 w-11 place-items-center rounded-lg bg-[#040A13] text-[#35E6FF] transition-colors duration-150 hover:bg-[#3478F6] hover:text-white"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </div>
              </div>

              {/* Segmented Electric Cyan Progress */}
              <div className="grid grid-cols-5 gap-1.5 sm:gap-2">
                {testimonials.map((t, index) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => goToSlide(index)}
                    aria-label={`Go to testimonial ${index + 1}`}
                    className="group flex min-h-[44px] min-w-[44px] items-center py-4 sm:min-w-0"
                  >
                    <span className="block h-1.5 w-full overflow-hidden bg-[#DDE5EF]">
                      <motion.span
                        initial={false}
                        animate={{
                          width:
                            index <= currentIndex ? "100%" : "0%",
                        }}
                        transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
                        className={`block h-full ${
                          index === currentIndex
                            ? "bg-gradient-to-r from-[#0077B6] via-[#00D9FF] to-[#3478F6]"
                            : index < currentIndex
                            ? "bg-[#07111F]/35"
                            : "bg-[#0077B6]/40 group-hover:w-full"
                        }`}
                      />
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </SpotlightFrame>
          </div>
        </RevealBlock>
      </div>
    </section>
  );
};

export default TestimonialsSection;
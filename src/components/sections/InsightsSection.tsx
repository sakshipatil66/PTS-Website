import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ArrowUpRight, BookOpen } from "lucide-react";
import { blogPosts } from "@/data/blogData";
import {
  ArchitecturalCorners,
  CinematicMask,
  RevealBlock,
  SectionHeader,
  SectionIndexRail,
  SpotlightFrame,
} from "@/components/common/MotionPrimitives";

export default function InsightsSection() {
  const prefersReduced = useReducedMotion();
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  const categories = useMemo(
    () => ["All", ...Array.from(new Set(blogPosts.map((p) => p.category)))],
    []
  );

  const visiblePosts = useMemo(() => {
    if (selectedCategory === "All") return blogPosts;
    return blogPosts.filter((post) => post.category === selectedCategory);
  }, [selectedCategory]);

  const featuredPost = visiblePosts[0] ?? blogPosts[0];
  const secondaryPosts = visiblePosts.slice(1, 5);

  return (
    <section
      id="insights"
      className="bg-ivory-editorial pts-section relative overflow-x-clip border-t border-[#D5DEE8] text-[#07111F]"
    >
      <div className="pointer-events-none absolute inset-0 bg-ivory-grid opacity-55" />

      <div className="pts-container relative z-10">
        <SectionIndexRail
          chapter="08F"
          label="Insights & Technical Journal"
          theme="light"
          rightLabel="Pune Engineering Dispatches"
        />

        <SectionHeader
          eyebrow="PTS Research & Perspective"
          title="Engineering Notes &"
          editorialAccent="Growth Insights."
          description="Practical essays on CRM architecture, GST billing compliance, entity structuring, mobile commerce speed, and OWASP security."
          theme="light"
          rightSlot={
            <Link to="/blog" className="pts-btn-secondary-light text-xs">
              <BookOpen className="h-4 w-4 text-[#3478F6]" />
              <span>Read All Dispatches</span>
              <ArrowRight className="h-4 w-4 text-[#0077B6]" />
            </Link>
          }
        />

        {/* Compact Category Filter Row */}
        <RevealBlock className="mb-5 flex flex-wrap items-center gap-2" >
          <div role="tablist" aria-label="Insights category filter" className="flex flex-wrap items-center gap-2">
          {categories.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(category)}
                className={`relative inline-flex min-h-[44px] min-w-[44px] items-center justify-center overflow-hidden rounded-lg border px-3 py-1 text-xs font-semibold transition-colors whitespace-nowrap sm:min-h-[38px] sm:min-w-0 ${
                  active
                    ? "border-[#07111F] text-[#35E6FF] shadow-sm"
                    : "border-[#D5DEE8] bg-white text-[#475569] hover:border-[#0077B6] hover:text-[#07111F]"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="insightsCategoryPill"
                    transition={{ type: "spring", stiffness: 420, damping: 32 }}
                    className="absolute inset-0 bg-[#040A13]"
                  />
                )}
                <span className="relative z-10">{category}</span>
              </button>
            );
          })}
          </div>
        </RevealBlock>

        <AnimatePresence mode="wait">
          <motion.div
            key={selectedCategory}
            initial={prefersReduced ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReduced ? undefined : { opacity: 0, y: -6 }}
            transition={{ duration: 0.25 }}
            className="grid grid-cols-1 gap-4 lg:grid-cols-12"
          >
            {/* Featured Flagship Dispatch */}
            {featuredPost && (
              <div className="lg:col-span-6">
                <SpotlightFrame
                  theme="light"
                  tilt
                  className="pts-surface-light group relative flex h-full flex-col overflow-hidden"
                >
                  <ArchitecturalCorners theme="light" />
                  <Link
                    to={`/blog/${featuredPost.slug}`}
                    className="block overflow-hidden border-b border-[#E2E8F0]"
                  >
                    <CinematicMask
                      direction="up"
                      className="aspect-[16/10] w-full bg-[#071525]"
                    >
                      <img
                        src={featuredPost.image}
                        alt={featuredPost.title}
                        loading="lazy"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        className="pts-img-crisp h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.03]"
                      />
                    </CinematicMask>
                  </Link>

                  <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
                    <div>
                      <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#0077B6]">
                        {featuredPost.category} · {featuredPost.readTime} ·{" "}
                        {featuredPost.date}
                      </p>

                      <Link to={`/blog/${featuredPost.slug}`}>
                        <h3 className="pts-subsection-title mt-1.5 text-[#07111F] transition-colors group-hover:text-[#0077B6]">
                          {featuredPost.title}
                        </h3>
                      </Link>

                      <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-[#475569] sm:text-sm">
                        {featuredPost.excerpt}
                      </p>
                    </div>

                    <div className="mt-3 flex flex-wrap items-center justify-between gap-3 border-t border-[#E2E8F0] pt-3">
                      <p className="text-xs font-medium text-[#475569]">
                        By{" "}
                        <span className="font-semibold text-[#07111F]">
                          {featuredPost.author}
                        </span>
                      </p>

                      <Link
                        to={`/blog/${featuredPost.slug}`}
                        className="inline-flex min-h-[44px] sm:min-h-0 items-center gap-1.5 text-xs font-bold text-[#0077B6] transition-colors hover:text-[#07111F]"
                      >
                        <span>Read Full Article</span>
                        <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </Link>
                    </div>
                  </div>
                </SpotlightFrame>
              </div>
            )}

            {/* Secondary Editorial Reading Grid */}
            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:col-span-6">
              {(secondaryPosts.length > 0
                ? secondaryPosts
                : blogPosts.slice(1, 5)
              ).map((post, idx) => (
                <motion.div
                  key={post.id}
                  initial={prefersReduced ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.24, delay: idx * 0.055 }}
                >
                  <SpotlightFrame
                    theme="light"
                    tilt
                    className="pts-surface-light group relative flex h-full flex-col overflow-hidden"
                  >
                    <Link
                      to={`/blog/${post.slug}`}
                      className="block aspect-[16/10] w-full overflow-hidden border-b border-[#E2E8F0] bg-[#071525]"
                    >
                      <img
                        src={post.image}
                        alt={post.title}
                        loading="lazy"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        className="pts-img-crisp h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    </Link>

                    <div className="flex flex-1 flex-col justify-between p-4">
                      <div>
                        <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-[#0077B6]">
                          {post.category} · {post.readTime}
                        </p>

                        <Link to={`/blog/${post.slug}`}>
                          <h3 className="mt-1 line-clamp-2 font-display text-[17px] font-bold leading-snug text-[#07111F] transition-colors group-hover:text-[#3478F6]">
                            {post.title}
                          </h3>
                        </Link>
                      </div>

                      <div className="mt-2 flex items-center justify-between border-t border-[#E2E8F0] pt-2 text-xs text-[#475569]">
                        <span className="truncate font-medium text-[#07111F]">
                          {post.author}
                        </span>
                        <Link
                          to={`/blog/${post.slug}`}
                          className="inline-flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-end gap-1 font-bold text-[#0077B6] hover:text-[#07111F] sm:min-h-0 sm:min-w-0 sm:justify-start"
                        >
                          <span>Read</span>
                          <ArrowRight className="h-3.5 w-3.5" />
                        </Link>
                      </div>
                    </div>
                  </SpotlightFrame>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}

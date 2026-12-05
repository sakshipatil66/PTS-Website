import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Layout from "@/components/Layout";
import SeoHead from "@/components/common/SeoHead";
import SubpageHero from "@/components/common/SubpageHero";
import {
  AmbientCyanField,
  CinematicMask,
  MagneticButton,
  RevealBlock,
  SectionHeader,
  SectionIndexRail,
  SpotlightFrame,
  StaggerGrid,
  StaggerItem,
} from "@/components/common/MotionPrimitives";
import { Link } from "react-router-dom";
import { blogPosts } from "@/data/blogData";
import { MEDIA_PHOTOS } from "@/data/mediaAssets";
import { ArrowRight, ArrowUpRight, CalendarDays, Search, X } from "lucide-react";
import { handleTablistKeyDown } from "@/lib/validation";

const Blog = () => {
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
  }, []);

  const categories = [
    "All",
    ...Array.from(new Set(blogPosts.map((post) => post.category))),
  ];

  const trimmedQuery = searchQuery.trim().toLowerCase();

  const visiblePosts = useMemo(() => {
    return blogPosts.filter((post) => {
      const matchesCategory =
        activeCategory === "All" || post.category === activeCategory;
      if (!matchesCategory) return false;
      if (!trimmedQuery) return true;
      return (
        post.title.toLowerCase().includes(trimmedQuery) ||
        post.excerpt.toLowerCase().includes(trimmedQuery) ||
        post.category.toLowerCase().includes(trimmedQuery) ||
        post.author.toLowerCase().includes(trimmedQuery) ||
        post.tags.some((t) => t.toLowerCase().includes(trimmedQuery))
      );
    });
  }, [activeCategory, trimmedQuery]);

  const showFeaturedSpotlight =
    activeCategory === "All" && !trimmedQuery && visiblePosts.length > 1;
  const featuredPost = showFeaturedSpotlight ? visiblePosts[0] : null;
  const gridPosts = featuredPost ? visiblePosts.slice(1) : visiblePosts;

  return (
    <Layout>
      <SeoHead
        title="Insights & Perspectives | Pawar Technology Services"
        description="Insights on enterprise engineering, corporate branding, business registration, and measurable digital growth from Pawar Technology Services."
        path="/blog"
      />

      <div className="min-h-screen overflow-x-clip bg-[#FAFBFD] text-[#07111F]">
        <SubpageHero
          eyebrow="Insights & Perspectives"
          title="Engineering, Brand &"
          accentTitle="Growth Journal."
          description="Original commentary, technical playbooks, and digital transformation perspectives from the teams building Pawar Technology Services."
          image={MEDIA_PHOTOS.office.whyPtsWorkspace}
          imageAlt="Pawar Technology Services Editorial Journal"
          variant="cinematic"
          breadcrumbs={[{ label: "Home", to: "/" }, { label: "Blog" }]}
        />

        <section className="pts-section bg-ivory-editorial relative">
          <div className="bg-ivory-grid pointer-events-none absolute inset-0 opacity-60" />
          <div className="pts-container relative z-10">
            <SectionIndexRail
              chapter="01"
              label={`Published Articles (${String(visiblePosts.length).padStart(2, "0")})`}
              theme="light"
              rightLabel="Editorial Commentary"
            />
            <SectionHeader
              eyebrow="Published Playbooks"
              title="Stories That"
              editorialAccent="Empower."
              description="Practical guides across software architecture, cloud modernization, brand positioning, and enterprise operations."
              theme="light"
            />

            {/* Interactive Search & Category Filter */}
            <div className="mb-10 flex flex-col gap-4 border-b border-[#D5DEE8] pb-6 lg:flex-row lg:items-center lg:justify-between">
              <div
                role="tablist"
                aria-label="Filter articles by topic"
                onKeyDown={handleTablistKeyDown}
                className="flex flex-wrap gap-2"
              >
                {categories.map((cat) => {
                  const active = activeCategory === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setActiveCategory(cat)}
                      className={`relative min-h-[44px] shrink-0 whitespace-nowrap rounded-xl border px-4 py-2 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0077B6] ${
                        active
                          ? "border-[#071525] text-[#35E6FF]"
                          : "border-[#D5DEE8] bg-white text-[#475569] hover:border-[#0077B6] hover:text-[#07111F]"
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="blogPageCategoryPill"
                          transition={{ type: "spring", stiffness: 360, damping: 30 }}
                          className="absolute inset-0 rounded-[11px] bg-[#071525]"
                        />
                      )}
                      <span className="relative z-10">{cat}</span>
                    </button>
                  );
                })}
              </div>

              <div className="relative w-full lg:max-w-xs">
                <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#0077B6]" />
                <input
                  type="search"
                  aria-label="Search insights articles"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search articles, topics, authors..."
                  className="pts-input-light pl-10 pr-9"
                />
                {searchQuery && (
                  <button
                    type="button"
                    aria-label="Clear search"
                    onClick={() => setSearchQuery("")}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-md p-1 text-[#64748B] hover:text-[#07111F]"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>
            </div>

            {featuredPost && (
              <RevealBlock className="mb-10">
                <SpotlightFrame
                  theme="light"
                  className="overflow-hidden rounded-2xl border border-[#D5DEE8] bg-white shadow-[0_18px_48px_rgba(7,21,37,0.06)]"
                >
                  <div className="pts-hairline-cyan pointer-events-none absolute inset-x-0 top-0 z-20 h-[2px]" />
                  <article className="grid grid-cols-1 lg:grid-cols-12">
                    <CinematicMask className="relative flex items-center justify-center overflow-hidden border-b border-[#E6ECF3] bg-[#071525] p-4 sm:p-5 lg:col-span-5 lg:border-b-0 lg:border-r">
                      <Link
                        to={`/blog/${featuredPost.slug}`}
                        className="block aspect-[16/10] w-full overflow-hidden rounded-xl border border-[#1E3A5F]"
                      >
                        <img
                          src={featuredPost.image}
                          alt={featuredPost.title}
                          decoding="async"
                          referrerPolicy="no-referrer"
                          className="pts-img-crisp h-full w-full object-cover object-center transition-transform duration-700 hover:scale-[1.03]"
                        />
                      </Link>
                    </CinematicMask>
                    <div className="flex flex-col justify-between p-7 sm:p-9 lg:col-span-7">
                      <div>
                        <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#0077B6]">
                          Featured Insight · {featuredPost.category}
                          <span className="mx-2 text-[#D5DEE8]">·</span>
                          <span className="font-sans normal-case tracking-normal text-[#475569]">
                            {featuredPost.readTime}
                          </span>
                        </p>
                        <h3 className="pts-subsection-title mt-3 text-[#07111F]">
                          <Link
                            to={`/blog/${featuredPost.slug}`}
                            className="transition-colors hover:text-[#0077B6]"
                          >
                            {featuredPost.title}
                          </Link>
                        </h3>
                        <p className="mt-3 text-sm leading-7 text-[#475569] sm:text-base">
                          {featuredPost.excerpt}
                        </p>
                        <p className="mt-4 font-mono text-xs text-[#64748B]">
                          {featuredPost.tags.slice(0, 4).join(" / ")}
                        </p>
                      </div>

                      <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#E6ECF3] pt-5">
                        <div>
                          <p className="text-xs font-semibold text-[#07111F]">
                            {featuredPost.author}
                          </p>
                          <p className="mt-0.5 inline-flex items-center gap-1.5 text-xs text-[#475569]">
                            <CalendarDays className="h-3.5 w-3.5 text-[#0077B6]" />
                            {featuredPost.date}
                          </p>
                        </div>
                        <Link
                          to={`/blog/${featuredPost.slug}`}
                          className="pts-btn-primary text-xs"
                        >
                          <span>Read Featured Article</span>
                          <ArrowRight className="h-3.5 w-3.5" />
                        </Link>
                      </div>
                    </div>
                  </article>
                </SpotlightFrame>
              </RevealBlock>
            )}

            <AnimatePresence mode="wait">
              <motion.div
                key={`${activeCategory}-${trimmedQuery}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.24 }}
              >
                {gridPosts.length === 0 ? (
                  <div className="rounded-2xl border border-[#D5DEE8] bg-white p-10 text-center">
                    <p className="font-display text-lg font-bold text-[#07111F]">
                      No articles match &ldquo;{searchQuery.trim() || activeCategory}&rdquo;
                    </p>
                    <p className="mt-2 text-sm text-[#475569]">
                      Try another keyword or clear your active filters to view all published insights.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setActiveCategory("All");
                        setSearchQuery("");
                      }}
                      className="pts-btn-secondary-light mt-5 text-xs"
                    >
                      Reset Filters
                    </button>
                  </div>
                ) : (
                <StaggerGrid className="grid gap-6 md:grid-cols-2 lg:grid-cols-6">
                  {gridPosts.map((post, index) => (
                    <StaggerItem
                      key={post.id}
                      className={`h-full ${
                        gridPosts.length > 2 && index >= gridPosts.length - 2 && gridPosts.length % 3 === 2
                          ? "lg:col-span-3"
                          : "lg:col-span-2"
                      }`}
                    >
                      <SpotlightFrame
                        theme="light"
                        className="group flex h-full flex-col rounded-2xl border border-[#D5DEE8] bg-white shadow-[0_8px_24px_rgba(7,21,37,0.04)] transition-all duration-300 hover:-translate-y-1 hover:border-[#0077B6]/70 hover:shadow-[0_18px_40px_rgba(7,21,37,0.08)]"
                      >
                        <div className="pts-hairline-cyan pointer-events-none absolute inset-x-0 top-0 z-20 h-[2px]" />
                        <CinematicMask className="relative block aspect-[16/10] w-full overflow-hidden border-b border-[#E6ECF3] bg-[#071525]">
                          <Link to={`/blog/${post.slug}`} className="block h-full w-full">
                            <img
                              src={post.image}
                              alt={post.title}
                              loading="lazy"
                              decoding="async"
                              referrerPolicy="no-referrer"
                              className="pts-img-crisp h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.03]"
                            />
                          </Link>
                        </CinematicMask>

                        <div className="flex flex-1 flex-col p-6">
                          <p className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#0077B6]">
                            {post.category}
                            <span className="mx-2 text-[#D5DEE8]">·</span>
                            <span className="font-sans normal-case tracking-normal text-[#475569]">
                              {post.readTime}
                            </span>
                          </p>

                          <h3 className="pts-card-title mt-3 line-clamp-2 text-[#07111F] transition-colors group-hover:text-[#0077B6]">
                            <Link to={`/blog/${post.slug}`}>{post.title}</Link>
                          </h3>

                          <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-[#475569]">
                            {post.excerpt}
                          </p>

                          <p className="mt-4 font-mono text-xs text-[#64748B]">
                            {post.tags.slice(0, 3).join(" / ")}
                          </p>

                          <div className="mt-auto flex items-center justify-between gap-3 border-t border-[#E6ECF3] pt-4">
                            <div className="min-w-0">
                              <p className="truncate text-xs font-semibold text-[#07111F]">
                                {post.author}
                              </p>
                              <p className="mt-0.5 inline-flex items-center gap-1.5 text-xs text-[#475569]">
                                <CalendarDays className="h-3.5 w-3.5 text-[#0077B6]" />
                                {post.date}
                              </p>
                            </div>

                            <Link
                              to={`/blog/${post.slug}`}
                              className="pts-btn-secondary-light !min-h-[44px] !px-4 !text-xs shrink-0"
                            >
                              <span>Read Article</span>
                              <ArrowUpRight className="h-3.5 w-3.5" />
                            </Link>
                          </div>
                        </div>
                      </SpotlightFrame>
                    </StaggerItem>
                  ))}
                </StaggerGrid>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </section>

        {/* Chapter 02: Editorial Strategy CTA — Midnight Atelier */}
        <section className="pts-section bg-midnight-atelier relative overflow-x-clip border-t border-[#14283D] text-[#F7F9FC]">
          <AmbientCyanField />
          <div className="pts-container relative z-10 text-center">
            <RevealBlock>
              <SectionIndexRail
                chapter="02"
                label="Advisory Briefings"
                theme="dark"
                rightLabel="From Strategy to Production"
              />
              <p className="pts-eyebrow mt-4 text-[#00D9FF]">
                Explore Delivered Execution
              </p>
              <h2 className="pts-section-title mx-auto mt-3 max-w-3xl text-[#F7F9FC]">
                See How These Playbooks{" "}
                <span className="font-editorial italic font-normal text-[#35E6FF]">
                  Work in Production.
                </span>
              </h2>
              <p className="pts-lead mx-auto mt-4 max-w-2xl text-[#C7D2DE]">
                Review our documented client dossiers or schedule a consultation
                with the engineering and digital growth team in Pune.
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-4">
                <MagneticButton>
                  <Link to="/case-studies" className="pts-btn-cyan">
                    <span>Read Case Studies</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </MagneticButton>
                <Link to="/contact" className="pts-btn-secondary-dark">
                  Schedule Strategy Session
                </Link>
              </div>
            </RevealBlock>
          </div>
        </section>
      </div>
    </Layout>
  );
};

export default Blog;

import { useEffect, useState } from "react";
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
import { ArrowRight, ArrowUpRight, CalendarDays } from "lucide-react";

const Blog = () => {
  const [activeCategory, setActiveCategory] = useState("All");

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
  }, []);

  const categories = [
    "All",
    ...Array.from(new Set(blogPosts.map((post) => post.category))),
  ];

  const visiblePosts =
    activeCategory === "All"
      ? blogPosts
      : blogPosts.filter((post) => post.category === activeCategory);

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
          image="/image/blog/blog.jpg"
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

            {/* Interactive Category Filter */}
            <div className="mb-10 flex flex-wrap gap-2 border-b border-[#D5DEE8] pb-6">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={`min-h-[44px] shrink-0 whitespace-nowrap rounded-xl border px-4 py-2 text-xs font-semibold transition-colors ${
                    activeCategory === cat
                      ? "border-[#071525] bg-[#071525] text-[#35E6FF]"
                      : "border-[#D5DEE8] bg-white text-[#475569] hover:border-[#0077B6] hover:text-[#07111F]"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeCategory}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.24 }}
              >
                <StaggerGrid className="grid gap-6 md:grid-cols-2 lg:grid-cols-6">
                  {visiblePosts.map((post, index) => (
                    <StaggerItem
                      key={post.id}
                      className={`h-full ${
                        visiblePosts.length > 2 && index >= visiblePosts.length - 2
                          ? "lg:col-span-3"
                          : "lg:col-span-2"
                      }`}
                    >
                      <SpotlightFrame
                        theme="light"
                        className="group flex h-full flex-col rounded-2xl border border-[#D5DEE8] bg-white shadow-[0_8px_24px_rgba(7,21,37,0.04)] transition-all duration-300 hover:-translate-y-1 hover:border-[#0077B6]/70 hover:shadow-[0_18px_40px_rgba(7,21,37,0.08)]"
                      >
                        <div className="pts-hairline-cyan pointer-events-none absolute inset-x-0 top-0 z-20 h-[2px]" />
                        <CinematicMask className="relative block h-56 overflow-hidden border-b border-[#E6ECF3] bg-[#071525]">
                          <Link to={`/blog/${post.slug}`} className="block h-full w-full">
                            <img
                              src={post.image}
                              alt={post.title}
                              loading="lazy"
                              decoding="async"
                              referrerPolicy="no-referrer"
                              className="pts-img-crisp h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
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

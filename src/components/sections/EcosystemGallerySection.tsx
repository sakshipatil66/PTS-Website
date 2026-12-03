import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Expand,
  Film,
  Image as ImageIcon,
  Play,
  X,
} from "lucide-react";
import {
  MEDIA_PHOTOS,
  PRODUCT_WALKTHROUGH_VIDEOS,
} from "@/data/mediaAssets";
import {
  AmbientCyanField,
  ArchitecturalCorners,
  SectionHeader,
  SectionIndexRail,
} from "@/components/common/MotionPrimitives";

type GalleryCategory =
  | "All"
  | "PTS Team & Studio"
  | "Product Walkthroughs"
  | "Client Work"
  | "Branding & Collateral";

interface GalleryItem {
  id: string;
  category: Exclude<GalleryCategory, "All">;
  type: "image" | "video";
  src: string;
  poster?: string;
  title: string;
  caption: string;
  authenticityNote: string;
  featured?: boolean;
  objectPosition?: "top" | "center" | "portrait";
}

const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "pts-team-group",
    category: "PTS Team & Studio",
    type: "image",
    src: MEDIA_PHOTOS.about.ptsTeamGroup,
    title: "Pawar Technology Services · Pune Studio Team",
    caption:
      "Founders, software engineers, designers, and growth specialists together in Pune.",
    authenticityNote: "Original PTS Team Photo",
    featured: true,
    objectPosition: "portrait",
  },
  {
    id: "pts-crm-video",
    category: "Product Walkthroughs",
    type: "video",
    src: PRODUCT_WALKTHROUGH_VIDEOS.crm.src,
    poster: PRODUCT_WALKTHROUGH_VIDEOS.crm.poster,
    title: "PTS CRM Platform · Live Screen Walkthrough",
    caption:
      "Lead tracking, follow-up SLA workflows, and unified client activity timelines.",
    authenticityNote: "Actual PTS Software Recording",
  },
  {
    id: "pts-desk-1",
    category: "PTS Team & Studio",
    type: "image",
    src: MEDIA_PHOTOS.about.ptsCultureOne,
    title: "Full-Stack Product Engineering",
    caption:
      "Hands-on software implementation and application review in our Pune workspace.",
    authenticityNote: "Original PTS Team Photo",
    objectPosition: "portrait",
  },
  {
    id: "pts-erp-video",
    category: "Product Walkthroughs",
    type: "video",
    src: PRODUCT_WALKTHROUGH_VIDEOS.erp.src,
    poster: PRODUCT_WALKTHROUGH_VIDEOS.erp.poster,
    title: "PTS ERP Suite · Live Screen Walkthrough",
    caption:
      "Inventory movement, procurement orders, and department ledger operations.",
    authenticityNote: "Actual PTS Software Recording",
  },
  {
    id: "pts-brand-banner",
    category: "Branding & Collateral",
    type: "image",
    src: MEDIA_PHOTOS.about.ptsCultureThree,
    title: "PTS Corporate Brand Identity System",
    caption:
      "Official Pawar Technology Services visual system and architectural brand mark.",
    authenticityNote: "Original PTS Brand Asset",
  },
  {
    id: "pts-desk-2",
    category: "PTS Team & Studio",
    type: "image",
    src: MEDIA_PHOTOS.about.ptsCultureTwo,
    title: "Frontend & Delivery Sprint Desk",
    caption: "Cross-functional web and client software deployment workflows.",
    authenticityNote: "Original PTS Team Photo",
    objectPosition: "portrait",
  },
  {
    id: "pts-billing-video",
    category: "Product Walkthroughs",
    type: "video",
    src: PRODUCT_WALKTHROUGH_VIDEOS.bs.src,
    poster: PRODUCT_WALKTHROUGH_VIDEOS.bs.poster,
    title: "PTS Billing & Invoicing (BIS) · Live Screen Walkthrough",
    caption:
      "Automated GST calculations, digital receipts, and payment reconciliation.",
    authenticityNote: "Actual PTS Software Recording",
  },
  {
    id: "project-jewelskart",
    category: "Client Work",
    type: "image",
    src: MEDIA_PHOTOS.portfolio.jewelskart,
    title: "Jewelskart India · E-Commerce Flagship",
    caption:
      "High-trust jewellery digital catalog and mobile storefront delivered by PTS.",
    authenticityNote: "Approved Client Project",
    objectPosition: "top",
  },
  {
    id: "project-zarinova",
    category: "Client Work",
    type: "image",
    src: MEDIA_PHOTOS.portfolio.zarinova,
    title: "Zarinova · Event & Entertainment Platform",
    caption:
      "Dynamic brand platform with direct booking journeys and ongoing support.",
    authenticityNote: "Approved Client Project",
    objectPosition: "top",
  },
  {
    id: "branding-profile",
    category: "Branding & Collateral",
    type: "image",
    src: MEDIA_PHOTOS.portfolio.brandingProfile,
    title: "Corporate Profile & Executive Collateral",
    caption:
      "Print-ready and digital corporate pitch profiles crafted by the PTS design desk.",
    authenticityNote: "PTS Design Showcase",
  },
  {
    id: "project-vistabella",
    category: "Client Work",
    type: "image",
    src: MEDIA_PHOTOS.portfolio.vistabellaRealty,
    title: "Vistabella Realty · Real Estate Digital Showcase",
    caption:
      "Structured property discovery and buyer lead generation architecture.",
    authenticityNote: "Approved Client Project",
    objectPosition: "top",
  },
  {
    id: "branding-logo",
    category: "Branding & Collateral",
    type: "image",
    src: MEDIA_PHOTOS.portfolio.brandingLogo,
    title: "Bespoke Logo Marks & Identity Guides",
    caption:
      "End-to-end visual identity systems for startups and established brands.",
    authenticityNote: "PTS Design Showcase",
  },
];

const CATEGORIES: GalleryCategory[] = [
  "All",
  "PTS Team & Studio",
  "Product Walkthroughs",
  "Client Work",
  "Branding & Collateral",
];

interface EcosystemGallerySectionProps {
  theme?: "dark" | "light";
  id?: string;
  chapter?: string;
}

export default function EcosystemGallerySection({
  theme = "light",
  id = "pts-ecosystem-gallery",
  chapter = "15",
}: EcosystemGallerySectionProps) {
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>("All");
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const filteredItems =
    activeCategory === "All"
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === activeCategory);

  const activeItem =
    selectedIndex !== null ? filteredItems[selectedIndex] ?? null : null;

  useEffect(() => {
    if (selectedIndex === null) return;

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedIndex(null);
      } else if (e.key === "ArrowRight") {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredItems.length
        );
      } else if (e.key === "ArrowLeft") {
        setSelectedIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + filteredItems.length) % filteredItems.length
        );
      }
    };

    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [selectedIndex, filteredItems.length]);

  const isDark = theme === "dark";

  return (
    <section
      id={id}
      className={`pts-section relative scroll-mt-20 overflow-x-clip border-t ${
        isDark
          ? "bg-obsidian-cinema border-[#14283D] text-[#F7F9FC]"
          : "bg-ivory-editorial border-[#D5DEE8] text-[#07111F]"
      }`}
    >
      {isDark && <AmbientCyanField />}
      <div className="pts-container relative z-10">
        <SectionIndexRail
          chapter={chapter}
          label="Visual Archive"
          theme={isDark ? "dark" : "light"}
          rightLabel="Studio · Walkthroughs · Launches"
        />

        <SectionHeader
          eyebrow="Visual Storytelling Archive"
          title="Inside the"
          editorialAccent="PTS Ecosystem."
          description="Authentic glimpses of our Pune studio team, real CRM, ERP & Billing software walkthrough recordings, client flagships, and corporate branding work."
          theme={isDark ? "dark" : "light"}
          rightSlot={
            <div className="no-scrollbar flex max-w-full gap-2 overflow-x-auto pb-1 sm:flex-wrap sm:overflow-visible sm:pb-0">
              {CATEGORIES.map((category) => {
                const isSelected = category === activeCategory;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => {
                      setActiveCategory(category);
                      setSelectedIndex(null);
                    }}
                    className={`min-h-[44px] shrink-0 rounded-lg border px-3.5 py-1.5 text-xs font-semibold transition-all whitespace-nowrap ${
                      isSelected
                        ? isDark
                          ? "border-[#00D9FF] bg-[#00D9FF] text-[#071525]"
                          : "border-[#040A13] bg-[#040A13] text-[#35E6FF]"
                        : isDark
                        ? "border-[#1C3452] bg-[#040A13] text-[#C5D0DC] hover:border-[#00D9FF]/60 hover:text-white"
                        : "border-[#D5DEE8] bg-white text-[#475569] hover:border-[#0077B6] hover:text-[#07111F]"
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          }
        />

        {/* Responsive Curated Visual Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, idx) => {
              const spanClass =
                item.featured && activeCategory === "All"
                  ? "sm:col-span-2 lg:col-span-2"
                  : "";
              const aspectClass =
                item.featured && activeCategory === "All"
                  ? "aspect-[16/10] sm:aspect-[16/9]"
                  : "aspect-[16/11]";

              return (
                <motion.button
                  layout
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedIndex(idx)}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  viewport={{ once: true, amount: "some" }}
                  transition={{
                    duration: 0.4,
                    delay: Math.min(idx * 0.04, 0.24),
                  }}
                  className={`pts-gallery-frame group relative flex flex-col overflow-hidden rounded-2xl border text-left transition-all duration-300 hover:-translate-y-1 ${spanClass} ${
                    isDark
                      ? "border-[#1C3452] bg-[#081322] hover:border-[#00D9FF]/70 hover:shadow-[0_22px_54px_rgba(4,10,19,0.8)]"
                      : "border-[#D5DEE8] bg-white hover:border-[#0077B6] hover:shadow-[0_18px_44px_rgba(7,17,31,0.12)]"
                  }`}
                >
                  {item.featured && (
                    <ArchitecturalCorners theme={isDark ? "dark" : "light"} />
                  )}
                  <div
                    className={`relative w-full overflow-hidden bg-[#040A13] ${aspectClass}`}
                  >
                    {item.type === "video" ? (
                      <>
                        <img
                          src={item.poster ?? MEDIA_PHOTOS.products.suiteBanner}
                          alt={item.title}
                          loading="lazy"
                          decoding="async"
                          referrerPolicy="no-referrer"
                          className="pts-img-crisp h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 flex items-center justify-center bg-[#040A13]/40 transition-colors group-hover:bg-[#040A13]/20">
                          <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#00D9FF]/80 bg-[#040A13]/90 text-[#35E6FF] shadow-xl transition-transform duration-300 group-hover:scale-110 group-hover:bg-[#00D9FF] group-hover:text-[#071525]">
                            <Play className="ml-0.5 h-5 w-5" />
                          </span>
                        </div>
                      </>
                    ) : (
                      <img
                        src={item.src}
                        alt={item.title}
                        loading="lazy"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        className={`pts-img-crisp h-full w-full object-cover transition-transform duration-700 group-hover:scale-105 ${
                          item.objectPosition === "top"
                            ? "object-top"
                            : item.objectPosition === "portrait"
                            ? "object-[50%_20%]"
                            : "object-center"
                        }`}
                      />
                    )}

                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#040A13]/80 via-transparent to-transparent" />

                    {/* Media Type & Source Indicator */}
                    <div className="absolute left-3 right-3 top-3 flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-md border border-[#00D9FF]/40 bg-[#040A13]/90 px-2.5 py-1 font-mono text-xs font-semibold tracking-wide text-[#35E6FF]">
                        {item.type === "video" ? (
                          <Film className="h-3.5 w-3.5 text-[#00D9FF]" />
                        ) : (
                          <ImageIcon className="h-3.5 w-3.5 text-[#00D9FF]" />
                        )}
                        <span>{item.authenticityNote}</span>
                      </span>

                      <span className="flex h-7 w-7 items-center justify-center rounded-md border border-[#1E3A5F] bg-[#040A13]/90 text-[#35E6FF] opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                        <Expand className="h-3.5 w-3.5" />
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
                    <div>
                      <p
                        className={`font-mono text-xs font-semibold uppercase tracking-[0.12em] ${
                          isDark ? "text-[#00D9FF]" : "text-[#0077B6]"
                        }`}
                      >
                        {item.category}
                      </p>
                      <h3
                        className={`mt-1.5 font-display text-base font-bold leading-snug ${
                          isDark ? "text-[#F7F9FC]" : "text-[#07111F]"
                        }`}
                      >
                        {item.title}
                      </h3>
                      <p
                        className={`mt-1.5 text-sm leading-relaxed ${
                          isDark ? "text-[#C5D0DC]" : "text-[#475569]"
                        }`}
                      >
                        {item.caption}
                      </p>
                    </div>
                  </div>
                </motion.button>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Fullscreen Keyboard-Accessible Lightbox Modal */}
      <AnimatePresence>
        {activeItem && selectedIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedIndex(null)}
            className="fixed inset-0 z-[130] flex items-center justify-center bg-[#040A13]/95 p-3 backdrop-blur-md sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-label={activeItem.title}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="pts-glass-dark relative flex max-h-[90svh] w-full max-w-5xl flex-col overflow-y-auto text-[#F7F9FC]"
            >
              <div className="pts-hairline-cyan pointer-events-none absolute inset-x-0 top-0 h-[1.5px]" />

              {/* Top Modal Header */}
              <div className="flex items-center justify-between gap-4 border-b border-[#1E3A5F] px-5 py-3.5">
                <div className="min-w-0">
                  <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#00D9FF]">
                    {activeItem.category} · {activeItem.authenticityNote}
                  </p>
                  <h3 className="truncate font-display text-base font-bold sm:text-lg">
                    {activeItem.title}
                  </h3>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      setSelectedIndex(
                        (selectedIndex - 1 + filteredItems.length) %
                          filteredItems.length
                      )
                    }
                    aria-label="Previous media item"
                    className="flex h-11 w-11 items-center justify-center rounded-lg border border-[#1E3A5F] bg-[#040A13] text-[#C5D0DC] transition hover:border-[#00D9FF] hover:text-[#35E6FF]"
                  >
                    <ArrowLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setSelectedIndex((selectedIndex + 1) % filteredItems.length)
                    }
                    aria-label="Next media item"
                    className="flex h-11 w-11 items-center justify-center rounded-lg border border-[#1E3A5F] bg-[#040A13] text-[#C5D0DC] transition hover:border-[#00D9FF] hover:text-[#35E6FF]"
                  >
                    <ArrowRight className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedIndex(null)}
                    aria-label="Close lightbox"
                    className="flex h-11 w-11 items-center justify-center rounded-lg border border-[#1E3A5F] bg-[#040A13] text-[#C5D0DC] transition hover:border-[#00D9FF] hover:text-[#35E6FF]"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* Main Viewport */}
              <div className="relative flex max-h-[70vh] min-h-[300px] items-center justify-center bg-[#040A13] p-2 sm:p-4">
                {activeItem.type === "video" ? (
                  <video
                    key={activeItem.src}
                    src={activeItem.src}
                    poster={activeItem.poster}
                    controls
                    autoPlay
                    muted
                    loop
                    playsInline
                    className="max-h-[66vh] w-full rounded-lg object-contain"
                  />
                ) : (
                  <img
                    src={activeItem.src}
                    alt={activeItem.title}
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className="pts-img-crisp max-h-[66vh] w-auto max-w-full rounded-lg object-contain"
                  />
                )}
              </div>

              {/* Caption Footer */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#1E3A5F] px-5 py-3 text-xs text-[#C5D0DC]">
                <p>{activeItem.caption}</p>
                <div className="flex items-center gap-3 font-mono text-xs tabular-nums">
                  <span className="hidden text-[#C5D0DC] sm:inline">
                    ← / → Navigate · Esc Close
                  </span>
                  <span className="text-[#35E6FF]">
                    {selectedIndex + 1} / {filteredItems.length}
                  </span>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

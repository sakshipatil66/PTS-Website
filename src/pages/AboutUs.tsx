import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import Layout from "@/components/Layout";
import SeoHead from "@/components/common/SeoHead";
import AboutCharts from "@/components/AboutCharts";
import EcosystemGallerySection from "@/components/sections/EcosystemGallerySection";
import {
  AmbientCyanField,
  AnimatedCounterValue,
  ImageReveal,
  MagneticButton,
  RevealBlock,
  SectionHeader,
  SectionIndexRail,
  SpotlightFrame,
  StaggerGrid,
  StaggerItem,
  TextReveal,
} from "@/components/common/MotionPrimitives";
import BookingModal from "@/components/BookingModal";
import {
  HERO_VIDEO,
  MEDIA_PHOTOS,
  VERIFIED_PTS_TEAM,
  VerifiedTeamMember,
} from "@/data/mediaAssets";
import {
  ArrowRight,
  BriefcaseBusiness,
  CheckCircle2,
  Code2,
  Eye,
  Globe2,
  Headphones,
  Heart,
  Lightbulb,
  Linkedin,
  MapPin,
  Navigation,
  Rocket,
  Settings,
  Target,
  TrendingUp,
  Users,
  Zap,
} from "lucide-react";
import {
  PTS_GOOGLE_MAPS_DIRECTIONS_URL,
  PTS_GOOGLE_MAPS_URL,
  PTS_OFFICE_FULL_ADDRESS,
} from "@/lib/location";
import { handleTablistKeyDown } from "@/lib/validation";

const stats = [
  { icon: Rocket, value: "50+", label: "Projects Delivered" },
  { icon: BriefcaseBusiness, value: "30+", label: "Client Brands" },
  { icon: Code2, value: "2024", label: "Founded in Pune" },
  { icon: Globe2, value: "7", label: "Core Practice Areas" },
];

const values = [
  {
    icon: Heart,
    title: "Client-First Execution",
    description:
      "Every technical roadmap, timeline milestone, and sprint aligns around measurable customer outcomes.",
  },
  {
    icon: TrendingUp,
    title: "Scalable Foundations",
    description:
      "Modular codebases and clean cloud architecture that scale seamlessly as your team expands.",
  },
  {
    icon: Users,
    title: "Coordinated Cross-Functional Team",
    description:
      "Engineers, UI designers, growth strategists, and registration advisors collaborate under one roof.",
  },
  {
    icon: Headphones,
    title: "Long-Term Partnership",
    description:
      "Dedicated post-launch support, ongoing security updates, and transparent account communication.",
  },
  {
    icon: Zap,
    title: "Practical Speed & ROI",
    description:
      "Focused iterations designed to deliver rapid production value without unnecessary agency bloat.",
  },
  {
    icon: Lightbulb,
    title: "Applied Innovation",
    description:
      "Practical automation, CRM/ERP workflows, and responsive digital experiences built for real users.",
  },
];

const whatWeDo = [
  {
    icon: Rocket,
    title: "End-to-End Startup Launchpad",
    items: [
      "Business Strategy & Incorporation Setup",
      "Brand Identity, UI/UX & MVP Prototyping",
      "Website & Mobile Application Delivery",
      "Go-to-Market Campaigns & Lead Pipelines",
      "Ongoing Technical Advisory",
    ],
  },
  {
    icon: Settings,
    title: "Enterprise Systems & Digital Growth",
    items: [
      "Custom CRM, ERP & GST Billing Software",
      "Automated Lead Capture & Follow-Up Tools",
      "SEO, Social Media & Performance Ads",
      "Technical Hiring & Recruitment Support",
      "Cloud Infrastructure & Cybersecurity Audits",
    ],
  },
];

const TEAM_FILTERS: Array<"All" | VerifiedTeamMember["department"]> = [
  "All",
  "Directors",
  "Management",
  "Web & Software",
  "Digital Marketing",
];

interface NarrativeChapter {
  id: string;
  code: string;
  phase: string;
  badge: string;
  title: string;
  subtitle: string;
  body: string;
  quote?: string;
  image: string;
  imageAlt: string;
  imageCaption: string;
  objectPosition: "center" | "top" | "portrait";
  isPortraitCard?: boolean;
  cta?: { label: string; to: string };
}

const NARRATIVE_CHAPTERS: NarrativeChapter[] = [
  {
    id: "narrative-beginning",
    code: "01",
    phase: "Our Beginning",
    badge: "Founded 2024 · Camp, Pune",
    title: "Built to Launch Businesses, Not Just Code",
    subtitle: "Origins at Boulevard Towers, Camp",
    body: "Founded in Pune in 2024 at Boulevard Towers, Sadhu Vaswani Chowk, Pawar Technology Services (PTS) started with a direct conviction: technology creates durable value only when guided by sound business architecture. Anchored on our core ethos — \"We don't just build software. We build business.\"",
    image: MEDIA_PHOTOS.about.ptsTeamGroup,
    imageAlt: "Pawar Technology Services conference and advisory workspace in Pune",
    imageCaption: "Boulevard Towers · Camp, Pune",
    objectPosition: "center",
  },
  {
    id: "narrative-challenge",
    code: "02",
    phase: "The Challenge",
    badge: "Industry Bottleneck",
    title: "Solving Fragmented Agencies & Tool Silos",
    subtitle: "Why disconnected vendors slow growth",
    body: "Founders and growing enterprises often stall when forced to juggle separate vendors for incorporation, branding, websites, CRM/ERP workflows, digital marketing, and hiring. Critical context breaks between disconnected agencies while valuable customer leads slip across manual spreadsheets.",
    image: HERO_VIDEO.collaborationPoster,
    imageAlt: "Collaborative planning and cross-functional strategy alignment",
    imageCaption: "Fragmented Vendors → One Accountable Partner",
    objectPosition: "center",
  },
  {
    id: "narrative-vision",
    code: "03",
    phase: "Our Vision",
    badge: "Founder's Direction",
    title: "Rahul Pawar — Founder & Managing Director",
    subtitle: "360° Business Transformation Under One Roof",
    body: "Guided by our long-term Vision — \"To become a trusted partner for 360° business transformation\" — and our Mission to deliver innovative digital-first solutions, Rahul Pawar oversees business architecture, strategic consulting, and multidisciplinary client delivery from Pune.",
    quote:
      "At PTS, we partner with ambitious teams to turn bold ideas into structured systems, reliable software, and sustained market momentum.",
    image: MEDIA_PHOTOS.about.rahulFounder,
    imageAlt:
      "Rahul Pawar — Founder and Managing Director at Pawar Technology Services",
    imageCaption: "Rahul Pawar · Founder & Managing Director",
    objectPosition: "portrait",
    isPortraitCard: true,
    cta: { label: "Meet Full Leadership", to: "/team" },
  },
  {
    id: "narrative-journey",
    code: "04",
    phase: "Our Journey",
    badge: "Platform Evolution",
    title: "From Bespoke Web Engineering to Enterprise Suites",
    subtitle: "Expanding across software & advisory",
    body: "What started as custom web and application delivery rapidly expanded into an integrated practice spanning company incorporation, brand systems, and proprietary software platforms — including PTS CRM, Enterprise ERP, GST-ready Billing & Invoice System (BIS), and LMS.",
    image: MEDIA_PHOTOS.about.ptsCultureOne,
    imageAlt:
      "Pawar Technology Services engineer implementing custom software workflows",
    imageCaption: "PTS Engineering Desk · CRM & Application Delivery",
    objectPosition: "portrait",
    isPortraitCard: true,
  },
  {
    id: "narrative-expertise",
    code: "05",
    phase: "Our Expertise",
    badge: "What Sets PTS Apart",
    title: "Engineering, Identity & Commercial Craft Unified",
    subtitle: "Cross-functional Pune delivery teams",
    body: "Our Pune specialists combine React, TypeScript, Next.js, Node.js, cloud infrastructure, and OWASP security testing with brand identity systems, performance acquisition, recruitment support, and business advisory inside coordinated sprints.",
    image: MEDIA_PHOTOS.about.ptsCultureTwo,
    imageAlt: "Pawar Technology Services team reviewing web and software QA",
    imageCaption: "Product QA, Security & Full-Stack Execution",
    objectPosition: "portrait",
    isPortraitCard: true,
    cta: { label: "Explore Services", to: "/services" },
  },
  {
    id: "narrative-impact",
    code: "06",
    phase: "Our Impact",
    badge: "Measured Delivery",
    title: "50+ Projects Delivered Across 30+ Client Brands",
    subtitle: "Production platforms driving real operations",
    body: "From fine jewellery e-commerce and real estate portals to hospitality flagships and event booking platforms, PTS has delivered dependable digital infrastructure for Jewelskart India, Zarinova, Shubh Interiors, Baba Reeba Club, Delight Properties, Vistabella Realty, Celeb, Al Buraak Fashion, and Kirtinail Studio.",
    image: MEDIA_PHOTOS.portfolio.jewelskart,
    imageAlt: "Jewelskart India live e-commerce flagship engineered by PTS",
    imageCaption: "Approved Client Work · E-Commerce & Digital Flagships",
    objectPosition: "top",
    cta: { label: "View Case Studies", to: "/case-studies" },
  },
  {
    id: "narrative-future",
    code: "07",
    phase: "Our Future",
    badge: "Next Horizon",
    title: "Connected Cloud Ecosystems & Enduring Partnerships",
    subtitle: "Engineering tomorrow's resilient operations",
    body: "Looking ahead from Boulevard Towers in Camp, Pune, PTS continues advancing modular CRM/ERP automation, resilient cloud DevOps, security-hardened API architectures, and ongoing technical stewardship so partners scale with clarity from day one.",
    image: MEDIA_PHOTOS.office.ctaTower,
    imageAlt: "Modern twilight corporate architecture representing PTS future direction",
    imageCaption: "Connected Systems · Built to Scale Long-Term",
    objectPosition: "center",
    cta: { label: "Explore Software Suite", to: "/products" },
  },
];

const AboutUs = () => {
  const [bookingOpen, setBookingOpen] = useState(false);
  const [teamFilter, setTeamFilter] =
    useState<"All" | VerifiedTeamMember["department"]>("All");
  const [activeNarrativeId, setActiveNarrativeId] = useState<string>(
    NARRATIVE_CHAPTERS[0].id
  );

  useEffect(() => {
    if (typeof window === "undefined") return;
    let rafId: number | null = null;
    const syncChapter = () => {
      rafId = null;
      const thresholdY = Math.min(window.innerHeight * 0.48, 380);
      let current = NARRATIVE_CHAPTERS[0].id;
      for (const ch of NARRATIVE_CHAPTERS) {
        const el = document.getElementById(ch.id);
        if (!el) continue;
        if (el.getBoundingClientRect().top <= thresholdY) {
          current = ch.id;
        }
      }
      setActiveNarrativeId((prev) => (prev === current ? prev : current));
    };
    const onScroll = () => {
      if (rafId !== null) return;
      rafId = requestAnimationFrame(syncChapter);
    };
    syncChapter();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const activeNarrativeIdx = Math.max(
    0,
    NARRATIVE_CHAPTERS.findIndex((c) => c.id === activeNarrativeId)
  );
  const narrativeProgressPct =
    ((activeNarrativeIdx + 1) / NARRATIVE_CHAPTERS.length) * 100;

  const visibleTeam =
    teamFilter === "All"
      ? VERIFIED_PTS_TEAM
      : VERIFIED_PTS_TEAM.filter((member) => member.department === teamFilter);

  return (
    <Layout>
      <SeoHead
        title="About Pawar Technology Services (PTS) | Pune, India"
        description="We don't just build software. We build business. Discover Pawar Technology Services (PTS) in Pune — our story, leadership team, mission, vision, and company culture."
        path="/about"
      />

      {/* 1. Cinematic Obsidian About Hero */}
      <section className="relative flex min-h-[430px] lg:min-h-[500px] items-center overflow-x-clip border-b border-[#14283D] bg-[#040A13] pb-12 pt-28 text-[#F7F9FC] sm:pb-14 sm:pt-32 lg:pb-16 lg:pt-36">
        <div
          className="pointer-events-none absolute inset-0 overflow-hidden"
          aria-hidden="true"
        >
          <div
            role="presentation"
            className="pts-ken-burns h-full w-full bg-cover bg-center"
            style={{ backgroundImage: `url("${MEDIA_PHOTOS.about.brightOffice}")` }}
          />

          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(95deg, rgba(4,10,19,0.94) 0%, rgba(4,10,19,0.72) 48%, rgba(7,17,31,0.34) 100%)",
            }}
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(to top, rgba(4,10,19,0.96) 0%, rgba(4,10,19,0.28) 45%, rgba(4,10,19,0.6) 100%)",
            }}
          />
        </div>

        <div className="pts-container relative z-10">
          <nav
            aria-label="Breadcrumb"
            className="mb-6 flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-[#94A3B8]"
          >
            <Link
              to="/"
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center transition hover:text-white sm:min-h-0 sm:min-w-0 sm:justify-start"
            >
              Home
            </Link>
            <span className="text-[#00D9FF]">/</span>
            <span className="text-[#35E6FF]">About PTS</span>
          </nav>

          <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: "easeOut" }}
              className="lg:col-span-8"
            >
              <div className="flex items-center gap-3">
                <span className="h-px w-8 bg-gradient-to-r from-[#00D9FF] to-[#35E6FF]" />
                <p className="pts-eyebrow text-[#00D9FF]">
                  Discover Pawar Technology Services · Est. 2024
                </p>
              </div>

              <TextReveal>
                <h1 className="pts-page-title mt-4 text-[#F7F9FC]">
                  We Don&apos;t Just Build Software.{" "}
                  <span className="mt-1 block font-editorial font-normal italic text-[#35E6FF]">
                    We Build Business.
                  </span>
                </h1>
              </TextReveal>

              <p className="pts-lead mt-5 text-[#E2E8F0]">
                At Pawar Technology Services, we transform ideas into scalable
                businesses through technology, strategy and complete business
                support.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <MagneticButton>
                  <button
                    type="button"
                    onClick={() => setBookingOpen(true)}
                    className="pts-btn-cyan"
                  >
                    <span>Schedule Consultation</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </MagneticButton>
                <a
                  href="#verified-leadership"
                  className="pts-btn-secondary-dark"
                >
                  Meet Our Team
                </a>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.15 }}
              className="lg:col-span-4"
            >
              <div className="pts-glass-dark p-5 backdrop-blur-md">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#00D9FF]" />
                  <div>
                    <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#00D9FF]">
                      Headquarters
                    </p>
                    <p className="mt-1 text-sm font-semibold text-white">
                      {PTS_OFFICE_FULL_ADDRESS}
                    </p>
                    <div className="mt-2 flex flex-wrap items-center gap-3 sm:mt-3">
                      <a
                        href={PTS_GOOGLE_MAPS_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[44px] sm:min-h-0 items-center gap-1.5 text-xs font-semibold text-[#35E6FF] transition-colors hover:text-white hover:underline"
                      >
                        <MapPin className="h-3.5 w-3.5" />
                        <span>View Map</span>
                      </a>
                      <a
                        href={PTS_GOOGLE_MAPS_DIRECTIONS_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[44px] sm:min-h-0 items-center gap-1.5 text-xs font-semibold text-[#35E6FF] transition-colors hover:text-white hover:underline"
                      >
                        <Navigation className="h-3.5 w-3.5" />
                        <span>Get Directions</span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. "Our Narrative" — 7-Chapter Corporate Storytelling Experience */}
      <section className="bg-ivory-editorial pts-section relative overflow-x-clip text-[#07111F]">
        <div className="bg-ivory-grid pointer-events-none absolute inset-0 opacity-50" />
        <div className="pts-container relative z-10">
          <SectionIndexRail
            chapter="01"
            label="Our Narrative"
            theme="light"
            rightLabel="7-Chapter Brand Story · Est. 2024"
          />

          <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <SectionHeader
                eyebrow="Our Story & Progression"
                title="From a Pune Engineering Studio to"
                editorialAccent="360° Business Transformation."
                description="Follow the seven chapters shaping Pawar Technology Services (PTS) — from how we started at Boulevard Towers to the enterprise platforms and partnerships we build today."
                theme="light"
              />
            </div>

            <StaggerGrid className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:col-span-5 lg:grid-cols-2">
              {stats.map((stat) => {
                const Icon = stat.icon;
                return (
                  <StaggerItem key={stat.label}>
                    <div
                      className="h-full rounded-xl border border-[#D5DEE8] bg-white p-4 shadow-sm transition-all hover:-translate-y-0.5 hover:border-[#0077B6]/50"
                    >
                      <Icon className="h-4 w-4 text-[#0077B6]" />
                      <div className="mt-2 font-display text-2xl font-extrabold text-[#07111F]">
                        <AnimatedCounterValue value={stat.value} />
                      </div>
                      <p className="mt-0.5 text-xs text-[#475569]">
                        {stat.label}
                      </p>
                    </div>
                  </StaggerItem>
                );
              })}
            </StaggerGrid>
          </div>

          {/* Interactive Narrative Chapter Switcher Pills + Story Progress */}
          <div className="mb-8 border-y border-[#D5DEE8] py-4 sm:mb-10">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="font-mono font-semibold uppercase tracking-[0.14em] text-[#0077B6]">
                Chapter {NARRATIVE_CHAPTERS[activeNarrativeIdx]?.code ?? "01"} / 07 ·{" "}
                {NARRATIVE_CHAPTERS[activeNarrativeIdx]?.phase}
              </span>
              <span className="font-mono text-[#475569] tabular-nums">
                {Math.round(narrativeProgressPct)}% Read
              </span>
            </div>
            <div className="mb-3.5 h-1 w-full overflow-hidden rounded-full bg-[#E2E8F0]">
              <motion.div
                initial={false}
                animate={{ width: `${narrativeProgressPct}%` }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="h-full rounded-full bg-gradient-to-r from-[#0077B6] via-[#00D9FF] to-[#3478F6]"
              />
            </div>
            <nav
              aria-label="Our Narrative chapters"
              className="no-scrollbar flex gap-2 overflow-x-auto pb-0.5"
            >
              {NARRATIVE_CHAPTERS.map((chap) => {
                const isActive = chap.id === activeNarrativeId;
                return (
                  <a
                    key={chap.id}
                    href={`#${chap.id}`}
                    onClick={() => setActiveNarrativeId(chap.id)}
                    aria-current={isActive ? "location" : undefined}
                    className={`inline-flex min-h-[44px] sm:min-h-[42px] shrink-0 items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-semibold shadow-sm transition-all ${
                      isActive
                        ? "border-[#071525] bg-[#071525] text-[#35E6FF]"
                        : "border-[#D5DEE8] bg-white text-[#07111F] hover:border-[#0077B6] hover:bg-[#071525] hover:text-[#35E6FF]"
                    }`}
                  >
                    <span
                      className={`font-mono text-[11px] font-bold tabular-nums ${
                        isActive ? "text-[#00D9FF]" : "text-[#0077B6]"
                      }`}
                    >
                      {chap.code}
                    </span>
                    <span>{chap.phase}</span>
                  </a>
                );
              })}
            </nav>
          </div>

          {/* Sequential Alternating Storytelling Timeline */}
          <div className="relative space-y-8 lg:space-y-10">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute bottom-10 left-1/2 top-10 hidden w-px -translate-x-1/2 bg-gradient-to-b from-[#0077B6]/40 via-[#00D9FF]/50 to-[#0077B6]/25 lg:block"
            />

            {NARRATIVE_CHAPTERS.map((chap, idx) => {
              const isReversed = idx % 2 === 1;
              return (
                <article
                  key={chap.id}
                  id={chap.id}
                  className="scroll-mt-28"
                >
                  <RevealBlock direction={isReversed ? "right" : "left"} delay={0.04}>
                    <SpotlightFrame
                      theme="light"
                      className="rounded-2xl border border-[#D5DEE8] bg-white p-5 shadow-[0_16px_44px_rgba(4,10,19,0.06)] transition-all hover:border-[#0077B6]/60 sm:p-7 lg:p-8"
                    >
                      <div className="pts-hairline-cyan pointer-events-none absolute inset-x-0 top-0 h-[1.5px] opacity-60" />

                      <div className="grid grid-cols-1 items-center gap-7 lg:grid-cols-12 lg:gap-10">
                        {/* Visual Frame */}
                        <div
                          className={`lg:col-span-5 ${
                            isReversed ? "lg:order-2" : "lg:order-1"
                          }`}
                        >
                          <div
                            className={`overflow-hidden rounded-xl border border-[#D5DEE8] bg-[#040A13] shadow-md ${
                              chap.isPortraitCard
                                ? "mx-auto max-w-[320px]"
                                : "w-full"
                            }`}
                          >
                            <ImageReveal
                              src={chap.image}
                              alt={chap.imageAlt}
                              fit={
                                chap.id === "narrative-impact"
                                  ? "contain"
                                  : "cover"
                              }
                              aspectClassName={
                                chap.isPortraitCard
                                  ? "aspect-[4/5]"
                                  : chap.id === "narrative-beginning"
                                  ? "aspect-[12/5]"
                                  : "aspect-[16/10]"
                              }
                              objectPosition={chap.objectPosition}
                              imgClassName={
                                chap.id === "narrative-impact"
                                  ? "p-2.5"
                                  : ""
                              }
                              overlayClassName={
                                chap.id === "narrative-impact" ||
                                chap.id === "narrative-beginning"
                                  ? "hidden"
                                  : "bg-gradient-to-t from-[#040A13]/35 via-transparent to-transparent"
                              }
                            />
                            <div className="border-t border-[#14283D] bg-[#071525] px-3.5 py-2.5">
                              <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#35E6FF]">
                                {chap.imageCaption}
                              </span>
                            </div>
                          </div>
                        </div>

                        {/* Story Copy */}
                        <div
                          className={`lg:col-span-7 ${
                            isReversed ? "lg:order-1" : "lg:order-2"
                          }`}
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <div className="flex items-center gap-2.5">
                              <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-[#071525] font-mono text-xs font-bold text-[#35E6FF] tabular-nums">
                                {chap.code}
                              </span>
                              <span className="pts-eyebrow text-[#0077B6]">
                                {chap.phase}
                              </span>
                            </div>
                            <span className="font-mono text-xs font-medium text-[#475569]">
                              {chap.badge}
                            </span>
                          </div>

                          <h3 className="pts-subsection-title mt-3.5 text-[#07111F]">
                            {chap.title}
                          </h3>
                          <p className="mt-1 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#3478F6]">
                            {chap.subtitle}
                          </p>

                          <p className="pts-body mt-3.5 text-[#475569]">
                            {chap.body}
                          </p>

                          {chap.quote && (
                            <blockquote className="mt-4 rounded-xl border border-[#0077B6]/30 bg-[#FAFBFD] px-5 py-4">
                              <p className="font-editorial text-base italic leading-relaxed text-[#07111F] sm:text-lg">
                                &ldquo;{chap.quote}&rdquo;
                              </p>
                            </blockquote>
                          )}

                          {chap.cta && (
                            <div className="mt-5">
                              <Link
                                to={chap.cta.to}
                                className="pts-link-underline inline-flex min-h-[44px] sm:min-h-0 items-center gap-2 text-xs font-bold uppercase tracking-[0.1em] text-[#0077B6] hover:text-[#3478F6]"
                              >
                                <span>{chap.cta.label}</span>
                                <ArrowRight className="h-3.5 w-3.5" />
                              </Link>
                            </div>
                          )}
                        </div>
                      </div>
                    </SpotlightFrame>
                  </RevealBlock>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Mission & Vision — Obsidian Cinema Dyad */}
      <section className="bg-obsidian-cinema pts-section relative overflow-x-clip border-y border-[#14283D] text-[#F7F9FC]">
        <div className="pointer-events-none absolute inset-0 bg-architectural-grid opacity-30" />
        <AmbientCyanField />

        <div className="pts-container relative z-10">
          <SectionIndexRail
            chapter="02"
            label="Strategic Direction"
            theme="dark"
            rightLabel="Mission & Vision"
          />

          <SectionHeader
            eyebrow="Purpose & Long-Term Direction"
            title="Guided by Clarity,"
            editorialAccent="Measured by Impact."
            theme="dark"
          />

          <div className="grid gap-6 md:grid-cols-2">
            {/* OUR MISSION */}
            <RevealBlock className="pts-glass-dark relative overflow-hidden p-6 sm:p-8">
              <div className="pts-hairline-cyan pointer-events-none absolute inset-x-0 top-0 h-[1.5px]" />

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="grid h-11 w-11 place-items-center rounded-xl border border-[#00D9FF]/40 bg-[#071525] text-[#00D9FF]">
                    <Target className="h-5 w-5" />
                  </div>
                  <span className="font-mono text-xs font-bold uppercase tracking-[0.22em] text-[#00D9FF]">
                    Our Mission
                  </span>
                </div>
                <span className="font-editorial text-2xl italic text-[#00D9FF]/40 tabular-nums">
                  01
                </span>
              </div>

              <h3 className="pts-subsection-title mt-5 text-[#F7F9FC]">
                To deliver innovative digital-first solutions that empower
                businesses and support long-term growth.
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#C7D2DE]">
                Grounded in clean engineering, practical business systems, and
                dependable post-launch support across every growth phase.
              </p>
            </RevealBlock>

            {/* OUR VISION */}
            <RevealBlock
              delay={0.08}
              className="relative overflow-hidden rounded-2xl border border-[#D5DEE8] bg-[#FAFBFD] p-6 text-[#07111F] shadow-[0_24px_65px_rgba(4,10,19,0.45)] sm:p-8"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="grid h-11 w-11 place-items-center rounded-xl bg-[#071525] text-[#35E6FF]">
                    <Eye className="h-5 w-5" />
                  </div>
                  <span className="font-mono text-xs font-bold uppercase tracking-[0.22em] text-[#0077B6]">
                    Our Vision
                  </span>
                </div>
                <span className="font-editorial text-2xl italic text-[#0077B6]/50 tabular-nums">
                  02
                </span>
              </div>

              <h3 className="pts-subsection-title mt-5 text-[#07111F]">
                To become a trusted partner for 360° business transformation.
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#475569]">
                Uniting business incorporation, identity design, custom
                software, automation, and market expansion into one coherent
                ecosystem.
              </p>
            </RevealBlock>
          </div>
        </div>
      </section>

      {/* 4. Verified Team & Leadership Showcase */}
      <section
        id="verified-leadership"
        className="bg-ivory-editorial pts-section overflow-x-clip scroll-mt-20 text-[#07111F]"
      >
        <div className="pts-container">
          <SectionIndexRail
            chapter="03"
            label="Leadership & Team"
            theme="light"
          />

          <div className="mb-10 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeader
              eyebrow="PTS Team"
              title="The People Driving"
              editorialAccent="Pawar Technology Services."
              description="Meet our Pune-based founders, project managers, software engineering leads, and digital growth specialists."
              theme="light"
            />

            <div
              role="tablist"
              aria-label="Filter PTS team by department"
              onKeyDown={handleTablistKeyDown}
              className="flex flex-wrap gap-2"
            >
              {TEAM_FILTERS.map((cat) => {
                const active = teamFilter === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setTeamFilter(cat)}
                    className={`relative min-h-[44px] rounded-lg border px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0077B6] ${
                      active
                        ? "border-[#00D9FF] text-[#35E6FF]"
                        : "border-[#D5DEE8] bg-white text-[#475569] hover:border-[#0077B6] hover:text-[#07111F]"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="aboutTeamFilterPill"
                        transition={{ type: "spring", stiffness: 360, damping: 30 }}
                        className="absolute inset-0 rounded-[7px] bg-[#071525]"
                      />
                    )}
                    <span className="relative z-10">{cat}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <RevealBlock className="mb-8">
            <div className="overflow-hidden rounded-2xl border border-[#D5DEE8] bg-[#040A13] shadow-[0_16px_44px_rgba(7,17,31,0.08)]">
              <div className="aspect-[12/5] w-full overflow-hidden bg-[#040A13]">
                <img
                  src={MEDIA_PHOTOS.about.ptsTeamGroup}
                  alt="Pawar Technology Services team gathered together in Pune"
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="pts-img-crisp h-full w-full object-cover object-center"
                />
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#14283D] bg-[#071525] px-5 py-3 text-xs text-[#C7D2DE]">
                <span className="font-mono font-semibold uppercase tracking-[0.14em] text-[#35E6FF]">
                  Pawar Technology Services · Complete Pune Studio Team
                </span>
                <span>Leadership, Software, Design &amp; Digital Growth</span>
              </div>
            </div>
          </RevealBlock>

          <motion.div
            layout
            className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
          >
            <AnimatePresence mode="popLayout">
            {visibleTeam.map((member, idx) => (
              <motion.article
                layout
                key={member.id}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{
                  duration: 0.35,
                  delay: Math.min(idx * 0.04, 0.2),
                }}
              >
                <SpotlightFrame
                  theme="light"
                  className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#D5DEE8] bg-white transition-all duration-300 hover:-translate-y-1 hover:border-[#0077B6] hover:shadow-[0_18px_48px_rgba(7,17,31,0.1)]"
                >
                  <div
                    className={`relative aspect-[4/4.2] overflow-hidden ${
                      member.isCutout
                        ? "border-b border-[#E2E8F0] bg-[#FAFBFD]"
                        : "bg-[#071525]"
                    }`}
                  >
                    <img
                      src={member.image}
                      alt={`${member.name} — ${member.designation} at Pawar Technology Services`}
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      className={`h-full w-full transition-transform duration-500 ease-out group-hover:scale-[1.04] ${
                        member.isCutout
                          ? "pts-img-crisp object-contain object-bottom px-2 pt-3"
                          : "pts-img-portrait object-cover"
                      }`}
                    />

                    {member.linkedin && (
                      <a
                        href={member.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${member.name} LinkedIn profile`}
                        className="absolute bottom-3 right-3 z-10 grid h-11 w-11 sm:h-10 sm:w-10 place-items-center rounded-lg border border-[#00D9FF]/50 bg-[#071525]/90 text-[#35E6FF] transition hover:border-[#00D9FF] hover:bg-[#00D9FF] hover:text-[#071525]"
                      >
                        <Linkedin className="h-4 w-4" />
                      </a>
                    )}
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#0077B6]">
                        {member.designation}
                      </p>
                      <h3 className="pts-card-title mt-1 text-[#07111F]">
                        {member.name}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                        {member.bio}
                      </p>
                    </div>
                  </div>
                </SpotlightFrame>
              </motion.article>
            ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* 5. Core Values & Capabilities — Charcoal Atelier (Alternates cleanly after Ivory) */}
      <section className="bg-charcoal-atelier pts-section relative overflow-x-clip border-t border-[#14283D] text-[#F7F9FC]">
        <AmbientCyanField />
        <div className="pts-container relative z-10">
          <SectionIndexRail
            chapter="04"
            label="Practice Pillars"
            theme="dark"
            rightLabel="Startup Launchpad & Enterprise Scale"
          />

          <SectionHeader
            eyebrow="How We Serve Clients"
            title="Built for Launch &"
            editorialAccent="Enterprise Scale."
            theme="dark"
          />

          <StaggerGrid className="grid gap-6 md:grid-cols-2">
            {whatWeDo.map((group) => {
              const Icon = group.icon;
              return (
                <StaggerItem key={group.title} className="h-full">
                <SpotlightFrame
                  theme="dark"
                  className="pts-surface-charcoal h-full p-6 sm:p-8"
                >
                  <div className="flex items-center gap-3.5">
                    <div className="grid h-11 w-11 place-items-center rounded-xl border border-[#00D9FF]/40 bg-[#040A13] text-[#35E6FF]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="pts-subsection-title text-[#F7F9FC]">
                      {group.title}
                    </h3>
                  </div>

                  <ul className="mt-6 space-y-3 border-t border-[#1C3452] pt-5">
                    {group.items.map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-3 text-sm font-medium text-[#C7D2DE]"
                      >
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-[#00D9FF]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </SpotlightFrame>
                </StaggerItem>
              );
            })}
          </StaggerGrid>

          <div className="mt-14">
            <h3 className="pts-subsection-title text-[#F7F9FC]">
              Six Principles Driving Every Project
            </h3>
            <StaggerGrid className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {values.map((val) => {
                const Icon = val.icon;
                return (
                  <StaggerItem key={val.title}>
                    <div className="pts-surface-charcoal h-full p-6 transition hover:-translate-y-1 hover:border-[#00D9FF]/60">
                      <div className="grid h-11 w-11 place-items-center rounded-xl border border-[#1E3A5F] bg-[#040A13] text-[#00D9FF]">
                        <Icon className="h-5 w-5" />
                      </div>
                      <h4 className="pts-card-title mt-4 text-[#F7F9FC]">
                        {val.title}
                      </h4>
                      <p className="mt-2 text-sm leading-relaxed text-[#C5D0DC]">
                        {val.description}
                      </p>
                    </div>
                  </StaggerItem>
                );
              })}
            </StaggerGrid>
          </div>
        </div>
      </section>

      {/* 6. Inside the PTS Ecosystem — Culture, Product Walkthroughs & Project Gallery */}
      <EcosystemGallerySection theme="light" chapter="05" id="about-ecosystem-gallery" />

      {/* 7. Performance Analytics — Obsidian Cinema */}
      <section className="bg-obsidian-cinema pts-section relative overflow-x-clip border-t border-[#14283D] text-[#F7F9FC]">
        <AmbientCyanField />
        <div className="pts-container relative z-10">
          <SectionIndexRail
            chapter="06"
            label="Delivery Snapshot"
            theme="dark"
            rightLabel="Practice Allocation & Velocity"
          />
          <SectionHeader
            eyebrow="Practice Breakdown"
            title="Delivery Snapshot Across"
            editorialAccent="PTS Practices."
            theme="dark"
            rightSlot={
              <Link to="/projects" className="pts-btn-cyan">
                <span>Explore Delivered Work</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            }
          />

          <RevealBlock className="pts-glass-dark p-5 sm:p-8">
            <AboutCharts />
          </RevealBlock>
        </div>
      </section>

      <BookingModal isOpen={bookingOpen} onClose={() => setBookingOpen(false)} />
    </Layout>
  );
};

export default AboutUs;
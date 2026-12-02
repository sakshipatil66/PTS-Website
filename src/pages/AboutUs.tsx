import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import Layout from "@/components/Layout";
import SeoHead from "@/components/common/SeoHead";
import AboutCharts from "@/components/AboutCharts";
import CinematicVideoBackdrop from "@/components/common/CinematicVideoBackdrop";
import EcosystemGallerySection from "@/components/sections/EcosystemGallerySection";
import {
  AmbientCyanField,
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
  Rocket,
  Settings,
  Target,
  TrendingUp,
  Users,
  Zap,
} from "lucide-react";

const AnimatedCounter = ({
  end,
  duration = 1600,
}: {
  end: string;
  duration?: number;
}) => {
  const [count, setCount] = useState(0);
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.15 });
  const animationRef = useRef<number>();
  const startTimeRef = useRef<number>();

  const endNumber = parseInt(end.replace(/[^0-9]/g, ""), 10) || 0;
  const suffix = end.replace(/[0-9]/g, "");

  useEffect(() => {
    if (!inView) return;
    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) {
      setCount(endNumber);
      return;
    }

    const animate = (ts: number) => {
      if (!startTimeRef.current) startTimeRef.current = ts;
      const progress = Math.min((ts - startTimeRef.current) / duration, 1);
      setCount(Math.floor(progress * endNumber));
      if (progress < 1) {
        animationRef.current = requestAnimationFrame(animate);
      } else {
        setCount(endNumber);
      }
    };
    animationRef.current = requestAnimationFrame(animate);
    return () => {
      if (animationRef.current) cancelAnimationFrame(animationRef.current);
    };
  }, [inView, endNumber, duration]);

  return (
    <span ref={ref} className="tabular-nums">
      {count}
      {suffix}
    </span>
  );
};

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

const AboutUs = () => {
  const [bookingOpen, setBookingOpen] = useState(false);
  const [teamFilter, setTeamFilter] =
    useState<"All" | VerifiedTeamMember["department"]>("All");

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

      {/* 1. Cinematic Obsidian About Hero — Real Full PTS Team Group Photograph */}
      <section className="relative flex min-h-[80svh] items-end overflow-x-clip border-b border-[#14283D] bg-[#040A13] pb-16 pt-32 text-[#F7F9FC] sm:pb-20 sm:pt-36 lg:pb-24">
        <div
          className="pointer-events-none absolute inset-0 overflow-hidden"
          aria-hidden="true"
        >
          <motion.img
            initial={{ scale: 1.07, opacity: 0.7 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            src={MEDIA_PHOTOS.about.ptsTeamGroup}
            alt="Pawar Technology Services leadership and engineering team in Pune"
            decoding="async"
            referrerPolicy="no-referrer"
            className="pts-img-crisp pts-ken-burns h-full w-full object-cover object-[center_22%]"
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
            <Link to="/" className="transition hover:text-white">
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
                      Office No A1002, Boulevard Towers, Sadhu Vaswani Chowk,
                      Camp, Pune 411001
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. Company Story Split Section — Ivory Editorial */}
      <section className="bg-ivory-editorial pts-section text-[#07111F]">
        <div className="pts-container">
          <SectionIndexRail
            chapter="01"
            label="Our Narrative"
            theme="light"
            rightLabel="Camp, Pune · Multidisciplinary Practice"
          />

          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
            {/* Left Visual Story Stack */}
            <RevealBlock direction="left" className="space-y-4 lg:col-span-6">
              <div className="pts-glass-dark relative aspect-[16/10] w-full overflow-hidden">
                <CinematicVideoBackdrop
                  desktopSrc={HERO_VIDEO.collaborationSrc}
                  poster={HERO_VIDEO.collaborationPoster}
                  posterAlt="Illustrative corporate workspace collaboration and software strategy environment"
                  overlayStyle="linear-gradient(to top, rgba(4,10,19,0.86) 0%, rgba(7,17,31,0.22) 55%, rgba(4,10,19,0.4) 100%)"
                  preload="auto"
                />
                <div className="relative z-10 flex h-full flex-col justify-between p-5 sm:p-6">
                  <span className="w-fit rounded-md border border-[#00D9FF]/50 bg-[#071525]/85 px-3 py-1 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#35E6FF]">
                    Illustrative Studio Environment
                  </span>
                  <div>
                    <p className="font-display text-lg font-bold text-white sm:text-xl">
                      Strategy, Engineering &amp; Brand Execution Under One Roof
                    </p>
                    <p className="mt-1 text-sm text-[#C7D2DE]">
                      Coordinated sprints uniting software architects, UI
                      designers, and business advisors.
                    </p>
                  </div>
                </div>
              </div>

              {/* Authentic PTS Engineering Photos */}
              <div className="grid grid-cols-2 gap-4">
                <ImageReveal
                  src={MEDIA_PHOTOS.about.ptsCultureOne}
                  alt="Pawar Technology Services software developer working on application code"
                  aspectClassName="aspect-[4/3] w-full"
                  objectPosition="portrait"
                  className="rounded-2xl border border-[#D5DEE8] shadow-sm"
                  overlayClassName="bg-gradient-to-t from-[#071525]/92 via-transparent to-transparent"
                >
                  <div className="absolute inset-x-0 bottom-0 z-20 p-3">
                    <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#35E6FF]">
                      Authentic PTS Team
                    </p>
                    <p className="text-xs font-medium text-white">
                      Engineering Sprint Desk
                    </p>
                  </div>
                </ImageReveal>

                <ImageReveal
                  src={MEDIA_PHOTOS.about.ptsCultureTwo}
                  alt="Pawar Technology Services engineer testing web platform"
                  aspectClassName="aspect-[4/3] w-full"
                  objectPosition="portrait"
                  className="rounded-2xl border border-[#D5DEE8] shadow-sm"
                  overlayClassName="bg-gradient-to-t from-[#071525]/92 via-transparent to-transparent"
                >
                  <div className="absolute inset-x-0 bottom-0 z-20 p-3">
                    <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#35E6FF]">
                      Authentic PTS Team
                    </p>
                    <p className="text-xs font-medium text-white">
                      Product &amp; QA Review
                    </p>
                  </div>
                </ImageReveal>
              </div>
            </RevealBlock>

            {/* Right Story Copy & Metrics */}
            <RevealBlock direction="right" delay={0.08} className="lg:col-span-6">
              <SectionHeader
                eyebrow="Our Story & Values"
                title="Building Lasting Digital Infrastructure for"
                editorialAccent="Growing Enterprises."
                theme="light"
              />

              <div className="space-y-4 text-sm leading-7 text-[#475569] sm:text-base">
                <p>
                  <strong className="font-semibold text-[#07111F]">
                    Pawar Technology Services (PTS)
                  </strong>{" "}
                  is a multidisciplinary technology and business consulting firm
                  founded in Pune in 2024. Rather than forcing founders and
                  operations teams to coordinate separate web agencies, branding
                  freelancers, incorporation consultants, and marketers, we
                  unify every stage under one accountable partner.
                </p>
                <p>
                  From company registration and brand identity systems to custom
                  CRM, ERP, and GST Billing software, cloud infrastructure, and
                  digital marketing, every engagement is built around real
                  business growth.
                </p>
              </div>

              <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
                {stats.map((stat) => {
                  const Icon = stat.icon;
                  return (
                    <div
                      key={stat.label}
                      className="rounded-xl border border-[#D5DEE8] bg-white p-4 shadow-sm"
                    >
                      <Icon className="h-5 w-5 text-[#0077B6]" />
                      <div className="mt-3 font-display text-2xl font-extrabold text-[#07111F]">
                        <AnimatedCounter end={stat.value} />
                      </div>
                      <p className="mt-1 text-xs text-[#475569]">
                        {stat.label}
                      </p>
                    </div>
                  );
                })}
              </div>

              <blockquote className="mt-8 rounded-xl border border-[#0077B6]/35 bg-white p-6 shadow-sm">
                <p className="font-editorial text-lg italic leading-relaxed text-[#07111F]">
                  &ldquo;At PTS, we partner with ambitious teams to turn bold
                  ideas into structured systems, reliable software, and sustained
                  market momentum.&rdquo;
                </p>
              </blockquote>
            </RevealBlock>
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

          <div className="grid gap-8 md:grid-cols-2">
            {/* OUR MISSION */}
            <motion.div
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.55 }}
              className="pts-glass-dark relative overflow-hidden p-8 sm:p-10"
            >
              <div className="pts-hairline-cyan pointer-events-none absolute inset-x-0 top-0 h-[1.5px]" />

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="grid h-12 w-12 place-items-center rounded-xl border border-[#00D9FF]/40 bg-[#071525] text-[#00D9FF]">
                    <Target className="h-6 w-6" />
                  </div>
                  <span className="font-mono text-xs font-bold uppercase tracking-[0.22em] text-[#00D9FF]">
                    Our Mission
                  </span>
                </div>
                <span className="font-editorial text-2xl italic text-[#00D9FF]/40 tabular-nums">
                  01
                </span>
              </div>

              <h3 className="pts-subsection-title mt-6 text-[#F7F9FC]">
                To deliver innovative digital-first solutions that empower
                businesses and support long-term growth.
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-[#C7D2DE]">
                Grounded in clean engineering, practical business systems, and
                dependable post-launch support across every growth phase.
              </p>
            </motion.div>

            {/* OUR VISION */}
            <motion.div
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.55, delay: 0.1 }}
              className="relative overflow-hidden rounded-2xl border border-[#D5DEE8] bg-[#FAFBFD] p-8 text-[#07111F] shadow-[0_24px_65px_rgba(4,10,19,0.45)] sm:p-10"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="grid h-12 w-12 place-items-center rounded-xl bg-[#071525] text-[#35E6FF]">
                    <Eye className="h-6 w-6" />
                  </div>
                  <span className="font-mono text-xs font-bold uppercase tracking-[0.22em] text-[#0077B6]">
                    Our Vision
                  </span>
                </div>
                <span className="font-editorial text-2xl italic text-[#0077B6]/50 tabular-nums">
                  02
                </span>
              </div>

              <h3 className="pts-subsection-title mt-6 text-[#07111F]">
                To become a trusted partner for 360° business transformation.
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-[#475569]">
                Uniting business incorporation, identity design, custom
                software, automation, and market expansion into one coherent
                ecosystem.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 4. Verified Team & Leadership Showcase */}
      <section
        id="verified-leadership"
        className="bg-ivory-editorial pts-section scroll-mt-20 text-[#07111F]"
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

            <div className="flex flex-wrap gap-2">
              {TEAM_FILTERS.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  aria-pressed={teamFilter === cat}
                  onClick={() => setTeamFilter(cat)}
                  className={`min-h-[44px] rounded-lg border px-4 py-2 text-xs font-semibold transition-all whitespace-nowrap ${
                    teamFilter === cat
                      ? "border-[#00D9FF] bg-[#071525] text-[#35E6FF]"
                      : "border-[#D5DEE8] bg-white text-[#475569] hover:border-[#0077B6] hover:text-[#07111F]"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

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
                    className={`relative h-[290px] overflow-hidden ${
                      member.isCutout
                        ? "bg-gradient-to-b from-[#EAEFF7] via-[#DCE6F3] to-[#C9D7EA]"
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
                        className="absolute bottom-3 right-3 z-10 grid h-10 w-10 place-items-center rounded-lg border border-[#00D9FF]/50 bg-[#071525]/90 text-[#35E6FF] transition hover:border-[#00D9FF] hover:bg-[#00D9FF] hover:text-[#071525]"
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
                      <h3 className="mt-1 font-display text-lg font-bold text-[#07111F]">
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

          <div className="grid gap-6 md:grid-cols-2">
            {whatWeDo.map((group) => {
              const Icon = group.icon;
              return (
                <SpotlightFrame
                  key={group.title}
                  theme="dark"
                  className="pts-surface-charcoal p-6 sm:p-8"
                >
                  <div className="flex items-center gap-3.5">
                    <div className="grid h-11 w-11 place-items-center rounded-xl border border-[#00D9FF]/40 bg-[#040A13] text-[#35E6FF]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="font-display text-xl font-bold text-[#F7F9FC]">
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
              );
            })}
          </div>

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
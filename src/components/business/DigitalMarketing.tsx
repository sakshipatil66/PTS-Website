import { useState } from "react";
import { Link } from "react-router-dom";
import Layout from "@/components/Layout";
import SeoHead from "@/components/common/SeoHead";
import SubpageHero from "@/components/common/SubpageHero";
import RelatedSolutionsBand from "@/components/common/RelatedSolutionsBand";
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
} from "@/components/common/MotionPrimitives";
import BookingModal from "@/components/BookingModal";
import { MEDIA_PHOTOS } from "@/data/mediaAssets";
import {
  ArrowRight,
  BarChart3,
  CheckCircle2,
  Clock3,
  FileText,
  Megaphone,
  Quote,
  Search,
  Target,
  TrendingUp,
  User,
} from "lucide-react";

const services = [
  {
    title: "SEO Optimization",
    category: "Organic Growth",
    icon: Search,
    description:
      "Search architectures focused on technical health, intent-matched pages, local map visibility, and compounding organic leads.",
    features: [
      "Commercial keyword & competitor mapping",
      "Technical crawl & Core Web Vitals fixes",
      "Schema markup & internal linking",
      "Authoritative link outreach & local SEO",
    ],
    image: MEDIA_PHOTOS.services.digitalMarketing,
  },
  {
    title: "Social Media Marketing",
    category: "Social Growth",
    icon: Megaphone,
    description:
      "Platform-native storytelling across Instagram, LinkedIn, and Facebook designed for engagement and brand recall.",
    features: [
      "LinkedIn B2B & Instagram visual strategy",
      "Structured monthly editorial calendars",
      "Short-form reels & carousel design",
      "Community moderation & response workflows",
    ],
    image: MEDIA_PHOTOS.office.careersHub,
  },
  {
    title: "Content Marketing",
    category: "Content Systems",
    icon: FileText,
    description:
      "Authoritative blogs, landing pages, and brand collateral aligned with buyer objections and search intent.",
    features: [
      "Topic cluster & editorial roadmaps",
      "Conversion-focused landing copy",
      "SEO articles & visual infographics",
      "Case studies & sales enablement assets",
    ],
    image: MEDIA_PHOTOS.portfolio.brandingProfile,
  },
  {
    title: "Meta Ads Management",
    category: "Paid Media",
    icon: Target,
    description:
      "Precision Facebook and Instagram campaigns with pixel conversion tracking, creative testing, and retargeting.",
    features: [
      "Lookalike & custom audience segmentation",
      "Ad creative iteration & copy testing",
      "Meta Pixel & Conversion API setup",
      "Retargeting funnels & budget pacing",
    ],
    image: MEDIA_PHOTOS.services.leadGen,
  },
  {
    title: "Google Business Optimization",
    category: "Local Discovery",
    icon: Search,
    description:
      "High-visibility Google Business Profile management driving map pack rankings, calls, and directional clicks.",
    features: [
      "Complete profile & category verification",
      "Review velocity & response playbooks",
      "Geo-grid tracking & local citations",
      "Weekly updates & service catalog sync",
    ],
    image: MEDIA_PHOTOS.office.contactBriefing,
  },
  {
    title: "Analytics & Attribution",
    category: "Performance BI",
    icon: BarChart3,
    description:
      "Transparent campaign dashboards connecting ad spend and SEO momentum directly to qualified inquiries and ROI.",
    features: [
      "GA4, Tag Manager & CRM conversion hooks",
      "Custom executive reporting views",
      "Channel-level cost per lead telemetry",
      "Monthly optimization review sessions",
    ],
    image: MEDIA_PHOTOS.office.whyPtsWorkspace,
  },
];

const processSteps = [
  {
    step: "01",
    title: "Discovery & Audit",
    description:
      "Baseline audit of traffic, ad accounts, funnel leakage, and competitor positioning.",
    icon: Search,
  },
  {
    step: "02",
    title: "Channel Strategy",
    description:
      "Define keyword priorities, creative angles, budget allocation, and target CPL benchmarks.",
    icon: Target,
  },
  {
    step: "03",
    title: "Campaign Execution",
    description:
      "Launch tracking pixels, ad sets, SEO updates, and content calendars on schedule.",
    icon: Megaphone,
  },
  {
    step: "04",
    title: "Scale & Optimize",
    description:
      "Reallocate spend toward top-converting segments backed by transparent weekly telemetry.",
    icon: TrendingUp,
  },
];

const features = [
  {
    title: "Real-Time Reporting Dashboards",
    description:
      "Centralized performance snapshots tracking traffic, leads, and campaign spend clearly.",
    icon: BarChart3,
  },
  {
    title: "Monthly Strategy Reviews",
    description:
      "Structured review sessions to calibrate priorities around inventory, seasons, and offers.",
    icon: Target,
  },
  {
    title: "Dedicated Growth Lead",
    description:
      "Direct communication with a strategist accountable for execution and clear answers.",
    icon: User,
  },
  {
    title: "Competitor Benchmarking",
    description:
      "Ongoing monitoring of category ad angles, search rankings, and share of voice.",
    icon: Search,
  },
  {
    title: "Integrated Creative & Copy",
    description:
      "Designers, writers, and media buyers working inside a single cohesive team.",
    icon: FileText,
  },
  {
    title: "Proactive Campaign Pacing",
    description:
      "Continuous monitoring to protect ad budgets, curb wasted clicks, and sustain ROAS.",
    icon: Clock3,
  },
];

const resultsMetrics = [
  "Intent-driven technical SEO aimed at high-converting buyer keywords",
  "Structured audience exclusions to curb wasted paid ad clicks",
  "Consistent multi-format creative calendars across Instagram and LinkedIn",
  "Complete Google Business Profile optimization for local map discovery",
  "Full CRM attribution tracking from first ad click to booked consultation",
];

const performanceBars = [
  { metric: "Search Visibility Focus", value: "Target Lift", width: "85%" },
  { metric: "Creative Engagement", value: "Multi-Format", width: "78%" },
  { metric: "Funnel Conversion Hygiene", value: "CRM Synced", width: "82%" },
  { metric: "Local Map Completeness", value: "90%+ Target", width: "90%" },
];

const clientProof = [
  {
    quote:
      "Their SEO and Google Ads work improved our campaign clarity and online enquiries. Reports are clear, practical, and easy to act on.",
    name: "Zarinova",
    role: "Events & Entertainment Platform",
  },
  {
    quote:
      "Meta campaigns brought qualified showroom enquiries from new cities. Targeting is precise and the team stays responsive.",
    name: "Rajlaxmi Jewellers",
    role: "Traditional & Contemporary Jewellery House",
  },
  {
    quote:
      "They built our social presence and scaled paid sales with disciplined budget control and transparent reporting.",
    name: "Jewelskart",
    role: "Fashion & Jewellery E-Commerce",
  },
];

export default function DigitalMarketing() {
  const [bookingOpen, setBookingOpen] = useState(false);

  return (
    <Layout>
      <SeoHead
        title="Digital Marketing Services | Pawar Technology Services"
        description="Full-funnel SEO, social media marketing, Meta & Google Ads, local visibility, and performance analytics by Pawar Technology Services."
        path="/business/digital-marketing"
      />

      <SubpageHero
        variant="split"
        eyebrow="Performance & Brand Growth"
        title="Digital Marketing"
        accentTitle="That Scales."
        description="Data-driven SEO, paid acquisition, social storytelling, and conversion analytics engineered to grow qualified pipeline and revenue."
        image={MEDIA_PHOTOS.services.digitalMarketing}
        imageAlt="Digital marketing performance analytics team"
        breadcrumbs={[
          { label: "Home", to: "/" },
          { label: "Services", to: "/services" },
          { label: "Digital Marketing" },
        ]}
        actions={
          <>
            <button
              type="button"
              onClick={() => setBookingOpen(true)}
              className="pts-btn-cyan"
            >
              <span>Start Your Growth Plan</span>
              <ArrowRight className="h-4 w-4" />
            </button>
            <Link
              to="/growth-results"
              className="pts-btn-secondary-dark"
            >
              View Client Outcomes
            </Link>
          </>
        }
        rightSlot={
          <div className="grid grid-cols-1 gap-4 text-left sm:grid-cols-3">
            <div>
              <p className="font-mono text-lg font-bold text-[#35E6FF] tabular-nums">6 Suites</p>
              <p className="text-xs text-[#C5D0DC]">Full-Funnel Stack</p>
            </div>
            <div>
              <p className="font-mono text-lg font-bold text-white tabular-nums">GA4 + Ads</p>
              <p className="text-xs text-[#35E6FF]">Unified Tracking</p>
            </div>
            <div>
              <p className="font-mono text-lg font-bold text-[#35E6FF] tabular-nums">Monthly</p>
              <p className="text-xs text-[#C5D0DC]">ROI Dashboards</p>
            </div>
          </div>
        }
      />

      {/* Core Marketing Services — Ivory Editorial */}
      <section
        id="marketing-services"
        className="scroll-mt-24 bg-ivory-editorial pts-section overflow-x-clip text-[#07111F]"
      >
        <div className="pts-container">
          <SectionIndexRail
            chapter="01"
            label="Channel Practice"
            theme="light"
            rightLabel="SEO · Paid · Analytics"
          />

          <SectionHeader
            theme="light"
            eyebrow="Growth Stack"
            title="Integrated Digital"
            editorialAccent="Marketing."
            description="Organic visibility, paid social acquisition, and conversion tracking working together inside one accountable roadmap."
          />

          <StaggerGrid className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => {
              const Icon = service.icon;
              return (
                <StaggerItem key={service.title}>
                  <SpotlightFrame
                    theme="light"
                    className="group pts-surface-light relative flex h-full flex-col overflow-hidden p-0 transition hover:-translate-y-1 hover:border-[#0077B6]"
                  >
                    <div className="pts-hairline-cyan absolute inset-x-0 top-0 z-10 h-px opacity-80" />
                    <div className="aspect-[16/10] overflow-hidden border-b border-[#D5DEE8] bg-[#040A13]">
                      <img
                        src={service.image}
                        alt={service.title}
                        loading="lazy"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        className="pts-img-crisp h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.04]"
                      />
                    </div>
                    <div className="flex flex-1 flex-col p-6">
                      <div className="flex items-center gap-3">
                        <div className="grid h-10 w-10 place-items-center rounded-xl bg-[#040A13] text-[#35E6FF]">
                          <Icon className="h-4 w-4" />
                        </div>
                        <span className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#0077B6]">
                          {service.category}
                        </span>
                      </div>
                      <h3 className="pts-card-title mt-4 text-[#07111F]">
                        {service.title}
                      </h3>
                      <p className="mt-2 text-sm leading-6 text-[#475569]">
                        {service.description}
                      </p>
                      <div className="mt-5 flex-1 space-y-2 border-t border-[#D5DEE8] pt-4">
                        {service.features.map((feature) => (
                          <div
                            key={feature}
                            className="flex items-start gap-2 text-xs leading-5 text-[#07111F]"
                          >
                            <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0077B6]" />
                            <span>{feature}</span>
                          </div>
                        ))}
                      </div>
                      <button
                        type="button"
                        onClick={() => setBookingOpen(true)}
                        className="pts-btn-primary mt-6 min-h-[44px] w-full"
                      >
                        <span>Discuss This Channel</span>
                        <ArrowRight className="h-4 w-4" />
                      </button>
                    </div>
                  </SpotlightFrame>
                </StaggerItem>
              );
            })}
          </StaggerGrid>
        </div>
      </section>

      {/* Process & Agency Discipline — Charcoal Atelier Dark */}
      <section className="bg-charcoal-atelier pts-section relative overflow-x-clip border-y border-[#14283D] text-white">
        <AmbientCyanField intensity="subtle" />
        <div className="pts-container relative z-10">
          <SectionIndexRail
            chapter="02"
            label="Delivery Cadence"
            theme="dark"
            rightLabel="Campaign Governance"
          />

          <SectionHeader
            theme="dark"
            eyebrow="Operating Rhythm"
            title="Four-Step Growth"
            editorialAccent="Execution."
            description="Strategy, campaign launch, and reporting remain tightly connected so every rupee spent is traceable."
          />

          <StaggerGrid className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {processSteps.map((step) => {
              const Icon = step.icon;
              return (
                <StaggerItem key={step.step}>
                  <article className="pts-glass-dark relative h-full p-6 transition hover:border-[#00D9FF]/50">
                    <div className="pts-hairline-cyan absolute inset-x-0 top-0 h-px opacity-75" />
                    <div className="flex items-center justify-between">
                      <div className="grid h-11 w-11 place-items-center rounded-xl border border-[#1E3A5F] bg-[#071525] text-[#35E6FF]">
                        <Icon className="h-5 w-5" />
                      </div>
                      <span className="font-mono text-xs font-bold tracking-[0.16em] text-[#00D9FF] tabular-nums">
                        STEP {step.step}
                      </span>
                    </div>
                    <h3 className="mt-5 font-display text-lg font-bold text-white">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-[#C7D2DE]">
                      {step.description}
                    </p>
                  </article>
                </StaggerItem>
              );
            })}
          </StaggerGrid>

          <div className="mt-20">
            <SectionHeader
              theme="dark"
              eyebrow="Why Partner With PTS"
              title="Accountable"
              editorialAccent="Campaign Governance."
            />

            <StaggerGrid className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {features.map((feature) => {
                const Icon = feature.icon;
                return (
                  <StaggerItem key={feature.title}>
                    <article className="pts-glass-dark relative h-full p-6 transition hover:border-[#00D9FF]/50">
                      <div className="grid h-11 w-11 place-items-center rounded-xl border border-[#1E3A5F] bg-[#071525] text-[#35E6FF]">
                        <Icon className="h-5 w-5" />
                      </div>
                      <h3 className="mt-4 font-display text-lg font-bold text-white">
                        {feature.title}
                      </h3>
                      <p className="mt-2 text-sm leading-6 text-[#C7D2DE]">
                        {feature.description}
                      </p>
                    </article>
                  </StaggerItem>
                );
              })}
            </StaggerGrid>
          </div>
        </div>
      </section>

      {/* Measurable Results & Telemetry — Ivory Editorial */}
      <section className="bg-ivory-editorial overflow-x-clip pts-section text-[#07111F]">
        <div className="pts-container">
          <SectionIndexRail
            chapter="03"
            label="Analytics & ROI"
            theme="light"
            rightLabel="Attribution & Benchmarks"
          />

          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <RevealBlock direction="left" className="lg:col-span-6">
              <SectionHeader
                theme="light"
                eyebrow="Measurable Telemetry"
                title="Growth You Can"
                editorialAccent="Audit."
                description="Transparent reporting links campaign execution directly with qualified leads, order volume, and acquisition cost."
              />

              <div className="space-y-3.5">
                {resultsMetrics.map((item) => (
                  <div
                    key={item}
                    className="flex items-start gap-3 rounded-xl border border-[#D5DEE8] bg-white p-4 text-sm text-[#07111F]"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0077B6]" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </RevealBlock>

            <RevealBlock direction="right" delay={0.08} className="space-y-6 lg:col-span-6">
              <ImageReveal
                src={MEDIA_PHOTOS.generated.growthPipeline}
                alt="PTS digital marketing attribution and campaign telemetry studio"
                aspectClassName="aspect-[16/10] w-full"
                kenBurns
                className="rounded-2xl border border-[#D5DEE8] bg-[#040A13]"
              />

              <div className="pts-surface-light relative bg-white p-6">
                <div className="pts-hairline-cyan absolute inset-x-0 top-0 h-px opacity-80" />
                <h3 className="font-display text-lg font-bold text-[#07111F]">
                  Illustrative Campaign Benchmarks
                </h3>
                <div className="mt-5 space-y-4">
                  {performanceBars.map((item) => (
                    <div key={item.metric}>
                      <div className="flex justify-between text-xs font-medium">
                        <span className="text-[#475569]">{item.metric}</span>
                        <span className="font-mono font-bold text-[#07111F] tabular-nums">
                          {item.value}
                        </span>
                      </div>
                      <div className="mt-2 h-2 overflow-hidden rounded-sm bg-[#E8EEF5]">
                        <div
                          className="h-full rounded-sm bg-gradient-to-r from-[#0077B6] via-[#00D9FF] to-[#35E6FF]"
                          style={{ width: item.width }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </RevealBlock>
          </div>
        </div>
      </section>

      {/* Client Proof — Obsidian Cinema */}
      <section className="relative bg-obsidian-cinema pts-section overflow-x-clip border-t border-[#14283D] text-white">
        <AmbientCyanField intensity="subtle" />
        <div className="pts-container relative z-10">
          <SectionIndexRail
            chapter="04"
            label="Partner Feedback"
            theme="dark"
            rightLabel="Selected Partnerships"
          />

          <SectionHeader
            theme="dark"
            eyebrow="Client Impact"
            title="Selected Brand"
            editorialAccent="Partnerships."
          />

          <StaggerGrid className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {clientProof.map((item) => (
              <StaggerItem key={item.name}>
                <SpotlightFrame
                  theme="dark"
                  className="pts-glass-dark relative flex h-full flex-col justify-between p-7"
                >
                  <div className="pts-hairline-cyan absolute inset-x-0 top-0 h-px opacity-80" />
                  <div>
                    <Quote className="h-6 w-6 text-[#00D9FF]" />
                    <p className="mt-4 text-sm leading-7 text-[#C5D0DC]">
                      &ldquo;{item.quote}&rdquo;
                    </p>
                  </div>
                  <div className="mt-6 border-t border-[#14283D] pt-4">
                    <p className="font-display text-base font-bold text-white">
                      {item.name}
                    </p>
                    <p className="mt-0.5 font-mono text-xs text-[#35E6FF]">
                      {item.role}
                    </p>
                  </div>
                </SpotlightFrame>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* Bottom CTA — Ivory Editorial */}
      <section className="bg-ivory-editorial pts-section overflow-x-clip text-[#07111F]">
        <div className="pts-container">
          <SectionIndexRail
            chapter="05"
            label="Next Step"
            theme="light"
            rightLabel="Growth Briefing"
          />

          <RevealBlock className="mx-auto max-w-4xl text-center">
            <div className="mx-auto mb-4 flex items-center justify-center gap-3">
              <span className="h-px w-8 bg-gradient-to-r from-[#0077B6] to-[#00D9FF]" />
              <p className="pts-eyebrow text-[#0077B6]">
                Growth Briefing
              </p>
              <span className="h-px w-8 bg-gradient-to-r from-[#00D9FF] to-[#0077B6]" />
            </div>
            <h2 className="pts-section-title mt-3 text-[#07111F]">
              Ready to Scale Your{" "}
              <span className="font-editorial font-normal italic text-[#0077B6]">
                Digital Pipeline?
              </span>
            </h2>
            <p className="pts-lead mx-auto mt-4 text-[#475569]">
              Book a strategy call with our Pune growth team to audit your SEO rankings, ad accounts, and conversion funnel.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3.5">
              <MagneticButton
                onClick={() => setBookingOpen(true)}
                className="pts-btn-primary min-h-[44px]"
              >
                <span>Start Your Growth Plan</span>
                <ArrowRight className="h-4 w-4" />
              </MagneticButton>
              <Link
                to="/projects"
                className="pts-btn-secondary-light min-h-[44px]"
              >
                View Case Studies
              </Link>
            </div>
          </RevealBlock>
        </div>
      </section>

      <RelatedSolutionsBand
        theme="dark"
        chapter="06"
        railLabel="Growth & Conversion Stack"
        title="Expand Your"
        accentTitle="Demand Engine"
        items={[
          {
            eyebrow: "Outbound Pipeline",
            title: "Lead & Sales Generation",
            description: "Pair inbound marketing with structured B2B prospecting and automated pipeline qualification.",
            to: "/business/lead-sales-generation",
          },
          {
            eyebrow: "Brand Systems",
            title: "Corporate Branding Practice",
            description: "Sharpen conversion lift across landing pages and ad creatives with coherent brand design.",
            to: "/business/branding",
          },
          {
            eyebrow: "Lead Routing",
            title: "PTS CRM Platform",
            description: "Capture campaign enquiries automatically with stage rules and instant WhatsApp/email alerts.",
            to: "/products/crm",
          },
        ]}
      />

      <BookingModal isOpen={bookingOpen} onClose={() => setBookingOpen(false)} />
    </Layout>
  );
}
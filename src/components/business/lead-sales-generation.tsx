import { useState } from "react";
import { Link } from "react-router-dom";
import Layout from "@/components/Layout";
import SeoHead from "@/components/common/SeoHead";
import SubpageHero from "@/components/common/SubpageHero";
import RelatedSolutionsBand from "@/components/common/RelatedSolutionsBand";
import {
  AmbientCyanField,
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
  Bot,
  Calendar,
  CheckCircle2,
  Database,
  DollarSign,
  Edit3,
  Globe,
  MessageSquare,
  Send,
  ShieldCheck,
  Target,
  TrendingUp,
  Users,
  Zap,
} from "lucide-react";

const services = [
  {
    title: "Predictive Lead Scoring",
    category: "Qualification",
    icon: Target,
    image: MEDIA_PHOTOS.generated.growthPipeline,
    description:
      "Behavioral scoring models prioritizing high-intent prospects so sales executives focus effort where close probability is highest.",
    features: [
      "Intent-signal & engagement scoring",
      "Real-time CRM priority routing",
      "Conversion probability benchmarking",
      "Automated SLA follow-up alerts",
    ],
  },
  {
    title: "Account-Based Outreach",
    category: "Enterprise ABM",
    icon: MessageSquare,
    image: MEDIA_PHOTOS.office.contactBriefing,
    description:
      "Multi-touch outreach across LinkedIn, personalized email, and phone sequences built around decision-maker pain points.",
    features: [
      "Ideal Customer Profile (ICP) mapping",
      "Stakeholder-specific messaging",
      "Multi-channel cadence synchronization",
      "Reply & meeting-booked telemetry",
    ],
  },
  {
    title: "Sales Intelligence Architecture",
    category: "Pipeline Ops",
    icon: Database,
    image: MEDIA_PHOTOS.services.softwareDev,
    description:
      "Enriched account intelligence combining firmographics, buying triggers, and clean CRM hygiene in one workspace.",
    features: [
      "Verified contact & org enrichment",
      "Buying trigger & expansion alerts",
      "Competitive positioning insights",
      "Unified executive pipeline views",
    ],
  },
  {
    title: "Funnel & Conversion Optimization",
    category: "Revenue Ops",
    icon: BarChart3,
    image: MEDIA_PHOTOS.generated.digitalStudio,
    description:
      "Continuous A/B testing across outreach copy, landing pages, and discovery booking flows to lift conversion velocity.",
    features: [
      "Subject line & script split testing",
      "Channel cost-per-meeting tracking",
      "Stage drop-off diagnostics",
      "Weekly revenue attribution reports",
    ],
  },
];

const processSteps = [
  {
    step: "01",
    title: "Diagnostic Audit",
    description:
      "Review historical close rates, CAC, and funnel bottlenecks.",
    icon: Users,
  },
  {
    step: "02",
    title: "ICP Architecture",
    description:
      "Define high-margin buyer segments and decision roles.",
    icon: Edit3,
  },
  {
    step: "03",
    title: "Channel Selection",
    description:
      "Map outbound LinkedIn, cold email, and paid retargeting mix.",
    icon: Send,
  },
  {
    step: "04",
    title: "Playbook Scripting",
    description:
      "Craft objection-aware sequences and discovery call frameworks.",
    icon: TrendingUp,
  },
  {
    step: "05",
    title: "Pilot Execution",
    description:
      "Launch controlled sprint campaigns and qualify early replies.",
    icon: Zap,
  },
  {
    step: "06",
    title: "Scale & Optimize",
    description:
      "Expand winning sequences while hardening CRM reporting.",
    icon: BarChart3,
  },
];

const techStack = [
  { name: "Salesforce", role: "Enterprise CRM", icon: Database },
  { name: "HubSpot", role: "Lifecycle Hub", icon: Target },
  { name: "LinkedIn Sales", role: "B2B Prospecting", icon: Users },
  { name: "ZoomInfo", role: "Data Enrichment", icon: Globe },
  { name: "Outreach", role: "Sequence Engine", icon: Send },
  { name: "Salesloft", role: "Cadence Ops", icon: TrendingUp },
  { name: "Clearbit", role: "Signal Scoring", icon: Bot },
  { name: "Gong", role: "Call Intelligence", icon: MessageSquare },
  { name: "Chili Piper", role: "Instant Routing", icon: Zap },
  { name: "Calendly", role: "Demo Booking", icon: Calendar },
  { name: "Drift", role: "Pipeline Chat", icon: MessageSquare },
  { name: "Intercom", role: "Customer Ops", icon: ShieldCheck },
];

const outcomes = [
  { value: "3–5x", label: "Target qualified pipeline expansion scope", icon: TrendingUp },
  { value: "40–60%", label: "Illustrative CAC efficiency goal", icon: DollarSign },
  { value: "4 Weeks", label: "First outbound playbook sprint launch", icon: Zap },
  { value: "Multi-Touch", label: "Coordinated email, LinkedIn & call steps", icon: MessageSquare },
  { value: "CRM-First", label: "Unified stage & reply attribution", icon: ShieldCheck },
  { value: "Weekly", label: "Conversion & sequence reporting cadence", icon: Target },
];

const revenuePillars = [
  {
    title: "Verified Prospect Hygiene",
    label: "Data Discipline",
    summary:
      "Targeted outreach focuses on decision-makers matching your active ICP criteria rather than unvetted bulk lists, protecting domain reputation.",
  },
  {
    title: "Structured Pipeline Attribution",
    label: "CRM Visibility",
    summary:
      "Every reply, demo booking, and proposal milestone is logged inside CRM stages so leadership can track ROI without spreadsheet guesswork.",
  },
  {
    title: "Iterative Sequence Tuning",
    label: "Sprint Execution",
    summary:
      "Subject lines, positioning hooks, and follow-up cadences are refined continuously based on real prospect objections and booking rates.",
  },
];

const pricingPlans = [
  {
    name: "Starter Plan",
    price: "₹49,999",
    bestFor: "Startups & Boutique Teams",
    description:
      "Focused single-channel outbound and CRM lead scoring setup for early traction.",
    features: [
      "ICP & lead scoring baseline",
      "Single outbound channel setup",
      "Monthly performance review",
      "30-day sprint implementation",
    ],
  },
  {
    name: "Growth Plan",
    price: "₹99,999",
    bestFor: "Scaling Sales Teams",
    popular: true,
    description:
      "Multi-channel B2B outreach, ABM campaign architecture, and weekly conversion reporting.",
    features: [
      "Predictive scoring & CRM hygiene",
      "Multi-channel email + LinkedIn ABM",
      "Weekly telemetry & script tuning",
      "Dedicated pipeline strategist",
      "Priority SLA support",
    ],
  },
  {
    name: "Enterprise Solution",
    price: "₹1,99,999",
    bestFor: "Enterprise Revenue Orgs",
    description:
      "Full omnichannel revenue acceleration, custom CRM integrations, and sales desk enablement.",
    features: [
      "Omnichannel outbound & paid funnel",
      "Custom CRM & webhook workflows",
      "Live executive attribution dashboards",
      "Sales rep script & objection training",
      "Quarterly board-ready reviews",
    ],
  },
];

export default function LeadSalesGeneration() {
  const [bookingOpen, setBookingOpen] = useState(false);

  return (
    <Layout>
      <SeoHead
        title="Sales & Lead Generation Systems | Pawar Technology Services"
        description="Predictive lead scoring, account-based outreach, sales intelligence, and predictable B2B pipeline engineering by Pawar Technology Services."
        path="/business/lead-sales-generation"
      />

      <SubpageHero
        variant="split"
        eyebrow="Revenue & Outbound Engineering"
        title="Sales & Lead"
        accentTitle="Generation."
        description="Architect predictable outbound and inbound revenue systems combining predictive lead scoring, ABM playbooks, and CRM conversion tracking."
        image={MEDIA_PHOTOS.services.leadGen}
        imageAlt="B2B sales pipeline and revenue strategy workshop"
        breadcrumbs={[
          { label: "Home", to: "/" },
          { label: "Services", to: "/services" },
          { label: "Sales & Lead Generation" },
        ]}
        actions={
          <>
            <button
              type="button"
              onClick={() => setBookingOpen(true)}
              className="pts-btn-cyan"
            >
              <span>Audit Your Pipeline</span>
              <ArrowRight className="h-4 w-4" />
            </button>
            <Link
              to="/products/growth/lead-generation"
              className="pts-btn-secondary-dark"
            >
              Inbound Funnel Suite
            </Link>
          </>
        }
        rightSlot={
          <div className="grid grid-cols-1 gap-4 text-left sm:grid-cols-3">
            <div>
              <p className="font-mono text-lg font-bold text-[#35E6FF] tabular-nums">3–5x</p>
              <p className="text-xs text-[#C5D0DC]">Qualified Flow</p>
            </div>
            <div>
              <p className="font-mono text-lg font-bold text-white tabular-nums">ABM</p>
              <p className="text-xs text-[#35E6FF]">Decision-Maker Reach</p>
            </div>
            <div>
              <p className="font-mono text-lg font-bold text-[#35E6FF] tabular-nums">6-Step</p>
              <p className="text-xs text-[#C5D0DC]">Revenue Engine</p>
            </div>
          </div>
        }
      />

      {/* Sales Solutions — Ivory Editorial */}
      <section className="bg-ivory-editorial pts-section overflow-x-clip text-[#07111F]">
        <div className="pts-container">
          <SectionIndexRail
            chapter="01"
            label="Outbound & Inbound"
            theme="light"
            rightLabel="ABM & Pipeline Ops"
          />

          <SectionHeader
            theme="light"
            eyebrow="Revenue Stack"
            title="Advanced Sales"
            editorialAccent="Capabilities."
            description="Structured pipeline systems designed to eliminate feast-or-famine quarters."
          />

          <StaggerGrid className="grid grid-cols-1 gap-7 lg:grid-cols-2">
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
                    <div className="flex flex-1 flex-col p-6 sm:p-7">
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
                      <div className="mt-5 grid flex-1 gap-2.5 border-t border-[#D5DEE8] pt-4 sm:grid-cols-2">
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
                    </div>
                  </SpotlightFrame>
                </StaggerItem>
              );
            })}
          </StaggerGrid>
        </div>
      </section>

      {/* 6-Step Revenue Process & Outcomes — Charcoal Atelier Dark */}
      <section className="bg-charcoal-atelier pts-section relative overflow-x-clip border-y border-[#14283D] text-white">
        <AmbientCyanField intensity="subtle" />
        <div className="pts-container relative z-10">
          <SectionIndexRail
            chapter="02"
            label="Execution Sprint"
            theme="dark"
            rightLabel="Six-Step Rollout"
          />

          <SectionHeader
            theme="dark"
            eyebrow="Deployment Method"
            title="Six-Step Pipeline"
            editorialAccent="Rollout."
            description="Every sprint translates positioning into repeatable outreach and booked discovery meetings."
          />

          <StaggerGrid className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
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

          {/* Technology Ecosystem */}
          <div className="mt-20">
            <SectionHeader
              theme="dark"
              eyebrow="CRM & Data Ecosystem"
              title="Integrated Sales"
              editorialAccent="Tooling."
            />

            <StaggerGrid className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
              {techStack.map((tool) => {
                const Icon = tool.icon;
                return (
                  <StaggerItem key={tool.name}>
                    <div className="pts-glass-dark relative h-full p-5 text-center transition hover:border-[#00D9FF]/50">
                      <div className="mx-auto grid h-10 w-10 place-items-center rounded-xl border border-[#1E3A5F] bg-[#071525] text-[#35E6FF]">
                        <Icon className="h-4 w-4" />
                      </div>
                      <p className="mt-3 font-display text-sm font-bold text-white">
                        {tool.name}
                      </p>
                      <p className="mt-1 font-mono text-xs uppercase tracking-[0.12em] text-[#00D9FF]">
                        {tool.role}
                      </p>
                    </div>
                  </StaggerItem>
                );
              })}
            </StaggerGrid>
          </div>
        </div>
      </section>

      {/* Architecture Benchmarks & Delivery Pillars — Ivory Editorial */}
      <section className="bg-ivory-editorial pts-section overflow-x-clip text-[#07111F]">
        <div className="pts-container">
          <SectionIndexRail
            chapter="03"
            label="Target Outcomes"
            theme="light"
            rightLabel="Illustrative Target Scope"
          />

          <SectionHeader
            theme="light"
            eyebrow="Sales Architecture"
            title="Pipeline Delivery"
            editorialAccent="Standards."
          />

          <StaggerGrid className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {outcomes.map((item) => {
              const Icon = item.icon;
              return (
                <StaggerItem key={item.label}>
                  <SpotlightFrame
                    theme="light"
                    className="pts-surface-light relative h-full bg-white p-6 transition hover:-translate-y-1 hover:border-[#0077B6]"
                  >
                    <div className="pts-hairline-cyan absolute inset-x-0 top-0 h-px opacity-80" />
                    <div className="grid h-10 w-10 place-items-center rounded-xl bg-[#040A13] text-[#35E6FF]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <p className="mt-4 font-mono text-3xl font-extrabold text-[#07111F] tabular-nums">
                      {item.value}
                    </p>
                    <p className="mt-1.5 text-sm text-[#475569]">{item.label}</p>
                  </SpotlightFrame>
                </StaggerItem>
              );
            })}
          </StaggerGrid>

          <StaggerGrid className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-3">
            {revenuePillars.map((pillar) => (
              <StaggerItem key={pillar.title}>
                <SpotlightFrame
                  theme="light"
                  className="pts-surface-light relative flex h-full flex-col justify-between bg-white p-7 transition hover:-translate-y-1 hover:border-[#0077B6]"
                >
                  <div className="pts-hairline-cyan absolute inset-x-0 top-0 h-px opacity-80" />
                  <div>
                    <p className="font-mono text-xs font-bold uppercase tracking-[0.14em] text-[#0077B6]">
                      {pillar.label}
                    </p>
                    <h3 className="mt-2 font-display text-lg font-bold text-[#07111F]">
                      {pillar.title}
                    </h3>
                    <p className="mt-3 text-sm leading-7 text-[#475569]">
                      {pillar.summary}
                    </p>
                  </div>
                </SpotlightFrame>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* Investment Tiers — Obsidian Cinema Dark */}
      <section className="bg-obsidian-cinema pts-section relative overflow-x-clip border-y border-[#14283D] text-white">
        <AmbientCyanField intensity="subtle" />
        <div className="pts-container relative z-10">
          <SectionIndexRail
            chapter="04"
            label="Program Tiers"
            theme="dark"
            rightLabel="Growth Programs"
          />

          <SectionHeader
            theme="dark"
            eyebrow="Engagement Retainers"
            title="Choose Your Growth"
            editorialAccent="Program."
          />

          <StaggerGrid className="grid grid-cols-1 gap-7 lg:grid-cols-3">
            {pricingPlans.map((plan) => (
              <StaggerItem key={plan.name}>
                <article
                  className={`relative flex h-full flex-col overflow-hidden rounded-2xl border p-7 ${
                    plan.popular
                      ? "border-[#00D9FF] bg-[#040A13]/95 text-white shadow-[0_24px_60px_rgba(0,217,255,0.14)]"
                      : "pts-glass-dark text-white"
                  }`}
                >
                  <div className={`pts-hairline-cyan absolute inset-x-0 top-0 h-px ${plan.popular ? "opacity-95" : "opacity-60"}`} />
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#00D9FF]">
                      {plan.bestFor}
                    </p>
                    {plan.popular && (
                      <span className="font-mono text-xs font-bold uppercase tracking-[0.14em] text-[#35E6FF]">
                        Most Popular
                      </span>
                    )}
                  </div>

                  <h3 className="pts-subsection-title mt-3 text-white">{plan.name}</h3>
                  <p className="mt-3 font-mono text-3xl font-extrabold text-[#35E6FF] tabular-nums">
                    {plan.price}
                  </p>
                  <p className="mt-3 text-sm leading-6 text-[#C7D2DE]">
                    {plan.description}
                  </p>

                  <div className="mt-6 flex-1 space-y-2.5 border-t border-[#14283D] pt-5">
                    {plan.features.map((feature) => (
                      <div key={feature} className="flex items-start gap-2.5 text-sm text-white">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#00D9FF]" />
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => setBookingOpen(true)}
                    className={`mt-7 min-h-[44px] w-full ${
                      plan.popular ? "pts-btn-cyan" : "pts-btn-secondary-dark"
                    }`}
                  >
                    <span>Start {plan.name}</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </article>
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
            rightLabel="Pipeline Acceleration"
          />

          <RevealBlock className="mx-auto max-w-4xl text-center">
            <div className="mx-auto mb-4 flex items-center justify-center gap-3">
              <span className="h-px w-8 bg-gradient-to-r from-[#0077B6] to-[#00D9FF]" />
              <p className="pts-eyebrow text-[#0077B6]">
                Pipeline Acceleration
              </p>
              <span className="h-px w-8 bg-gradient-to-r from-[#00D9FF] to-[#0077B6]" />
            </div>
            <h2 className="pts-section-title mt-3 text-[#07111F]">
              Ready to Systematize Your{" "}
              <span className="font-editorial font-normal italic text-[#0077B6]">
                Sales Pipeline?
              </span>
            </h2>
            <p className="pts-lead mx-auto mt-4 text-[#475569]">
              Book a diagnostic review with our growth engineers to map your ICP, outbound sequence, and conversion attribution.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3.5">
              <MagneticButton
                onClick={() => setBookingOpen(true)}
                className="pts-btn-primary min-h-[44px]"
              >
                <span>Schedule Pipeline Review</span>
                <ArrowRight className="h-4 w-4" />
              </MagneticButton>
              <Link
                to="/contact"
                className="pts-btn-secondary-light min-h-[44px]"
              >
                Contact Sales Team
              </Link>
            </div>
          </RevealBlock>
        </div>
      </section>

      <RelatedSolutionsBand
        theme="dark"
        chapter="06"
        railLabel="Growth Architecture"
        title="Connect Outbound With"
        accentTitle="PTS Suites"
        items={[
          {
            eyebrow: "Inbound Growth",
            title: "Digital Marketing Practice",
            description: "Unify SEO, Google Ads, and Meta paid funnels with B2B outbound pipeline operations.",
            to: "/business/digital-marketing",
          },
          {
            eyebrow: "Pipeline Engine",
            title: "PTS CRM Platform",
            description: "Route qualified leads directly into automated deal stages and follow-up schedules.",
            to: "/products/crm",
          },
          {
            eyebrow: "Search Visibility",
            title: "Technical & Local SEO",
            description: "Capture sustained high-intent search queries alongside active sales outreach.",
            to: "/products/growth/seo",
          },
        ]}
      />

      <BookingModal isOpen={bookingOpen} onClose={() => setBookingOpen(false)} />
    </Layout>
  );
}
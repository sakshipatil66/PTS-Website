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
  Banknote,
  Building2,
  CheckCircle2,
  FileCheck2,
  Handshake,
  Landmark,
  Search,
  ShieldCheck,
  Target,
  TrendingUp,
  Users,
  WalletCards,
  Zap,
} from "lucide-react";

const services = [
  {
    title: "Office Renting Assistance",
    category: "Commercial Space",
    icon: Building2,
    description:
      "Commercial office search and leasing coordination calibrated around location access, team footprint, and rental budget.",
    features: [
      "Micro-market location & transit evaluation",
      "Lease clause & escalation negotiation",
      "Floorplate & fit-out feasibility checks",
      "Zoning and commercial compliance review",
    ],
    image: MEDIA_PHOTOS.office.ctaTower,
  },
  {
    title: "Loan Consultation & Eligibility",
    category: "Funding Readiness",
    icon: WalletCards,
    description:
      "Credit profile assessment and financial structuring to maximize sanction probability across commercial lenders.",
    features: [
      "Balance sheet & cash-flow readiness review",
      "Debt-to-income ratio optimization",
      "Complete KYC & financial file preparation",
      "Pre-approval comparison across lenders",
    ],
    image: MEDIA_PHOTOS.services.consulting,
  },
  {
    title: "Bank & Finance Partner Referrals",
    category: "Lender Network",
    icon: Landmark,
    description:
      "Direct introductions to institutional banking desks for competitive interest rates and expedited underwriting.",
    features: [
      "Multi-bank rate & tenure benchmarking",
      "Sector-matched commercial loan options",
      "Relationship manager desk coordination",
      "Transparent processing fee evaluation",
    ],
    image: MEDIA_PHOTOS.services.loans,
  },
  {
    title: "Financial Planning & Strategy",
    category: "Expansion Advisory",
    icon: TrendingUp,
    description:
      "Practical capital structuring for office expansion, lease-vs-buy analysis, and long-term liquidity protection.",
    features: [
      "5-year occupancy & EMI cash modeling",
      "Tax efficiency & depreciation alignment",
      "Debt restructuring & balance optimization",
      "Downside risk & buffer planning",
    ],
    image: MEDIA_PHOTOS.portfolio.boardroom,
  },
];

const processSteps = [
  {
    step: "01",
    title: "Needs & Capital Audit",
    description:
      "Define headcount space specs, preferred commercial corridors, and borrowing parameters.",
    icon: Users,
  },
  {
    step: "02",
    title: "Space & Lender Shortlist",
    description:
      "Match verified commercial properties and pre-vetted financing institutions.",
    icon: Search,
  },
  {
    step: "03",
    title: "Legal & Credit Due Diligence",
    description:
      "Coordinate title checks, compliance documents, and financial statements.",
    icon: FileCheck2,
  },
  {
    step: "04",
    title: "Terms Negotiation",
    description:
      "Refine rental deposits, lock-in clauses, interest spreads, and sanction conditions.",
    icon: Handshake,
  },
  {
    step: "05",
    title: "Closure & Handover",
    description:
      "Execute agreements, disbursement follow-ups, and smooth facility move-in.",
    icon: CheckCircle2,
  },
];

const advantages = [
  {
    title: "Commercial Lease Negotiation",
    description:
      "Experienced representation on fit-out windows, escalations, and deposit terms.",
    icon: Handshake,
  },
  {
    title: "Direct Owner & Bank Network",
    description:
      "Coordinated introductions to commercial landlords, developers, and institutional credit desks.",
    icon: Users,
  },
  {
    title: "Streamlined Space Discovery",
    description:
      "Pre-screened listings eliminate non-compliant buildings and dead-end site visits.",
    icon: Zap,
  },
  {
    title: "Optimized Borrowing Costs",
    description:
      "Compare multiple term sheets side-by-side before locking interest commitments.",
    icon: Banknote,
  },
  {
    title: "Risk & Title Mitigation",
    description:
      "Structured documentation verification lowers avoidable legal and title surprises.",
    icon: ShieldCheck,
  },
  {
    title: "Single-Desk Coordination",
    description:
      "Property discovery, valuation, and financing logistics handled under one roof.",
    icon: Target,
  },
];

const resultsMetrics = [
  "Accelerated commercial office shortlisting and structured lease negotiation",
  "Side-by-side term benchmarking across 8+ banking institutions",
  "Pre-submission documentation checks reducing credit query turnaround",
  "Structured lease-vs-buy ROI comparison prior to capital commitment",
];

const performanceBars = [
  { metric: "Target Shortlist Turnaround", value: "2x Faster", width: "78%" },
  { metric: "Criteria Fit Screening", value: "Multi-Point", width: "92%" },
  { metric: "Documentation Checklist Hygiene", value: "Structured", width: "95%" },
  { metric: "Title & Clause Pre-Review", value: "Standard", width: "90%" },
];

const bankingPartners = [
  "HDFC Bank",
  "ICICI Bank",
  "State Bank of India",
  "Axis Bank",
  "Kotak Mahindra Bank",
  "IndusInd Bank",
  "Yes Bank",
  "IDFC First Bank",
];

const pricingPlans = [
  {
    name: "Basic Assistance",
    price: "₹19,999",
    bestFor: "Startups & Small Offices",
    description:
      "Focused advisory for teams leasing their first commercial suite or assessing loan readiness.",
    features: [
      "Curated commercial space shortlist",
      "Preliminary loan eligibility review",
      "Document checklist preparation",
      "30-day advisory window",
    ],
  },
  {
    name: "Professional Package",
    price: "₹49,999",
    bestFor: "Growing Organizations",
    popular: true,
    description:
      "Complete space sourcing, multi-bank financing referrals, and lease negotiation support.",
    features: [
      "Multi-location space shortlisting",
      "Loan application packaging & filing",
      "Partner bank term-sheet comparisons",
      "Commercial lease negotiation support",
      "90-day dedicated coordination",
    ],
  },
  {
    name: "Enterprise Solution",
    price: "₹99,999",
    bestFor: "Multi-Site & Large Teams",
    description:
      "End-to-end commercial real estate expansion and structured debt advisory for larger footprints.",
    features: [
      "Full expansion project management",
      "Financial & cash-flow occupancy modeling",
      "Dedicated relationship lead",
      "Compliance & legal coordination",
      "180-day full-lifecycle support",
    ],
  },
];

export default function RealEstate() {
  const [bookingOpen, setBookingOpen] = useState(false);

  return (
    <Layout>
      <SeoHead
        title="Real Estate & Loan Assistance | Pawar Technology Services"
        description="Commercial office leasing, business loan consultation, partner bank referrals, and expansion advisory by Pawar Technology Services in Pune."
        path="/business/real-estate"
      />

      <SubpageHero
        variant="split"
        eyebrow="Commercial Expansion & Finance"
        title="Real Estate &"
        accentTitle="Loan Assistance."
        description="Secure the right commercial workspace and structured business financing with single-desk coordination from shortlisting to final closure."
        image={MEDIA_PHOTOS.services.realEstate}
        imageAlt="Commercial corporate real estate towers"
        breadcrumbs={[
          { label: "Home", to: "/" },
          { label: "Services", to: "/services" },
          { label: "Real Estate & Loans" },
        ]}
        actions={
          <>
            <button
              type="button"
              onClick={() => setBookingOpen(true)}
              className="pts-btn-cyan"
            >
              <span>Discuss Space &amp; Credit</span>
              <ArrowRight className="h-4 w-4" />
            </button>
            <Link
              to="/business/loan-support"
              className="pts-btn-secondary-dark"
            >
              Dedicated Loan Desk
            </Link>
          </>
        }
        rightSlot={
          <div className="grid grid-cols-1 gap-4 text-left sm:grid-cols-3">
            <div>
              <p className="font-mono text-lg font-bold text-[#35E6FF] tabular-nums">8+ Banks</p>
              <p className="text-xs text-[#C7D2DE]">Lending Partners</p>
            </div>
            <div>
              <p className="font-mono text-lg font-bold text-white tabular-nums">5-Step</p>
              <p className="text-xs text-[#35E6FF]">Due Diligence</p>
            </div>
            <div>
              <p className="font-mono text-lg font-bold text-[#35E6FF] tabular-nums">End-to-End</p>
              <p className="text-xs text-[#C7D2DE]">Lease &amp; Credit</p>
            </div>
          </div>
        }
      />

      {/* Core Services — Ivory Editorial */}
      <section
        id="real-estate-services"
        className="scroll-mt-24 bg-ivory-editorial pts-section overflow-x-clip text-[#07111F]"
      >
        <div className="pts-container">
          <SectionIndexRail
            chapter="01"
            label="Advisory Practice"
            theme="light"
            rightLabel="Workspace & Capital"
          />

          <SectionHeader
            theme="light"
            eyebrow="Expansion Support"
            title="Commercial Space &"
            editorialAccent="Financing."
            description="Aligned advisory across workspace sourcing, credit readiness, and multi-bank referrals."
          />

          <StaggerGrid className="grid grid-cols-1 gap-7 lg:grid-cols-2">
            {services.map((service) => {
              const Icon = service.icon;
              const isGraphic = service.image.startsWith("/image/");
              return (
                <StaggerItem key={service.title}>
                  <SpotlightFrame
                    theme="light"
                    className="group pts-surface-light relative flex h-full flex-col overflow-hidden p-0 transition hover:-translate-y-1 hover:border-[#0077B6]"
                  >
                    <div className="pts-hairline-cyan absolute inset-x-0 top-0 z-10 h-px opacity-80" />
                    <div className="aspect-[16/10] overflow-hidden border-b border-[#D5DEE8] bg-[#FAFBFD]">
                      <img
                        src={service.image}
                        alt={service.title}
                        loading="lazy"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        className={`pts-img-crisp h-full w-full transition-transform duration-700 ${
                          isGraphic
                            ? "object-contain p-2 group-hover:scale-[1.02]"
                            : "object-cover object-center group-hover:scale-[1.03]"
                        }`}
                      />
                    </div>
                    <div className="flex flex-1 flex-col p-6 sm:p-7">
                      <div className="flex items-center gap-3">
                        <div className="grid h-10 w-10 place-items-center rounded-xl bg-[#071525] text-[#35E6FF]">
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
                      <button
                        type="button"
                        onClick={() => setBookingOpen(true)}
                        className="pts-btn-primary mt-6 min-h-[44px] w-full"
                      >
                        <span>Schedule Consultation</span>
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

      {/* Process & Advantages — Charcoal Atelier Dark */}
      <section className="bg-charcoal-atelier pts-section relative overflow-x-clip border-y border-[#14283D] text-white">
        <AmbientCyanField intensity="subtle" />
        <div className="pts-container relative z-10">
          <SectionIndexRail
            chapter="02"
            label="Delivery Workflow"
            theme="dark"
            rightLabel="Closing Discipline"
          />

          <SectionHeader
            theme="dark"
            eyebrow="Execution Roadmap"
            title="Five-Step"
            editorialAccent="Closing Discipline."
          />

          <StaggerGrid className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-5">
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

          <StaggerGrid className="mt-20 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {advantages.map((item) => {
              const Icon = item.icon;
              return (
                <StaggerItem key={item.title}>
                  <article className="pts-glass-dark relative h-full p-6 transition hover:border-[#00D9FF]/50">
                    <div className="grid h-11 w-11 place-items-center rounded-xl border border-[#1E3A5F] bg-[#071525] text-[#35E6FF]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="mt-4 font-display text-lg font-bold text-white">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-[#C7D2DE]">
                      {item.description}
                    </p>
                  </article>
                </StaggerItem>
              );
            })}
          </StaggerGrid>
        </div>
      </section>

      {/* Telemetry & Banking Network — Ivory Editorial */}
      <section className="bg-ivory-editorial overflow-x-clip pts-section text-[#07111F]">
        <div className="pts-container">
          <SectionIndexRail
            chapter="03"
            label="Lending Network"
            theme="light"
            rightLabel="Banking Partners"
          />

          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <RevealBlock direction="left" className="lg:col-span-6">
              <SectionHeader
                theme="light"
                eyebrow="Measurable Clarity"
                title="Expansion Decisions Backed by"
                editorialAccent="Insight."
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

              <div className="mt-8">
                <p className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#0077B6]">
                  Institutional Lending Network
                </p>
                <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {bankingPartners.map((partner) => (
                    <div
                      key={partner}
                      className="flex items-center justify-center rounded-xl border border-[#D5DEE8] bg-white px-3 py-3 text-center text-xs font-bold text-[#07111F]"
                    >
                      {partner}
                    </div>
                  ))}
                </div>
              </div>
            </RevealBlock>

            <RevealBlock direction="right" delay={0.08} className="space-y-6 lg:col-span-6">
              <ImageReveal
                src={MEDIA_PHOTOS.services.loans}
                alt="PTS commercial property advisory and project finance consultation suite"
                aspectClassName="aspect-[16/10] w-full"
                kenBurns
                className="rounded-2xl border border-[#D5DEE8] bg-[#040A13]"
              />

              <div className="pts-surface-light relative bg-white p-6">
                <div className="pts-hairline-cyan absolute inset-x-0 top-0 h-px opacity-80" />
                <h3 className="font-display text-lg font-bold text-[#07111F]">
                  Illustrative Advisory Standards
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

      {/* Advisory Packages — Obsidian Cinema Dark */}
      <section className="bg-obsidian-cinema pts-section relative overflow-x-clip border-y border-[#14283D] text-white">
        <AmbientCyanField intensity="subtle" />
        <div className="pts-container relative z-10">
          <SectionIndexRail
            chapter="04"
            label="Commercial Packages"
            theme="dark"
            rightLabel="Support Scopes"
          />

          <SectionHeader
            theme="dark"
            eyebrow="Advisory Retainers"
            title="Select the Right"
            editorialAccent="Support Scope."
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
                        Recommended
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
                    <span>Select {plan.name}</span>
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
            rightLabel="Expansion Desk"
          />

          <RevealBlock className="mx-auto max-w-4xl text-center">
            <div className="mx-auto mb-4 flex items-center justify-center gap-3">
              <span className="h-px w-8 bg-gradient-to-r from-[#0077B6] to-[#00D9FF]" />
              <p className="pts-eyebrow text-[#0077B6]">
                Expansion Desk
              </p>
              <span className="h-px w-8 bg-gradient-to-r from-[#00D9FF] to-[#0077B6]" />
            </div>
            <h2 className="pts-section-title mt-3 text-[#07111F]">
              Planning Your Next Office or{" "}
              <span className="font-editorial font-normal italic text-[#0077B6]">
                Capital Facility?
              </span>
            </h2>
            <p className="pts-lead mx-auto mt-4 text-[#475569]">
              Speak with our Pune commercial expansion team to review workspace options and lending structures together.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3.5">
              <MagneticButton
                onClick={() => setBookingOpen(true)}
                className="pts-btn-primary min-h-[44px]"
              >
                <span>Book Consultation</span>
                <ArrowRight className="h-4 w-4" />
              </MagneticButton>
              <a
                href="tel:+919096649556"
                className="pts-btn-secondary-light min-h-[44px]"
              >
                Call +91 90966 49556
              </a>
            </div>
          </RevealBlock>
        </div>
      </section>

      <RelatedSolutionsBand
        theme="dark"
        chapter="06"
        railLabel="Expansion Advisory"
        title="Connected Advisory for"
        accentTitle="Growing Businesses"
        items={[
          {
            eyebrow: "Banking & Credit",
            title: "Dedicated Loan Support Practice",
            description: "Explore structured working capital, LAP, and project finance readiness advisory.",
            to: "/business/loan-support",
          },
          {
            eyebrow: "Entity Setup",
            title: "Company Registration & Compliance",
            description: "Form Private Limited, LLP, or Proprietorship entities aligned with banking standards.",
            to: "/business/company-registration",
          },
          {
            eyebrow: "Sector Blueprints",
            title: "Real Estate Industry Stack",
            description: "See how PTS builds property portals, CRM lead flows, and WhatsApp pipelines for developers.",
            to: "/industries",
          },
        ]}
      />

      <BookingModal isOpen={bookingOpen} onClose={() => setBookingOpen(false)} />
    </Layout>
  );
}
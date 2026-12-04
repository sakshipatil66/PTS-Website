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
  Award,
  CalendarDays,
  CheckCircle2,
  Clock3,
  FileText,
  Search,
  ShieldCheck,
  Target,
  UserCheck,
  Users,
  WalletCards,
} from "lucide-react";

const services = [
  {
    title: "Job Description & Role Framing",
    category: "Attract Talent",
    icon: FileText,
    description:
      "Clear, search-optimized role briefs calibrated with market compensation benchmarks and core technical criteria.",
    features: [
      "ATS & job-board keyword tuning",
      "Clear role scope & KPI expectations",
      "Salary band market benchmarking",
      "Brand-aligned employer messaging",
    ],
    image: MEDIA_PHOTOS.services.consulting,
  },
  {
    title: "Candidate Sourcing & Screening",
    category: "Quality Pipeline",
    icon: Search,
    description:
      "Targeted outreach and structured preliminary vetting so your managers interview only qualified finalists.",
    features: [
      "Multi-board & passive network sourcing",
      "Structured resume & portfolio triage",
      "Preliminary screening interviews",
      "Reference & background verification",
    ],
    image: MEDIA_PHOTOS.services.hiring,
  },
  {
    title: "Interview Coordination",
    category: "Faster Turnaround",
    icon: CalendarDays,
    description:
      "Seamless multi-round scheduling, technical assessment tracking, and timely candidate communication.",
    features: [
      "Panel & candidate slot coordination",
      "Structured scorecard collection",
      "Technical assignment follow-ups",
      "Drop-off prevention check-ins",
    ],
    image: MEDIA_PHOTOS.office.contactBriefing,
  },
  {
    title: "Offer & Onboarding Support",
    category: "Successful Joining",
    icon: Award,
    description:
      "Compensation alignment, offer letter execution, and 90-day post-joining integration check-ins.",
    features: [
      "Compensation & counter-offer support",
      "Formal offer & documentation review",
      "Pre-joining engagement touchpoints",
      "90-day retention & replacement shield",
    ],
    image: MEDIA_PHOTOS.about.brightOffice,
  },
];

const processSteps = [
  {
    step: "01",
    title: "Role Calibration",
    description:
      "Align on must-have skills, team dynamics, compensation band, and hiring timeline.",
    icon: Target,
  },
  {
    step: "02",
    title: "Targeted Sourcing",
    description:
      "Activate active job boards, curated databases, and passive candidate outreach.",
    icon: Search,
  },
  {
    step: "03",
    title: "Screening & Vetting",
    description:
      "Evaluate technical depth, communication, notice period, and culture fit.",
    icon: CheckCircle2,
  },
  {
    step: "04",
    title: "Interview Logistics",
    description:
      "Coordinate panels, technical tasks, and timely candidate feedback loops.",
    icon: CalendarDays,
  },
  {
    step: "05",
    title: "Offer & Joining",
    description:
      "Manage offer acceptance, documentation, and early onboarding stability.",
    icon: Award,
  },
];

const advantages = [
  {
    title: "5% CTC Success-Fee Model",
    description:
      "Pay only 5% of annual CTC upon successful candidate joining—zero upfront retainer charges.",
    icon: WalletCards,
  },
  {
    title: "40% Faster Hiring Velocity",
    description:
      "Dedicated screening eliminates unqualified resumes before they reach engineering or department leads.",
    icon: Clock3,
  },
  {
    title: "90-Day Replacement Guarantee",
    description:
      "Every successful placement is backed by a 90-day replacement safeguard for peace of mind.",
    icon: ShieldCheck,
  },
  {
    title: "Curated Talent Network",
    description:
      "Tap into active and passive candidates across IT engineering, operations, sales, and corporate roles.",
    icon: Users,
  },
  {
    title: "Dedicated Hiring Partner",
    description:
      "Work with one recruitment specialist who learns your company culture and bar.",
    icon: UserCheck,
  },
  {
    title: "Zero Upfront Commitment",
    description:
      "Initiate searches with zero initial fees and only pay when a vetted hire joins your team.",
    icon: Target,
  },
];

export default function SupportHiring() {
  const [bookingOpen, setBookingOpen] = useState(false);

  return (
    <Layout>
      <SeoHead
        title="Smart Hiring Support | Pawar Technology Services"
        description="End-to-end recruitment support with a transparent 5% CTC success-fee model and 90-day replacement guarantee by Pawar Technology Services."
        path="/business/support-hiring"
      />

      <SubpageHero
        variant="split"
        eyebrow="Talent Acquisition Desk"
        title="Smart Hiring"
        accentTitle="Support."
        description="Simplify hiring from job scoping and candidate screening to offer closure—on a transparent 5% CTC success-fee model with zero upfront retainer."
        image={MEDIA_PHOTOS.services.hiring}
        imageAlt="Candidate evaluation and hiring interview panel"
        breadcrumbs={[
          { label: "Home", to: "/" },
          { label: "Services", to: "/services" },
          { label: "Hiring Support" },
        ]}
        actions={
          <>
            <button
              type="button"
              onClick={() => setBookingOpen(true)}
              className="pts-btn-cyan"
            >
              <span>Start Hiring Now</span>
              <ArrowRight className="h-4 w-4" />
            </button>
            <a
              href="#hiring-services"
              className="pts-btn-secondary-dark"
            >
              Explore Workflow
            </a>
          </>
        }
        rightSlot={
          <div className="grid grid-cols-1 gap-4 text-left sm:grid-cols-3">
            <div>
              <p className="font-mono text-lg font-bold text-[#35E6FF] tabular-nums">5% CTC</p>
              <p className="text-xs text-[#C5D0DC]">Success Fee Only</p>
            </div>
            <div>
              <p className="font-mono text-lg font-bold text-white tabular-nums">90 Days</p>
              <p className="text-xs text-[#35E6FF]">Replacement Shield</p>
            </div>
            <div>
              <p className="font-mono text-lg font-bold text-[#35E6FF] tabular-nums">₹0</p>
              <p className="text-xs text-[#C5D0DC]">Upfront Retainer</p>
            </div>
          </div>
        }
      />

      {/* Recruitment Services — Ivory Editorial */}
      <section
        id="hiring-services"
        className="scroll-mt-24 bg-ivory-editorial pts-section overflow-x-clip text-[#07111F]"
      >
        <div className="pts-container">
          <SectionIndexRail
            chapter="01"
            label="Talent Practice"
            theme="light"
            rightLabel="5% CTC Success Fee"
          />

          <SectionHeader
            theme="light"
            eyebrow="End-to-End Recruitment"
            title="Comprehensive Hiring"
            editorialAccent="Support."
            description="Structured recruitment execution designed to protect manager hours and raise candidate quality."
          />

          <StaggerGrid className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4">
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
                    </div>
                  </SpotlightFrame>
                </StaggerItem>
              );
            })}
          </StaggerGrid>
        </div>
      </section>

      {/* 5-Step Workflow & Advantages — Charcoal Atelier Dark */}
      <section className="bg-charcoal-atelier pts-section relative overflow-x-clip border-y border-[#14283D] text-white">
        <AmbientCyanField intensity="subtle" />
        <div className="pts-container relative z-10">
          <SectionIndexRail
            chapter="02"
            label="Hiring Workflow"
            theme="dark"
            rightLabel="Five-Step Cadence"
          />

          <SectionHeader
            theme="dark"
            eyebrow="Recruitment Journey"
            title="Five-Step"
            editorialAccent="Hiring Cadence."
            description="Keep open requisitions moving efficiently with full visibility at every candidate milestone."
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

          <div className="mt-20">
            <SectionHeader
              theme="dark"
              eyebrow="Commercial Model"
              title="Hiring Built Around"
              editorialAccent="Measured Results."
            />

            <StaggerGrid className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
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
        </div>
      </section>

      {/* Bottom CTA — Ivory Editorial */}
      <section className="bg-ivory-editorial pts-section overflow-x-clip text-[#07111F]">
        <div className="pts-container">
          <SectionIndexRail
            chapter="03"
            label="Next Step"
            theme="light"
            rightLabel="5% CTC Model"
          />

          <RevealBlock className="mx-auto max-w-4xl text-center">
            <div className="mx-auto mb-4 flex items-center justify-center gap-3">
              <span className="h-px w-8 bg-gradient-to-r from-[#0077B6] to-[#00D9FF]" />
              <p className="pts-eyebrow text-[#0077B6]">
                Scale Your Team
              </p>
              <span className="h-px w-8 bg-gradient-to-r from-[#00D9FF] to-[#0077B6]" />
            </div>
            <h2 className="pts-section-title mt-3 text-[#07111F]">
              Ready to Fill Critical Roles{" "}
              <span className="font-editorial font-normal italic text-[#0077B6]">
                Faster?
              </span>
            </h2>
            <p className="pts-lead mx-auto mt-4 text-[#475569]">
              Share your open job descriptions and target joining timeline—pay only 5% CTC when your chosen candidate joins.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3.5">
              <MagneticButton
                onClick={() => setBookingOpen(true)}
                className="pts-btn-primary min-h-[44px]"
              >
                <span>Submit Hiring Brief</span>
                <ArrowRight className="h-4 w-4" />
              </MagneticButton>
              <Link
                to="/services/hr-service"
                className="pts-btn-secondary-light min-h-[44px]"
              >
                Explore HR Advisory
              </Link>
            </div>
          </RevealBlock>
        </div>
      </section>

      <RelatedSolutionsBand
        theme="dark"
        chapter="04"
        railLabel="People & Operations"
        title="Support Every Stage of"
        accentTitle="Team Growth"
        items={[
          {
            eyebrow: "HR Advisory",
            title: "Strategic HR & Policy Operations",
            description: "Establish compliant employee handbooks, onboarding workflows, and appraisal clarity.",
            to: "/services/hr-service",
          },
          {
            eyebrow: "Learning Suite",
            title: "PTS LMS Training Platform",
            description: "Train and certify newly hired cohorts using structured modules inside PTS LMS.",
            to: "/products/lms",
          },
          {
            eyebrow: "Join PTS",
            title: "Explore Open Roles at PTS",
            description: "View engineering, design, and growth career opportunities in our Pune team.",
            to: "/careers",
          },
        ]}
      />

      <BookingModal isOpen={bookingOpen} onClose={() => setBookingOpen(false)} />
    </Layout>
  );
}
import { useState } from "react";
import { Link } from "react-router-dom";
import Layout from "@/components/Layout";
import SeoHead from "@/components/common/SeoHead";
import SubpageHero from "@/components/common/SubpageHero";
import RelatedSolutionsBand from "@/components/common/RelatedSolutionsBand";
import {
  AmbientCyanField,
  ImageReveal,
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
  BarChart3,
  CheckCircle2,
  ClipboardCheck,
  FileText,
  ShieldCheck,
  TrendingUp,
  UserCheck,
  Users,
} from "lucide-react";

const hrServices = [
  {
    icon: Users,
    title: "Recruitment & Talent Acquisition",
    description:
      "End-to-end role scoping, technical & commercial candidate sourcing, and structured interview pipelines.",
  },
  {
    icon: TrendingUp,
    title: "Employee Training & Development",
    description:
      "Onboarding playbooks, role readiness workshops, and continuous upskilling frameworks.",
  },
  {
    icon: BarChart3,
    title: "Performance Management Systems",
    description:
      "Clear KPI matrices, quarterly review cadences, and measurable accountability frameworks.",
  },
  {
    icon: FileText,
    title: "HR Policy & Documentation",
    description:
      "Appointment letters, employee handbooks, leave policies, and statutory documentation kits.",
  },
  {
    icon: ClipboardCheck,
    title: "Payroll & Attendance Workflows",
    description:
      "Structured payroll coordination, leave reconciliation, and compliance-ready salary records.",
  },
  {
    icon: ShieldCheck,
    title: "Compliance & Workplace Governance",
    description:
      "Process alignment with Indian labour regulations, NDA templates, and confidential records.",
  },
];

const outcomes = [
  "Streamlined hiring workflows from JD drafting to offer acceptance",
  "Higher retention through clear onboarding and structured expectations",
  "Compliant documentation tailored for startups and growing SMBs",
  "Data-backed headcount planning aligned with delivery capacity",
  "Unified branding across candidate touchpoints and employee kits",
  "Cost-effective advisory without full-time internal HR overhead",
];

const HRServiceDetail = () => {
  const [bookingOpen, setBookingOpen] = useState(false);

  return (
    <Layout>
      <SeoHead
        title="HR & People Operations Services | Pawar Technology Services"
        description="Strategic recruitment, HR policy documentation, onboarding workflows, and people operations advisory by Pawar Technology Services in Pune."
        path="/services/hr-service"
      />

      <SubpageHero
        variant="split"
        eyebrow="People & Organization"
        title="Strategic HR &"
        accentTitle="People Operations."
        description="Build, structure, and retain reliable teams with practical hiring workflows, clear HR policies, and onboarding systems designed for growing businesses."
        image={MEDIA_PHOTOS.services.hiring}
        imageAlt="HR consultation and structured hiring interview"
        breadcrumbs={[
          { label: "Home", to: "/" },
          { label: "Services", to: "/services" },
          { label: "HR Services" },
        ]}
        actions={
          <>
            <button
              type="button"
              onClick={() => setBookingOpen(true)}
              className="pts-btn-cyan"
            >
              <span>Schedule HR Consultation</span>
              <ArrowRight className="h-4 w-4" />
            </button>
            <Link
              to="/business/support-hiring"
              className="pts-btn-secondary-dark"
            >
              Explore Hiring Support
            </Link>
          </>
        }
        rightSlot={
          <div className="grid grid-cols-1 gap-4 text-left sm:grid-cols-3">
            <div>
              <p className="font-mono text-lg font-bold tabular-nums text-[#35E6FF]">90 Days</p>
              <p className="text-xs text-[#C7D2DE]">Replacement Cover</p>
            </div>
            <div>
              <p className="font-mono text-lg font-bold tabular-nums text-white">4-Stage</p>
              <p className="text-xs text-[#35E6FF]">Screening Rigor</p>
            </div>
            <div>
              <p className="font-mono text-lg font-bold tabular-nums text-[#35E6FF]">100%</p>
              <p className="text-xs text-[#C7D2DE]">Policy Ready</p>
            </div>
          </div>
        }
      />

      {/* Core HR Solutions — Ivory Editorial */}
      <section className="bg-ivory-editorial pts-section overflow-x-clip text-[#07111F]">
        <div className="pts-container">
          <SectionIndexRail
            chapter="01"
            label="People Operations"
            theme="light"
            rightLabel="6 People Pillars"
          />

          <SectionHeader
            theme="light"
            eyebrow="Practice Scope"
            title="Complete HR Infrastructure for"
            editorialAccent="Modern Teams."
            description="Practical systems that help founders transition from ad-hoc hiring to repeatable people management."
          />

          <StaggerGrid className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {hrServices.map((item) => {
              const Icon = item.icon;
              return (
                <StaggerItem key={item.title}>
                  <SpotlightFrame
                    theme="light"
                    className="pts-surface-light relative h-full p-7 transition hover:-translate-y-1 hover:border-[#0077B6]"
                  >
                    <div className="pts-hairline-cyan absolute inset-x-0 top-0 h-px opacity-80" />
                    <div className="grid h-12 w-12 place-items-center rounded-xl bg-[#071525] text-[#35E6FF]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="pts-card-title mt-5 text-[#07111F]">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-6 text-[#475569]">
                      {item.description}
                    </p>
                  </SpotlightFrame>
                </StaggerItem>
              );
            })}
          </StaggerGrid>
        </div>
      </section>

      {/* Strategic Value & Outcomes — Charcoal Atelier Dark */}
      <section className="pts-section bg-charcoal-atelier relative overflow-x-clip border-y border-[#14283D] text-white">
        <AmbientCyanField intensity="subtle" />
        <div className="pts-container relative z-10">
          <SectionIndexRail
            chapter="02"
            label="Workforce Governance"
            theme="dark"
            rightLabel="Governance & Retention"
          />

          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <RevealBlock direction="left" className="lg:col-span-6">
              <ImageReveal
                src={MEDIA_PHOTOS.about.ptsTeamGroup}
                alt="Pawar Technology Services collaborative office team"
                aspectClassName="aspect-[12/5] w-full"
                overlayClassName="hidden"
                className="rounded-2xl border border-[#1E3A5F] bg-[#040A13] shadow-[0_24px_60px_rgba(2,6,14,0.65)]"
              />
            </RevealBlock>

            <RevealBlock direction="right" className="lg:col-span-6">
              <SectionHeader
                theme="dark"
                eyebrow="Operational Impact"
                title="Built Around"
                editorialAccent="Accountable Teams."
                description="Whether you are hiring your first five specialists or formalizing policies across 50 employees, every framework prioritizes clarity."
              />

              <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                {outcomes.map((outcome) => (
                  <div
                    key={outcome}
                    className="pts-glass-dark flex items-start gap-2.5 p-4 text-sm text-[#F7F9FC]"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#00D9FF]" />
                    <span>{outcome}</span>
                  </div>
                ))}
              </div>

              <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
                {[
                  { icon: UserCheck, label: "Vetted Talent" },
                  { icon: TrendingUp, label: "Higher Retention" },
                  { icon: Award, label: "Structured KPIs" },
                  { icon: ShieldCheck, label: "Full Compliance" },
                ].map((badge) => {
                  const Icon = badge.icon;
                  return (
                    <div
                      key={badge.label}
                      className="pts-glass-dark p-3.5 text-center transition hover:border-[#00D9FF]/70"
                    >
                      <Icon className="mx-auto h-5 w-5 text-[#35E6FF]" />
                      <p className="mt-2 text-xs font-semibold text-white">{badge.label}</p>
                    </div>
                  );
                })}
              </div>
            </RevealBlock>
          </div>
        </div>
      </section>

      {/* Ivory Editorial Closing CTA */}
      <section className="bg-ivory-editorial pts-section relative overflow-x-clip text-[#07111F]">
        <div className="pts-container relative z-10">
          <SectionIndexRail
            chapter="03"
            label="Next Step"
            theme="light"
            rightLabel="People Advisory"
          />
          <RevealBlock className="mx-auto max-w-4xl text-center">
            <div className="mx-auto mb-4 flex items-center justify-center gap-3">
              <span className="h-px w-8 bg-gradient-to-r from-[#0077B6] to-[#00D9FF]" />
              <p className="pts-eyebrow text-[#0077B6]">
                Partner With PTS People Operations
              </p>
              <span className="h-px w-8 bg-gradient-to-r from-[#00D9FF] to-[#0077B6]" />
            </div>
            <h2 className="pts-section-title mt-3 text-[#07111F]">
              Ready to Strengthen Your{" "}
              <span className="font-editorial font-normal italic text-[#0077B6]">
                HR Foundation?
              </span>
            </h2>
            <p className="pts-lead mx-auto mt-4 text-[#475569]">
              Book a consultation with our Pune advisory desk to review recruitment goals, documentation kits, and onboarding timelines.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3.5">
              <button
                type="button"
                onClick={() => setBookingOpen(true)}
                className="pts-btn-cyan min-h-[44px]"
              >
                <span>Book HR Consultation</span>
                <ArrowRight className="h-4 w-4" />
              </button>
              <Link
                to="/contact"
                className="pts-btn-secondary-light min-h-[44px]"
              >
                Contact Advisory Desk
              </Link>
            </div>
          </RevealBlock>
        </div>
      </section>

      <RelatedSolutionsBand
        theme="dark"
        chapter="04"
        railLabel="Talent & Compliance"
        title="Pair People Operations With"
        accentTitle="PTS Services"
        items={[
          {
            eyebrow: "Recruitment Desk",
            title: "Hiring Support Practice",
            description: "Source, screen, and schedule vetted technical and commercial hires at 5% CTC.",
            to: "/business/support-hiring",
          },
          {
            eyebrow: "Staff Training",
            title: "PTS LMS Platform",
            description: "Deliver structured compliance SOPs and onboarding tracks to every new hire.",
            to: "/products/lms",
          },
          {
            eyebrow: "Entity Setup",
            title: "Company Registration",
            description: "Establish Private Limited, LLP, or Proprietorship compliance cleanly from day one.",
            to: "/business/company-registration",
          },
        ]}
      />

      <BookingModal isOpen={bookingOpen} onClose={() => setBookingOpen(false)} />
    </Layout>
  );
};

export default HRServiceDetail;

import { useState } from "react";
import { Link } from "react-router-dom";
import Layout from "@/components/Layout";
import SeoHead from "@/components/common/SeoHead";
import SubpageHero from "@/components/common/SubpageHero";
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
  Briefcase,
  CheckCircle2,
  FileText,
  Star,
  Target,
  TrendingUp,
  Users,
} from "lucide-react";

const services = [
  {
    icon: FileText,
    title: "ATS-Optimized Executive Resumes",
    description:
      "Clear hierarchy, measurable achievement framing, and clean keyword structure tailored to modern hiring filters.",
  },
  {
    icon: Users,
    title: "LinkedIn Profile Architecture",
    description:
      "Headline positioning, founder/executive narrative summaries, and recruiter-searchable capability tags.",
  },
  {
    icon: Briefcase,
    title: "Targeted Cover & Pitch Letters",
    description:
      "Structured outreach briefs tailored for senior leadership roles, advisory seats, or partner applications.",
  },
  {
    icon: Award,
    title: "Interview & Career Positioning",
    description:
      "1-on-1 mock positioning reviews and portfolio storytelling guidance from experienced hiring managers.",
  },
];

const outcomes = [
  "ATS-compliant formatting designed for technical and management roles",
  "Cohesive visual alignment across CV, LinkedIn, and personal decks",
  "Clear quantification of delivery impact and leadership milestones",
  "Fast turnaround with iterative collaborative review rounds",
];

const ResumeServices = () => {
  const [bookingOpen, setBookingOpen] = useState(false);

  return (
    <Layout>
      <SeoHead
        title="Executive Resume & Career Positioning | Pawar Technology Services"
        description="ATS-ready resumes, LinkedIn profile architecture, and founder/executive career positioning by Pawar Technology Services."
        path="/products/startup/resume-services"
      />

      <SubpageHero
        variant="split"
        eyebrow="Career & Executive Positioning"
        title="Executive Resume &"
        accentTitle="Profile Studio."
        description="Structured ATS-optimized resumes, cohesive LinkedIn profiles, and portfolio narratives built to represent senior technologists, operators, and graduates clearly."
        image={MEDIA_PHOTOS.services.hiring}
        imageAlt="Executive career review and hiring interview"
        breadcrumbs={[
          { label: "Home", to: "/" },
          { label: "Products", to: "/products" },
          { label: "Resume Services" },
        ]}
        actions={
          <>
            <button
              type="button"
              onClick={() => setBookingOpen(true)}
              className="pts-btn-cyan"
            >
              <span>Request Resume Review</span>
              <ArrowRight className="h-4 w-4" />
            </button>
            <Link
              to="/careers"
              className="pts-btn-secondary-dark"
            >
              Explore PTS Careers
            </Link>
          </>
        }
      />

      {/* Core Offerings — Ivory Editorial */}
      <section className="bg-ivory-editorial pts-section overflow-x-clip text-[#07111F]">
        <div className="pts-container">
          <SectionIndexRail
            chapter="01"
            label="Studio Services"
            theme="light"
            rightLabel="ATS & Executive Narrative"
          />

          <SectionHeader
            theme="light"
            eyebrow="Studio Services"
            title="Compelling Career"
            editorialAccent="Documentation."
            description="From engineering specialists to business executives, every document highlights concrete outcomes."
          />

          <StaggerGrid className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {services.map((service) => {
              const Icon = service.icon;
              return (
                <StaggerItem key={service.title}>
                  <SpotlightFrame
                    theme="light"
                    className="pts-surface-light relative h-full p-7 transition hover:-translate-y-1 hover:border-[#0077B6]"
                  >
                    <div className="pts-hairline-cyan absolute inset-x-0 top-0 h-px opacity-80" />
                    <div className="grid h-12 w-12 place-items-center rounded-xl bg-[#071525] text-[#35E6FF]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="pts-card-title mt-5 text-[#07111F]">
                      {service.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-6 text-[#475569]">
                      {service.description}
                    </p>
                  </SpotlightFrame>
                </StaggerItem>
              );
            })}
          </StaggerGrid>
        </div>
      </section>

      {/* Positioning Impact — White */}
      <section className="pts-section overflow-x-clip bg-white text-[#07111F]">
        <div className="pts-container">
          <SectionIndexRail
            chapter="02"
            label="Positioning Impact"
            theme="light"
          />

          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <RevealBlock direction="left" className="lg:col-span-6">
              <ImageReveal
                src={MEDIA_PHOTOS.office.careersHub}
                alt="Collaborative office career session"
                aspectClassName="aspect-[16/10] w-full"
                kenBurns
                className="rounded-2xl border border-[#D5DEE8]"
              />
            </RevealBlock>

            <RevealBlock direction="right" className="lg:col-span-6">
              <SectionHeader
                theme="light"
                eyebrow="Why Structured Profiles Matter"
                title="Stand Out in"
                editorialAccent="Competitive Searches."
              />

              <div className="space-y-3">
                {outcomes.map((item) => (
                  <div
                    key={item}
                    className="flex items-start gap-3 rounded-xl border border-[#D5DEE8] bg-[#FAFBFD] p-4 text-sm text-[#07111F]"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0077B6]" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3 sm:gap-4">
                {[
                  { icon: Target, label: "ATS Scannable" },
                  { icon: TrendingUp, label: "Outcome Framed" },
                  { icon: Star, label: "Executive Tone" },
                ].map((badge) => {
                  const Icon = badge.icon;
                  return (
                    <div
                      key={badge.label}
                      className="pts-surface-light p-4 text-center transition hover:border-[#0077B6]"
                    >
                      <Icon className="mx-auto h-5 w-5 text-[#0077B6]" />
                      <p className="mt-2 text-xs font-bold text-[#07111F]">{badge.label}</p>
                    </div>
                  );
                })}
              </div>
            </RevealBlock>
          </div>
        </div>
      </section>

      {/* Obsidian Cinema CTA */}
      <section className="bg-obsidian-cinema pts-section relative overflow-x-clip border-t border-[#14283D] text-white">
        <AmbientCyanField intensity="subtle" />
        <RevealBlock className="pts-container relative z-10 max-w-4xl text-center">
          <div className="mx-auto mb-4 flex items-center justify-center gap-3">
            <span className="h-px w-8 bg-gradient-to-r from-[#00D9FF] to-[#35E6FF]" />
            <p className="pts-eyebrow text-[#00D9FF]">
              1-on-1 Positioning Review
            </p>
            <span className="h-px w-8 bg-gradient-to-r from-[#35E6FF] to-[#00D9FF]" />
          </div>
          <h2 className="pts-section-title mt-3 text-white">
            Ready to Upgrade Your{" "}
            <span className="font-editorial font-normal italic text-[#35E6FF]">
              Professional Profile?
            </span>
          </h2>
          <p className="pts-lead mx-auto mt-4 max-w-2xl text-[#C7D2DE]">
            Book a consultation with our career positioning advisors to audit your current resume and LinkedIn footprint.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3.5">
            <button
              type="button"
              onClick={() => setBookingOpen(true)}
              className="pts-btn-cyan min-h-[44px]"
            >
              <span>Schedule Profile Consultation</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </RevealBlock>
      </section>

      <BookingModal isOpen={bookingOpen} onClose={() => setBookingOpen(false)} />
    </Layout>
  );
};

export default ResumeServices;

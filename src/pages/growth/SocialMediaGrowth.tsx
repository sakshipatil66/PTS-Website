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
  CheckCircle2,
  Heart,
  MessageCircle,
  Share2,
  TrendingUp,
  Users,
} from "lucide-react";

const platforms = [
  {
    icon: Share2,
    title: "LinkedIn Executive Presence",
    description:
      "B2B authority building, founder positioning, and structured thought leadership targeting enterprise decision-makers.",
  },
  {
    icon: Heart,
    title: "Instagram Brand Storytelling",
    description:
      "High-craft visual reels, product showcases, and cohesive grid direction built for recall and direct inquiries.",
  },
  {
    icon: Users,
    title: "Facebook Community & Ads",
    description:
      "Targeted regional awareness campaigns and customer community engagement with measurable conversion tracking.",
  },
  {
    icon: MessageCircle,
    title: "Real-Time Engagement & Response",
    description:
      "Consistent publishing calendars, comment moderation, and rapid DM triage that turn attention into conversations.",
  },
];

const results = [
  "Consistent multi-channel follower and reach expansion",
  "Higher organic engagement from authentic visual storytelling",
  "Direct referral traffic routed to high-converting landing pages",
  "Lead capture funnels integrated into social bio and ad flows",
  "Unified visual voice across every brand touchpoint",
];

const growthProcess = [
  {
    step: "01",
    title: "Channel Audit",
    description:
      "Benchmark current profiles, audience demographics, and competitor positioning.",
  },
  {
    step: "02",
    title: "Editorial Strategy",
    description:
      "Define content pillars, platform cadence, and tone tailored to your buyers.",
  },
  {
    step: "03",
    title: "Creative Production",
    description:
      "Design carousels, short-form video scripts, and branded visual assets.",
  },
  {
    step: "04",
    title: "Performance Scaling",
    description:
      "Track saves, shares, clicks, and lead volume to double down on winners.",
  },
];

const SocialMediaGrowth = () => {
  const [bookingOpen, setBookingOpen] = useState(false);

  return (
    <Layout>
      <SeoHead
        title="Social Media Growth | Pawar Technology Services"
        description="Multi-platform social media strategy, LinkedIn B2B branding, Instagram creative direction, and engagement optimization by Pawar Technology Services."
        path="/products/growth/social-media"
      />

      <SubpageHero
        variant="split"
        tone="indigo"
        eyebrow="Social Brand Engine"
        title="Social Media"
        accentTitle="Growth."
        description="Amplify brand recall across LinkedIn, Instagram, and Meta with editorial creative systems that turn engagement into qualified inquiries."
        image={MEDIA_PHOTOS.services.branding}
        imageAlt="Creative direction and social media campaign planning"
        imageCaption="Social Brand Engine · LinkedIn & Meta"
        breadcrumbs={[
          { label: "Home", to: "/" },
          { label: "Products", to: "/products" },
          { label: "Social Media Growth" },
        ]}
        actions={
          <>
            <button
              type="button"
              onClick={() => setBookingOpen(true)}
              className="pts-btn-cyan"
            >
              <span>Plan Your Social Strategy</span>
              <ArrowRight className="h-4 w-4" />
            </button>
            <Link
              to="/business/digital-marketing"
              className="pts-btn-secondary-dark"
            >
              Full Digital Marketing
            </Link>
          </>
        }
        rightSlot={
          <div className="grid grid-cols-1 gap-4 text-left sm:grid-cols-3">
            <div>
              <p className="font-mono text-lg font-bold text-[#35E6FF] tabular-nums">4+</p>
              <p className="text-xs text-[#C7D2DE]">Core Platforms</p>
            </div>
            <div>
              <p className="font-mono text-lg font-bold text-white tabular-nums">100%</p>
              <p className="text-xs text-[#35E6FF]">Brand Consistent</p>
            </div>
            <div>
              <p className="font-mono text-lg font-bold text-[#35E6FF] tabular-nums">360°</p>
              <p className="text-xs text-[#C7D2DE]">Creative + Paid</p>
            </div>
          </div>
        }
      />

      {/* Platform Services — Ivory Editorial */}
      <section className="bg-ivory-editorial pts-section overflow-x-clip text-[#07111F]">
        <div className="pts-container">
          <SectionIndexRail
            chapter="01"
            label="Social Playbooks"
            theme="light"
            rightLabel="LinkedIn · Instagram · Meta"
          />

          <SectionHeader
            theme="light"
            eyebrow="Channel Execution"
            title="Multi-Platform Growth"
            editorialAccent="Strategy."
            description="Tailored creative formats and audience playbooks built for how each social network actually drives attention."
          />

          <StaggerGrid className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {platforms.map((platform) => {
              const Icon = platform.icon;
              return (
                <StaggerItem key={platform.title}>
                  <SpotlightFrame
                    theme="light"
                    className="pts-surface-light relative h-full p-7 transition hover:-translate-y-1 hover:border-[#0077B6]"
                  >
                    <div className="pts-hairline-cyan absolute inset-x-0 top-0 h-px opacity-80" />
                    <div className="grid h-12 w-12 place-items-center rounded-xl bg-[#071525] text-[#35E6FF]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="pts-card-title mt-5 text-[#07111F]">
                      {platform.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-6 text-[#475569]">
                      {platform.description}
                    </p>
                  </SpotlightFrame>
                </StaggerItem>
              );
            })}
          </StaggerGrid>
        </div>
      </section>

      {/* Results & Process — Charcoal Atelier Dark */}
      <section className="bg-charcoal-atelier pts-section relative overflow-x-clip border-y border-[#14283D] text-white">
        <AmbientCyanField intensity="subtle" />
        <div className="pts-container relative z-10">
          <SectionIndexRail
            chapter="02"
            label="Conversion Rhythm"
            theme="dark"
            rightLabel="Attention to Pipeline"
          />

          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <RevealBlock direction="left" className="lg:col-span-6">
              <SectionHeader
                theme="dark"
                eyebrow="Measurable Impact"
                title="Attention Built to"
                editorialAccent="Convert."
              />

              <div className="space-y-3.5">
                {results.map((result) => (
                  <div
                    key={result}
                    className="pts-glass-dark flex items-start gap-3 p-4 text-sm text-[#F7F9FC]"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#00D9FF]" />
                    <span>{result}</span>
                  </div>
                ))}
              </div>

              <div className="mt-7">
                <button
                  type="button"
                  onClick={() => setBookingOpen(true)}
                  className="pts-btn-cyan min-h-[44px]"
                >
                  <span>Grow Your Brand Presence</span>
                  <TrendingUp className="h-4 w-4" />
                </button>
              </div>
            </RevealBlock>

            <RevealBlock direction="right" className="lg:col-span-6">
              <ImageReveal
                src={MEDIA_PHOTOS.office.careersHub}
                alt="Social creative studio collaboration team"
                aspectClassName="aspect-[16/10] w-full"
                kenBurns
                className="rounded-2xl border border-[#1E3A5F] shadow-[0_24px_60px_rgba(2,6,14,0.65)]"
              />
            </RevealBlock>
          </div>

          {/* 4-Step Execution Rhythm */}
          <div className="mt-20">
            <SectionHeader
              theme="dark"
              eyebrow="Workflow"
              title="Our Social Growth"
              editorialAccent="Process."
            />

            <StaggerGrid className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
              {growthProcess.map((item) => (
                <StaggerItem key={item.step}>
                  <div className="pts-glass-dark h-full p-6 transition hover:border-[#00D9FF]/70">
                    <p className="pts-eyebrow text-[#00D9FF] tabular-nums">
                      STEP {item.step}
                    </p>
                    <h3 className="pts-card-title mt-3 text-white">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-[#C7D2DE]">
                      {item.description}
                    </p>
                  </div>
                </StaggerItem>
              ))}
            </StaggerGrid>
          </div>
        </div>
      </section>

      {/* Bottom CTA — Ivory Editorial */}
      <section className="bg-ivory-editorial pts-section relative overflow-x-clip text-[#07111F]">
        <div className="pts-container relative z-10">
          <SectionIndexRail
            chapter="03"
            label="Next Step"
            theme="light"
            rightLabel="Editorial & Paid Social"
          />
          <RevealBlock className="mx-auto max-w-4xl text-center">
            <div className="mx-auto mb-4 flex items-center justify-center gap-3">
              <span className="h-px w-8 bg-gradient-to-r from-[#0077B6] to-[#00D9FF]" />
              <p className="pts-eyebrow text-[#0077B6]">
                Editorial &amp; Paid Social
              </p>
              <span className="h-px w-8 bg-gradient-to-r from-[#00D9FF] to-[#0077B6]" />
            </div>
            <h2 className="pts-section-title mt-3 text-[#07111F]">
              Ready to Build a Recognizable{" "}
              <span className="font-editorial font-normal italic text-[#0077B6]">
                Brand Online?
              </span>
            </h2>
            <p className="pts-lead mx-auto mt-4 max-w-2xl text-[#475569]">
              Connect with our Pune digital team to structure a monthly content and campaign calendar aligned to your sales targets.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3.5">
              <button
                type="button"
                onClick={() => setBookingOpen(true)}
                className="pts-btn-cyan min-h-[44px]"
              >
                <span>Start Growing Today</span>
                <ArrowRight className="h-4 w-4" />
              </button>
              <Link
                to="/contact"
                className="pts-btn-secondary-light min-h-[44px]"
              >
                Contact Marketing Desk
              </Link>
            </div>
          </RevealBlock>
        </div>
      </section>

      <BookingModal isOpen={bookingOpen} onClose={() => setBookingOpen(false)} />
    </Layout>
  );
};

export default SocialMediaGrowth;

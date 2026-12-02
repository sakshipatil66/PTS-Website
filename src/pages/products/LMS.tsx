import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Layout from "@/components/Layout";
import SeoHead from "@/components/common/SeoHead";
import SubpageHero from "@/components/common/SubpageHero";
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
import { MEDIA_PHOTOS } from "@/data/mediaAssets";
import RequestDemoModal from "@/components/RequestDemoModal";
import BookingModal from "@/components/BookingModal";
import {
  ArrowRight,
  Award,
  BarChart,
  BookOpen,
  CheckCircle2,
  GraduationCap,
  Play,
  Users,
} from "lucide-react";

const LMS = () => {
  const [demoOpen, setDemoOpen] = useState(false);
  const [bookingOpen, setBookingOpen] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const features = [
    {
      icon: BookOpen,
      title: "01. Course Authoring",
      description:
        "Structure multi-module curriculums with video lessons, PDF resources, assignments, and prerequisite rules.",
    },
    {
      icon: Play,
      title: "02. Adaptive Video Delivery",
      description:
        "High-definition adaptive bitrate video playback with bandwidth optimization and offline study modules.",
    },
    {
      icon: Users,
      title: "03. Role & Cohort Controls",
      description:
        "Granular permissions across administrators, instructors, batch coordinators, and individual learners.",
    },
    {
      icon: Award,
      title: "04. Assessments & Credentials",
      description:
        "Timed quizzes, automated grading rubrics, and verifiable digital completion certificates.",
    },
    {
      icon: BarChart,
      title: "05. Cohort Analytics",
      description:
        "Track attendance, lesson drop-offs, assessment distributions, and completion rates in real time.",
    },
    {
      icon: GraduationCap,
      title: "06. Branded White-Label UI",
      description:
        "Deploy under your institutional domain with custom typography, regional languages, and branded certificates.",
    },
  ];

  const benefits = [
    "Reduce institutional training delivery costs by up to 60%",
    "Scale smoothly from single batches to enterprise cohorts",
    "Achieve up to 75% higher learner engagement",
    "Track attendance and assessment mastery in real time",
    "Mobile-responsive web experience across every screen",
    "Multi-language UI support for regional audiences",
  ];

  const pricingPlans = [
    {
      name: "Starter",
      price: "₹2,00,000",
      description: "Tailored for coaching academies & growing institutions",
      features: [
        "Up to 500 active learners",
        "10GB managed media storage",
        "Core cohort analytics",
        "Dedicated email support",
        "Responsive mobile web portal",
      ],
    },
    {
      name: "Professional",
      price: "₹5,00,000",
      description: "Ideal for universities & corporate training teams",
      features: [
        "Up to 2,000 active learners",
        "50GB managed media storage",
        "Advanced cohort & quiz telemetry",
        "Priority SLA support",
        "Custom domain & branding",
        "REST API & webhook access",
      ],
      popular: true,
    },
    {
      name: "Enterprise",
      price: "Custom",
      description: "Built for multi-campus & high-volume organizations",
      features: [
        "Unlimited active seats",
        "Custom cloud or private VPC storage",
        "SSO & HRMS/ERP integrations",
        "24/7 dedicated engineering support",
        "Full white-label source licensing",
        "On-premise or private cloud deployment",
      ],
    },
  ];

  return (
    <Layout>
      <SeoHead
        title="Learning Management System (LMS) | Pawar Technology Services (PTS)"
        description="Enterprise LMS platform for educational institutions and corporate L&D teams with adaptive streaming, automated assessments, and cohort analytics."
        path="/products/lms"
      />
      <SubpageHero
        variant="split"
        eyebrow="Learning Management System"
        title="Deliver Structured Learning at"
        accentTitle="Enterprise Scale"
        description="Purpose-built LMS infrastructure for educational institutions and corporate L&D departments—combining adaptive media streaming, automated assessments, and live cohort tracking."
        image={MEDIA_PHOTOS.products.lmsPreview}
        imageAlt="PTS Learning Management System platform interface"
        breadcrumbs={[
          { label: "Home", to: "/" },
          { label: "Products", to: "/products" },
          { label: "LMS" },
        ]}
        actions={
          <>
            <MagneticButton>
              <button
                type="button"
                onClick={() => setDemoOpen(true)}
                className="pts-btn-cyan"
              >
                <span>Request Live Demo</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </MagneticButton>
            <a href="#lms-pricing" className="pts-btn-secondary-dark">
              View Licensing Plans
            </a>
          </>
        }
        rightSlot={
          <div className="grid grid-cols-1 gap-4 text-left sm:grid-cols-3">
            <div>
              <p className="font-mono text-lg font-bold text-white tabular-nums">10,000+</p>
              <p className="text-xs text-[#C7D2DE]">Active Learners</p>
            </div>
            <div>
              <p className="font-mono text-lg font-bold text-[#35E6FF] tabular-nums">95%</p>
              <p className="text-xs text-[#C7D2DE]">Completion Rate</p>
            </div>
            <div>
              <p className="font-mono text-lg font-bold text-[#35E6FF] tabular-nums">98%</p>
              <p className="text-xs text-[#C7D2DE]">Satisfaction Score</p>
            </div>
          </div>
        }
      />

      {/* Chapter 01: Core Features — Ivory Editorial */}
      <section className="pts-section bg-ivory-editorial relative overflow-x-clip border-b border-[#D5DEE8]">
        <div className="bg-ivory-grid pointer-events-none absolute inset-0 opacity-60" />
        <div className="pts-container relative z-10">
          <SectionIndexRail
            chapter="01"
            label="Platform Capabilities"
            theme="light"
            rightLabel="6 Institutional Modules"
          />

          <SectionHeader
            theme="light"
            eyebrow="Platform Capabilities"
            title="Built for Instructors,"
            editorialAccent="Learners & Admins"
            description="Every module focuses on friction-free course administration and verifiable student outcomes."
          />

          <StaggerGrid className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => {
              const Icon = feature.icon;
              return (
                <StaggerItem key={feature.title}>
                  <SpotlightFrame
                    theme="light"
                    className="h-full rounded-2xl border border-[#D5DEE8] bg-white p-7 shadow-[0_14px_36px_rgba(4,10,19,0.05)] transition-all hover:border-[#0077B6]/60"
                  >
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#1E3A5F] bg-[#071525] text-[#35E6FF]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="pts-card-title mt-5 text-[#07111F]">
                      {feature.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-6 text-[#475569]">
                      {feature.description}
                    </p>
                  </SpotlightFrame>
                </StaggerItem>
              );
            })}
          </StaggerGrid>
        </div>
      </section>

      {/* Chapter 02: Benefits & Metrics — Obsidian Cinema */}
      <section className="pts-section bg-obsidian-cinema relative overflow-x-clip border-b border-[#14283D] text-white">
        <AmbientCyanField intensity="subtle" />
        <div className="pts-container relative z-10">
          <SectionIndexRail
            chapter="02"
            label="Measured Cohort Performance"
            theme="dark"
            rightLabel="Production Telemetry"
          />

          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
            <RevealBlock direction="left">
              <p className="pts-eyebrow text-[#00D9FF]">Measured Performance</p>
              <h2 className="pts-section-title mt-3 text-white">
                Why Institutions Adopt{" "}
                <span className="font-editorial italic font-normal text-[#35E6FF]">
                  PTS LMS
                </span>
              </h2>
              <div className="mt-8 space-y-4">
                {benefits.map((benefit) => (
                  <div key={benefit} className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#00D9FF]" />
                    <span className="text-sm leading-6 text-[#C7D2DE]/90 sm:text-base">
                      {benefit}
                    </span>
                  </div>
                ))}
              </div>
            </RevealBlock>

            <RevealBlock direction="right" className="pts-glass-dark overflow-hidden rounded-2xl">
              <div className="pts-hairline-cyan h-[2px] w-full" />
              <div className="p-8">
                <h3 className="pts-subsection-title text-white">
                  Platform Telemetry Benchmarks
                </h3>
                <p className="mt-1.5 text-xs text-[#35E6FF]">
                  Observed across deployed academic and corporate training cohorts
                </p>
                <div className="mt-7 space-y-6">
                  {[
                    {
                      label: "Course Completion",
                      value: "95%",
                      width: "95%",
                      color: "bg-gradient-to-r from-[#0077B6] to-[#00D9FF]",
                    },
                    {
                      label: "Learner Engagement",
                      value: "88%",
                      width: "88%",
                      color: "bg-gradient-to-r from-[#3478F6] to-[#35E6FF]",
                    },
                    {
                      label: "Mobile Browser Usage",
                      value: "72%",
                      width: "72%",
                      color: "bg-[#00D9FF]",
                    },
                  ].map((metric) => (
                    <div key={metric.label}>
                      <div className="mb-2 flex justify-between text-sm">
                        <span className="text-[#C7D2DE]/85">{metric.label}</span>
                        <span className="font-mono font-bold text-white tabular-nums">
                          {metric.value}
                        </span>
                      </div>
                      <div className="h-1.5 w-full overflow-hidden rounded-sm bg-[#071525]">
                        <div
                          className={`h-1.5 rounded-sm ${metric.color}`}
                          style={{ width: metric.width }}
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

      {/* Chapter 03: Licensing Plans — Ivory Editorial */}
      <section
        id="lms-pricing"
        className="pts-section bg-ivory-editorial scroll-mt-24 overflow-x-clip border-b border-[#D5DEE8]"
      >
        <div className="pts-container">
          <SectionIndexRail
            chapter="03"
            label="Licensing & Investment"
            theme="light"
            rightLabel="Flexible Cohort Tiers"
          />

          <SectionHeader
            theme="light"
            align="center"
            eyebrow="Licensing & Deployment"
            title="Flexible Plans for"
            editorialAccent="Every Cohort Size"
            description="One-time onboarding and setup packages with dedicated engineering customization."
          />

          <StaggerGrid className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            {pricingPlans.map((plan) => (
              <StaggerItem key={plan.name}>
                <div
                  className={`relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border p-8 ${
                    plan.popular
                      ? "bg-obsidian-cinema border-[#00D9FF]/70 text-white shadow-[0_24px_64px_rgba(7,21,37,0.34)]"
                      : "border-[#D5DEE8] bg-white text-[#07111F] shadow-[0_12px_32px_rgba(4,10,19,0.04)]"
                  }`}
                >
                {plan.popular && (
                  <div className="pts-hairline-cyan absolute inset-x-0 top-0 h-[2px]" />
                )}
                <div>
                  {plan.popular && (
                    <p className="mb-3 font-mono text-xs font-bold uppercase tracking-[0.14em] text-[#35E6FF]">
                      Recommended · Most Popular
                    </p>
                  )}
                  <h3 className="font-display text-2xl font-bold">{plan.name}</h3>
                  <p
                    className={`mt-2 text-sm ${
                      plan.popular ? "text-[#C7D2DE]/85" : "text-[#475569]"
                    }`}
                  >
                    {plan.description}
                  </p>
                  <div className="mt-5 font-mono text-4xl font-extrabold tabular-nums">
                    {plan.price}
                  </div>
                  {plan.price !== "Custom" && (
                    <p
                      className={`mt-1 text-xs ${
                        plan.popular ? "text-[#35E6FF]" : "text-[#0077B6]"
                      }`}
                    >
                      One-time setup &amp; configuration
                    </p>
                  )}

                  <ul className="mt-7 space-y-3 border-t border-current/10 pt-6">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2.5 text-sm">
                        <CheckCircle2
                          className={`mt-0.5 h-4 w-4 shrink-0 ${
                            plan.popular ? "text-[#00D9FF]" : "text-[#0077B6]"
                          }`}
                        />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => setDemoOpen(true)}
                  className={`mt-8 min-h-[44px] w-full ${
                    plan.popular
                      ? "pts-btn-cyan"
                      : "pts-btn-primary bg-[#071525] text-white hover:bg-[#0077B6]"
                  }`}
                >
                  {plan.price === "Custom" ? "Contact Sales" : "Schedule Demo"}
                </button>
                </div>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* Chapter 04: Bottom Action Banner — Obsidian Cinema */}
      <section className="pts-section-tight bg-obsidian-cinema relative overflow-x-clip border-t border-[#14283D] text-white">
        <AmbientCyanField intensity="subtle" />
        <div className="pts-container relative z-10">
          <SectionIndexRail
            chapter="04"
            label="Next Step"
            theme="dark"
            rightLabel="Institutional Rollout"
          />
          <RevealBlock className="mx-auto max-w-3xl text-center">
            <p className="pts-eyebrow text-[#00D9FF]">Custom Institutional Rollout</p>
            <h2 className="pts-subsection-title mt-3 text-white">
              Ready to Launch Your{" "}
              <span className="font-editorial italic font-normal text-[#35E6FF]">
                Training Platform?
              </span>
            </h2>
            <p className="pts-lead mx-auto mt-3 text-[#C7D2DE]">
              Speak directly with our Pune product architects to map custom roles, mobile access, and content migration.
            </p>
            <div className="mt-7 flex flex-wrap justify-center gap-3.5">
              <MagneticButton>
                <button
                  type="button"
                  onClick={() => setDemoOpen(true)}
                  className="pts-btn-cyan min-h-[44px]"
                >
                  <span>Request LMS Demo</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </MagneticButton>
              <button
                type="button"
                onClick={() => setBookingOpen(true)}
                className="pts-btn-secondary-dark min-h-[44px]"
              >
                Book Consultation
              </button>
              <Link
                to="/products"
                className="inline-flex min-h-[44px] items-center rounded-[10px] px-4 py-3 text-sm font-semibold text-[#C7D2DE] transition-colors hover:text-[#35E6FF]"
              >
                All Products
              </Link>
            </div>
          </RevealBlock>
        </div>
      </section>

      <RequestDemoModal
        isOpen={demoOpen}
        onClose={() => setDemoOpen(false)}
        defaultProduct="Learning Management System (LMS)"
      />
      <BookingModal
        isOpen={bookingOpen}
        onClose={() => setBookingOpen(false)}
        defaultService="Learning Management System (LMS)"
      />
    </Layout>
  );
};

export default LMS;

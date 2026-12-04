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
  Activity,
  ArrowRight,
  CheckCircle2,
  Cloud,
  Database,
  Globe,
  HardDrive,
  Lock,
  Server,
} from "lucide-react";

const cloudCapabilities = [
  {
    icon: Cloud,
    title: "AWS, GCP & Azure Architecture",
    description:
      "Multi-region VPC networking, compute right-sizing, and cost-controlled cloud foundations tailored to your workload.",
  },
  {
    icon: Server,
    title: "Zero-Downtime Migrations",
    description:
      "Phased transition from shared hosting or legacy VPS servers into resilient managed cloud environments.",
  },
  {
    icon: Database,
    title: "Managed Databases & Backups",
    description:
      "Automated point-in-time recovery, encrypted snapshots, and read-replica scaling for transactional systems.",
  },
  {
    icon: Activity,
    title: "Auto-Scaling & Load Balancing",
    description:
      "Elastic traffic handling across peak campaign windows and high-concurrency enterprise portals.",
  },
  {
    icon: HardDrive,
    title: "CDN & Media Edge Delivery",
    description:
      "Low-latency global asset caching and edge routing to boost Core Web Vitals and user speed.",
  },
  {
    icon: Lock,
    title: "IAM & Network Hardening",
    description:
      "Least-privilege access controls, secrets management, SSL/TLS enforcement, and firewall rules.",
  },
];

const CloudServices = () => {
  const [bookingOpen, setBookingOpen] = useState(false);

  return (
    <Layout>
      <SeoHead
        title="Cloud Infrastructure Services | Pawar Technology Services"
        description="Cloud architecture, zero-downtime migrations, high availability scaling, and managed cloud security by Pawar Technology Services in Pune."
        path="/it/cloud"
      />

      <SubpageHero
        variant="split"
        tone="indigo"
        eyebrow="IT & Cloud Infrastructure"
        title="Resilient Cloud"
        accentTitle="Architecture."
        description="Design, migrate, and operate high-availability AWS, Google Cloud, and hybrid workloads with predictable costs and audited security."
        image={MEDIA_PHOTOS.services.cloud}
        imageAlt="Enterprise cloud data center infrastructure"
        imageCaption="AWS · Google Cloud · Managed Databases"
        breadcrumbs={[
          { label: "Home", to: "/" },
          { label: "Services", to: "/services" },
          { label: "Cloud Services" },
        ]}
        actions={
          <>
            <button
              type="button"
              onClick={() => setBookingOpen(true)}
              className="pts-btn-cyan"
            >
              <span>Consult Cloud Architect</span>
              <ArrowRight className="h-4 w-4" />
            </button>
            <Link
              to="/it/devops"
              className="pts-btn-secondary-dark"
            >
              View DevOps Practice
            </Link>
          </>
        }
        rightSlot={
          <div className="grid grid-cols-1 gap-4 text-left sm:grid-cols-3">
            <div>
              <p className="font-mono text-lg font-bold text-[#35E6FF] tabular-nums">99.9%</p>
              <p className="text-xs text-[#C7D2DE]">Uptime SLA Target</p>
            </div>
            <div>
              <p className="font-mono text-lg font-bold text-white tabular-nums">3 Clouds</p>
              <p className="text-xs text-[#35E6FF]">AWS · GCP · Azure</p>
            </div>
            <div>
              <p className="font-mono text-lg font-bold text-[#35E6FF] tabular-nums">24/7</p>
              <p className="text-xs text-[#C7D2DE]">Monitoring Ready</p>
            </div>
          </div>
        }
      />

      {/* Core Cloud Capabilities — Ivory Editorial */}
      <section className="bg-ivory-editorial pts-section overflow-x-clip text-[#07111F]">
        <div className="pts-container">
          <SectionIndexRail
            chapter="01"
            label="Infrastructure Practice"
            theme="light"
            rightLabel="Multi-Cloud Practice"
          />

          <SectionHeader
            theme="light"
            eyebrow="Cloud Engineering"
            title="Built for High Uptime &"
            editorialAccent="Cost Discipline."
            description="Every infrastructure setup balances latency, security isolation, and transparent monthly cloud spend."
          />

          <StaggerGrid className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {cloudCapabilities.map((item) => {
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

      {/* Cloud Governance — Charcoal Atelier Dark */}
      <section className="bg-charcoal-atelier pts-section relative overflow-x-clip border-y border-[#14283D] text-white">
        <AmbientCyanField intensity="subtle" />
        <div className="pts-container relative z-10">
          <SectionIndexRail
            chapter="02"
            label="Cloud Governance"
            theme="dark"
            rightLabel="FinOps & Security"
          />

          <RevealBlock className="pts-glass-dark relative grid grid-cols-1 gap-10 p-8 sm:p-12 lg:grid-cols-2 lg:items-center">
            <div className="pts-hairline-cyan absolute inset-x-0 top-0 h-px opacity-80" />
            <div>
              <div className="flex items-center gap-3">
                <Globe className="h-5 w-5 text-[#00D9FF]" />
                <p className="pts-eyebrow text-[#00D9FF]">
                  Migration &amp; Optimization
                </p>
              </div>
              <h2 className="pts-subsection-title mt-3 text-white">
                Cut Idle Cloud Waste While Increasing{" "}
                <span className="font-editorial font-normal italic text-[#35E6FF]">
                  Reliability
                </span>
              </h2>
              <p className="mt-3 text-sm leading-7 text-[#C7D2DE] sm:text-base">
                Our cloud engineers audit existing compute instances, storage lifecycle rules, and database utilization to eliminate unnecessary bills while hardening uptime.
              </p>
            </div>

            <div className="space-y-3">
              {[
                "Full architecture diagramming and runbook handover",
                "Automated daily encrypted off-site snapshot policies",
                "Staging and production environment parity",
                "Real-time CPU, memory, and endpoint alerting",
              ].map((point) => (
                <div
                  key={point}
                  className="flex items-center gap-3 rounded-xl border border-[#1E3A5F] bg-[#071525] px-5 py-3.5 text-sm font-medium text-white"
                >
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#00D9FF]" />
                  <span>{point}</span>
                </div>
              ))}
            </div>
          </RevealBlock>
        </div>
      </section>

      {/* Bottom CTA — Ivory Editorial */}
      <section className="bg-ivory-editorial pts-section overflow-x-clip text-[#07111F]">
        <div className="pts-container">
          <SectionIndexRail
            chapter="03"
            label="Next Step"
            theme="light"
            rightLabel="Cloud Consultation"
          />

          <RevealBlock className="mx-auto max-w-4xl text-center">
            <div className="mx-auto mb-4 flex items-center justify-center gap-3">
              <span className="h-px w-8 bg-gradient-to-r from-[#0077B6] to-[#00D9FF]" />
              <p className="pts-eyebrow text-[#0077B6]">
                Cloud Readiness Review
              </p>
              <span className="h-px w-8 bg-gradient-to-r from-[#00D9FF] to-[#0077B6]" />
            </div>
            <h2 className="pts-section-title mt-3 text-[#07111F]">
              Planning a Migration or{" "}
              <span className="font-editorial font-normal italic text-[#0077B6]">
                New Cloud Deployment?
              </span>
            </h2>
            <p className="pts-lead mx-auto mt-4 max-w-2xl text-[#475569]">
              Speak with our Pune cloud and security engineers to size your infrastructure properly from day one.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3.5">
              <MagneticButton
                onClick={() => setBookingOpen(true)}
                className="pts-btn-primary min-h-[44px]"
              >
                <span>Schedule Cloud Consultation</span>
                <ArrowRight className="h-4 w-4" />
              </MagneticButton>
              <Link
                to="/contact"
                className="pts-btn-secondary-light min-h-[44px]"
              >
                Contact Engineering Desk
              </Link>
            </div>
          </RevealBlock>
        </div>
      </section>

      <RelatedSolutionsBand
        theme="dark"
        chapter="04"
        railLabel="IT Engineering Practices"
        title="Explore Sibling"
        accentTitle="Infrastructure Practices"
        items={[
          {
            eyebrow: "Release Automation",
            title: "DevOps & CI/CD Pipelines",
            description: "Automated test gates, containerized releases, and zero-downtime deployment workflows.",
            to: "/it/devops",
          },
          {
            eyebrow: "Security & QA",
            title: "Cybersecurity & OWASP Audits",
            description: "Application penetration testing, RBAC hardening, and API security assessments.",
            to: "/it/cybersecurity",
          },
          {
            eyebrow: "Full Architecture",
            title: "Production Technology Stack",
            description: "Inspect every framework, cloud runtime, and database engine backed by PTS.",
            to: "/tech-stack",
          },
        ]}
      />

      <BookingModal isOpen={bookingOpen} onClose={() => setBookingOpen(false)} />
    </Layout>
  );
};

export default CloudServices;
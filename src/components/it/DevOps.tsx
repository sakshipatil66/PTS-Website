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
  Container,
  GitBranch,
  Layers,
  ShieldCheck,
  Terminal,
  Workflow,
} from "lucide-react";

const devopsCapabilities = [
  {
    icon: GitBranch,
    title: "Automated CI/CD Pipelines",
    description:
      "GitHub Actions and GitLab workflows that test, lint, build, and deploy zero-downtime releases automatically.",
  },
  {
    icon: Container,
    title: "Docker & Container Orchestration",
    description:
      "Reproducible container builds for Node.js, Python, and microservices with predictable resource limits.",
  },
  {
    icon: Layers,
    title: "Infrastructure as Code (IaC)",
    description:
      "Version-controlled Terraform and cloud configuration scripts enabling repeatable environment provisioning.",
  },
  {
    icon: Activity,
    title: "Observability & Error Tracking",
    description:
      "Centralized application logging, latency telemetry, and instant incident alerts before users notice.",
  },
  {
    icon: ShieldCheck,
    title: "DevSecOps & Secret Hygiene",
    description:
      "Automated dependency vulnerability checks, container image scanning, and environment secret isolation.",
  },
  {
    icon: Workflow,
    title: "Release Rollbacks & Staging Gates",
    description:
      "Preview environments per pull request and instant one-click rollback safety for high-velocity engineering teams.",
  },
];

const DevOps = () => {
  const [bookingOpen, setBookingOpen] = useState(false);

  return (
    <Layout>
      <SeoHead
        title="DevOps & CI/CD Engineering | Pawar Technology Services"
        description="Automated CI/CD pipelines, Docker container orchestration, Infrastructure as Code, and observability engineering by Pawar Technology Services in Pune."
        path="/it/devops"
      />

      <SubpageHero
        variant="split"
        tone="cyan"
        eyebrow="IT & Release Engineering"
        title="Automated DevOps &"
        accentTitle="CI/CD Pipelines."
        description="Ship software faster and more reliably with automated testing gates, container orchestration, Infrastructure as Code, and proactive production monitoring."
        image={MEDIA_PHOTOS.services.devops}
        imageAlt="Server rack and DevOps automation infrastructure"
        imageCaption="CI/CD · Docker · Automated Observability"
        breadcrumbs={[
          { label: "Home", to: "/" },
          { label: "Services", to: "/services" },
          { label: "DevOps Engineering" },
        ]}
        actions={
          <>
            <button
              type="button"
              onClick={() => setBookingOpen(true)}
              className="pts-btn-cyan"
            >
              <span>Schedule DevOps Review</span>
              <ArrowRight className="h-4 w-4" />
            </button>
            <Link
              to="/it/cybersecurity"
              className="pts-btn-secondary-dark"
            >
              Security &amp; QA Audits
            </Link>
          </>
        }
        rightSlot={
          <div className="grid grid-cols-1 gap-4 text-left sm:grid-cols-3">
            <div>
              <p className="font-mono text-lg font-bold text-[#35E6FF] tabular-nums">10x</p>
              <p className="text-xs text-[#C7D2DE]">Deployment Speed</p>
            </div>
            <div>
              <p className="font-mono text-lg font-bold text-white tabular-nums">Zero</p>
              <p className="text-xs text-[#35E6FF]">Downtime Releases</p>
            </div>
            <div>
              <p className="font-mono text-lg font-bold text-[#35E6FF] tabular-nums">100%</p>
              <p className="text-xs text-[#C7D2DE]">Repeatable Builds</p>
            </div>
          </div>
        }
      />

      {/* Core DevOps Capabilities — Ivory Editorial */}
      <section className="bg-ivory-editorial pts-section overflow-x-clip text-[#07111F]">
        <div className="pts-container">
          <SectionIndexRail
            chapter="01"
            label="Release Engineering"
            theme="light"
            rightLabel="CI/CD & Containers"
          />

          <SectionHeader
            theme="light"
            eyebrow="Delivery Automation"
            title="Eliminate Fragile"
            editorialAccent="Manual Deployments."
            description="Standardize how code moves from pull request to production with automated verification."
          />

          <StaggerGrid className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {devopsCapabilities.map((item) => {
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

      {/* Toolchain & Pipeline Overview — Charcoal Atelier Dark */}
      <section className="bg-charcoal-atelier pts-section relative overflow-x-clip border-y border-[#14283D] text-white">
        <AmbientCyanField intensity="subtle" />
        <div className="pts-container relative z-10">
          <SectionIndexRail
            chapter="02"
            label="Pipeline Discipline"
            theme="dark"
            rightLabel="Immutable Releases"
          />

          <RevealBlock className="pts-glass-dark relative grid grid-cols-1 gap-10 p-8 sm:p-12 lg:grid-cols-2 lg:items-center">
            <div className="pts-hairline-cyan absolute inset-x-0 top-0 h-px opacity-80" />
            <div>
              <div className="flex items-center gap-3">
                <Terminal className="h-5 w-5 text-[#00D9FF]" />
                <p className="pts-eyebrow text-[#00D9FF]">
                  Pipeline Discipline
                </p>
              </div>
              <h2 className="pts-subsection-title mt-3 text-white">
                Predictable Releases Every{" "}
                <span className="font-editorial font-normal italic text-[#35E6FF]">
                  Single Sprint
                </span>
              </h2>
              <p className="mt-3 text-sm leading-7 text-[#C7D2DE] sm:text-base">
                From GitHub Actions workflows and Docker containers to automated SSL renewal and uptime alerting, we build release pipelines your team can trust.
              </p>
            </div>

            <div className="space-y-3">
              {[
                "Automated lint, TypeScript, and unit test gates on every commit",
                "Zero-SSH immutable deployments with rapid rollback snapshots",
                "Dockerized runtime parity across developer laptops and cloud VMs",
                "Clear runbooks and alerting connected to Slack or email",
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
            rightLabel="DevOps Review"
          />

          <RevealBlock className="mx-auto max-w-4xl text-center">
            <div className="mx-auto mb-4 flex items-center justify-center gap-3">
              <span className="h-px w-8 bg-gradient-to-r from-[#0077B6] to-[#00D9FF]" />
              <p className="pts-eyebrow text-[#0077B6]">
                Release Engineering
              </p>
              <span className="h-px w-8 bg-gradient-to-r from-[#00D9FF] to-[#0077B6]" />
            </div>
            <h2 className="pts-section-title mt-3 text-[#07111F]">
              Ready to Automate Your{" "}
              <span className="font-editorial font-normal italic text-[#0077B6]">
                Deployment Pipeline?
              </span>
            </h2>
            <p className="pts-lead mx-auto mt-4 max-w-2xl text-[#475569]">
              Meet with our Pune DevOps engineers to audit your current hosting workflow and build a clean CI/CD setup.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3.5">
              <MagneticButton
                onClick={() => setBookingOpen(true)}
                className="pts-btn-primary min-h-[44px]"
              >
                <span>Book DevOps Consultation</span>
                <ArrowRight className="h-4 w-4" />
              </MagneticButton>
              <Link
                to="/contact"
                className="pts-btn-secondary-light min-h-[44px]"
              >
                Contact Engineering Team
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
            eyebrow: "Cloud Architecture",
            title: "Cloud Infrastructure Practice",
            description: "High-availability AWS, GCP & Azure infrastructure with FinOps cost optimization.",
            to: "/it/cloud",
          },
          {
            eyebrow: "Security & QA",
            title: "Cybersecurity & OWASP Audits",
            description: "Application penetration testing, RBAC hardening, and API security assessments.",
            to: "/it/cybersecurity",
          },
          {
            eyebrow: "Custom Software",
            title: "Full-Stack Software Solutions",
            description: "See how our engineering team ships CRM, ERP, billing, and portal workloads.",
            to: "/business/software-development",
          },
        ]}
      />

      <BookingModal isOpen={bookingOpen} onClose={() => setBookingOpen(false)} />
    </Layout>
  );
};

export default DevOps;
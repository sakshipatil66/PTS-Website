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
import { ArrowRight, CheckCircle, TrendingUp, Globe, Target, BarChart3, Mail, PenTool } from "lucide-react";
import { MEDIA_PHOTOS } from "@/data/mediaAssets";

const DigitalMarketing = () => {
  const services = [
    {
      icon: Globe,
      title: "Social Media Marketing",
      description: "Build your brand presence across all major social platforms"
    },
    {
      icon: Target,
      title: "PPC Advertising",
      description: "Targeted ads that drive qualified traffic and conversions"
    },
    {
      icon: TrendingUp,
      title: "SEO Optimization",
      description: "Improve search rankings and organic visibility"
    },
    {
      icon: BarChart3,
      title: "Analytics & Reporting",
      description: "Data-driven insights to optimize your marketing ROI"
    },
    {
      icon: Mail,
      title: "Email Marketing",
      description: "Nurture leads and build lasting relationships with automated campaigns"
    },
    {
      icon: PenTool,
      title: "Content Strategy",
      description: "Create compelling content that attracts and engages your target audience"
    }
  ];

  const benefits = [
    "Strengthen brand visibility across search and social discovery channels",
    "Build consistent qualified lead pipelines with clear source attribution",
    "Improve landing page conversion clarity and prospect follow-up speed",
    "Nurture long-term customer relationships through structured content",
    "Establish a measurable competitive advantage in target markets"
  ];

  return (
    <Layout>
      <SeoHead
        title="Startup Digital Marketing | Pawar Technology Services"
        description="Full-funnel digital marketing, SEO, PPC, and content strategy built for early-stage and scaling startups."
        path="/products/startup/digital-marketing"
      />
      <SubpageHero
        variant="split"
        tone="electric"
        eyebrow="Startup Growth Program"
        title="Startup Digital"
        accentTitle="Marketing."
        description="Transform your startup with comprehensive digital marketing strategies that drive growth, build brand awareness, and convert prospects into loyal customers."
        image={MEDIA_PHOTOS.services.digitalMarketing}
        imageAlt="PTS Startup Digital Marketing & Campaign Analytics Studio"
        imageCaption="SEO · Paid Acquisition · Funnel Attribution"
        breadcrumbs={[
          { label: "Home", to: "/" },
          { label: "Startup Launchpad", to: "/services" },
          { label: "Digital Marketing" },
        ]}
        highlights={[
          { label: "Acquisition Channels", value: "SEO · Meta · Google" },
          { label: "Funnel Focus", value: "MQL & Pipeline Speed" },
          { label: "Reporting", value: "Monthly ROI Briefs" },
        ]}
        actions={
          <>
            <Link to="/appointment" className="pts-btn-cyan">
              <span>Start Your Campaign</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link to="/contact" className="pts-btn-secondary-dark">
              Request Growth Audit
            </Link>
          </>
        }
      />

      {/* Services Grid — Ivory Editorial */}
      <section className="pts-section bg-ivory-editorial relative overflow-x-clip border-b border-[#D5DEE8] text-[#07111F]">
        <div className="bg-ivory-grid pointer-events-none absolute inset-0 opacity-60" />
        <div className="pts-container relative z-10">
          <SectionIndexRail
            chapter="01"
            label="Growth Channels"
            theme="light"
            rightLabel="6 Startup Levers"
          />
          <SectionHeader
            theme="light"
            align="center"
            eyebrow="Acquisition Levers"
            title="Our Digital Marketing"
            editorialAccent="Services"
            description="Comprehensive digital solutions tailored for startups"
          />

          <StaggerGrid className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
            {services.map((service) => (
              <StaggerItem key={service.title}>
                <SpotlightFrame
                  theme="light"
                  className="pts-surface-light relative h-full bg-white p-7 transition hover:-translate-y-1 hover:border-[#0077B6]"
                >
                  <div className="pts-hairline-cyan absolute inset-x-0 top-0 h-px opacity-80" />
                  <div className="grid h-12 w-12 place-items-center rounded-xl bg-[#071525] text-[#35E6FF]">
                    <service.icon className="h-5 w-5" />
                  </div>
                  <h3 className="pts-card-title mt-5 text-[#07111F]">{service.title}</h3>
                  <p className="mt-2.5 text-sm leading-6 text-[#475569]">{service.description}</p>
                </SpotlightFrame>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* Benefits Section — Obsidian Cinema */}
      <section className="pts-section bg-obsidian-cinema relative overflow-x-clip border-b border-[#14283D] text-white">
        <AmbientCyanField intensity="subtle" />
        <div className="pts-container relative z-10">
          <SectionIndexRail
            chapter="02"
            label="Measured Impact"
            theme="dark"
            rightLabel="Conversion Growth"
          />
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-12">
            <RevealBlock direction="left">
              <p className="pts-eyebrow text-[#00D9FF]">Why Partner With PTS</p>
              <h2 className="pts-section-title mt-3 mb-6 text-[#F7F9FC]">
                Why Choose Our{" "}
                <span className="font-editorial font-normal italic text-[#35E6FF]">
                  Digital Marketing?
                </span>
              </h2>
              <div className="space-y-4">
                {benefits.map((benefit, index) => (
                  <div key={index} className="pts-glass-dark flex items-start gap-3 p-4 text-sm text-[#F7F9FC]">
                    <CheckCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#00D9FF]" />
                    <span>{benefit}</span>
                  </div>
                ))}
              </div>
              <Link
                to="/appointment"
                className="pts-btn-cyan mt-8 min-h-[44px]"
              >
                <span>Start Your Campaign</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </RevealBlock>
            <RevealBlock direction="right">
              <ImageReveal
                src={MEDIA_PHOTOS.services.digitalMarketing}
                alt="PTS Digital Marketing Analytics and Campaign Studio"
                aspectClassName="aspect-[16/10] w-full"
                kenBurns
                className="rounded-xl border border-[#1E3A5F] bg-[#0B1930] shadow-[0_24px_60px_rgba(2,6,14,0.65)]"
              />
            </RevealBlock>
          </div>
        </div>
      </section>

      {/* CTA Section — Ivory Editorial */}
      <section className="pts-section bg-ivory-editorial relative overflow-x-clip text-[#07111F]">
        <RevealBlock className="pts-container relative z-10 text-center">
          <p className="pts-eyebrow text-[#0077B6]">Growth Strategy Workshop</p>
          <h2 className="pts-section-title mt-3 mb-4 text-[#07111F]">
            Ready to Transform{" "}
            <span className="font-editorial font-normal italic text-[#0077B6]">
              Your Marketing?
            </span>
          </h2>
          <p className="pts-lead mx-auto mb-8 max-w-2xl text-[#475569]">
            Let&apos;s create a digital marketing strategy that drives real results for your startup.
          </p>
          <div className="flex flex-wrap justify-center gap-3.5">
            <Link
              to="/appointment"
              className="pts-btn-cyan min-h-[44px]"
            >
              <span>Get Free Marketing Audit</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/contact"
              className="pts-btn-secondary-light min-h-[44px]"
            >
              Contact Strategy Desk
            </Link>
          </div>
        </RevealBlock>
      </section>

      <RelatedSolutionsBand
        theme="dark"
        chapter="03"
        railLabel="Startup & Growth Programs"
        title="Next Steps for"
        accentTitle="Startup Scale"
        items={[
          {
            eyebrow: "Product Launch",
            title: "MVP Development Studio",
            description: "Ship lean, investor-ready MVPs paired with analytics and early user onboarding.",
            to: "/products/startup/mvp-development",
          },
          {
            eyebrow: "Growth Engines",
            title: "Qualified Lead Generation",
            description: "Turn campaign traffic into CRM-tracked pipeline calls with clear conversion paths.",
            to: "/products/growth/lead-generation",
          },
          {
            eyebrow: "Brand Authority",
            title: "Corporate Branding Practice",
            description: "Align landing pages, pitch decks, and product creative before scaling paid media.",
            to: "/business/branding",
          },
        ]}
      />
    </Layout>
  );
};

export default DigitalMarketing;
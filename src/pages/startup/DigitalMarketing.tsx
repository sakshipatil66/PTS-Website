import { Link } from "react-router-dom";
import Layout from "@/components/Layout";
import SeoHead from "@/components/common/SeoHead";
import SubpageHero from "@/components/common/SubpageHero";
import RelatedSolutionsBand from "@/components/common/RelatedSolutionsBand";
import {
  AmbientCyanField,
  ImageReveal,
  RevealBlock,
  SectionIndexRail,
  StaggerGrid,
  StaggerItem,
} from "@/components/common/MotionPrimitives";
import { Card, CardHeader, CardDescription, CardTitle } from "@/components/ui/card";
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

      {/* Services Grid */}
      <section className="pts-section relative overflow-x-clip bg-[#071525]">
        <div className="pts-container relative z-10">
          <SectionIndexRail
            chapter="01"
            label="Growth Channels"
            theme="dark"
            rightLabel="6 Startup Levers"
          />
          <RevealBlock className="mb-12 text-center sm:mb-16">
            <h2 className="pts-section-title mb-4 text-[#F7F9FC]">Our Digital Marketing Services</h2>
            <p className="pts-lead mx-auto text-[#C7D2DE]">
              Comprehensive digital solutions tailored for startups
            </p>
          </RevealBlock>

          <StaggerGrid className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
            {services.map((service, index) => (
              <StaggerItem key={index}>
                <Card className="pts-glass-dark h-full border-[#1E3A5F] bg-[#040A13]/90 transition-colors hover:border-[#00D9FF]/60">
                  <CardHeader>
                    <service.icon className="mb-4 h-9 w-9 text-[#00D9FF]" />
                    <CardTitle className="pts-card-title text-[#F7F9FC]">{service.title}</CardTitle>
                    <CardDescription className="text-sm text-[#C7D2DE]">{service.description}</CardDescription>
                  </CardHeader>
                </Card>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="pts-section bg-obsidian-cinema relative overflow-x-clip border-t border-[#14283D]">
        <div className="pts-container relative z-10">
          <SectionIndexRail
            chapter="02"
            label="Measured Impact"
            theme="dark"
            rightLabel="Conversion Growth"
          />
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-12">
            <RevealBlock direction="left">
              <h2 className="pts-section-title mb-6 text-[#F7F9FC]">Why Choose Our Digital Marketing?</h2>
              <div className="space-y-4">
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <CheckCircle className="h-5 w-5 shrink-0 text-[#00D9FF]" />
                    <span className="text-[#C7D2DE]">{benefit}</span>
                  </div>
                ))}
              </div>
              <Link
                to="/appointment"
                className="pts-btn-cyan mt-8 min-h-[44px]"
              >
                Start Your Campaign
              </Link>
            </RevealBlock>
            <RevealBlock direction="right">
              <ImageReveal
                src={MEDIA_PHOTOS.services.digitalMarketing}
                alt="PTS Digital Marketing Analytics and Campaign Studio"
                aspectClassName="aspect-[16/10] w-full"
                kenBurns
                className="rounded-xl border border-[#1E3A5F] bg-[#0B1930]"
              />
            </RevealBlock>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="pts-section relative overflow-x-clip border-t border-[#14283D] bg-[#071525]">
        <AmbientCyanField intensity="subtle" />
        <RevealBlock className="pts-container relative z-10 text-center">
          <h2 className="pts-section-title mb-4 text-[#F7F9FC]">Ready to Transform Your Marketing?</h2>
          <p className="pts-lead mx-auto mb-8 text-[#C7D2DE]">
            Let&apos;s create a digital marketing strategy that drives real results for your startup.
          </p>
          <Link
            to="/appointment"
            className="pts-btn-cyan min-h-[44px]"
          >
            Get Free Marketing Audit
          </Link>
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
            to: "/products/startup/mvp",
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
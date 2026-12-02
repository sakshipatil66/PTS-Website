import Layout from "@/components/Layout";
import SeoHead from "@/components/common/SeoHead";
import {
  AmbientCyanField,
  RevealBlock,
  SectionIndexRail,
  StaggerGrid,
  StaggerItem,
} from "@/components/common/MotionPrimitives";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle, Users, Globe, Zap, Mail, Bot, PenTool, TrendingUp, BarChart3 } from "lucide-react";
import { Link } from "react-router-dom";
import { MEDIA_PHOTOS } from "@/data/mediaAssets";

const DigitalMarketingServices = () => {
  const startupStrategies = [
    {
      icon: Globe,
      title: "Solutions – Strategy for Startups",
      description: "Lean but powerful – startups need marketing that's quick, smart, and impactful.",
      strategies: [
        "Craft a strong brand identity (logo, colors, tone of voice)",
        "Launch targeted organic campaigns (Instagram, LinkedIn)",
        "Focus on validation through testimonials, reviews, case studies"
      ],
      image: MEDIA_PHOTOS.services.branding
    },
    {
      icon: Mail,
      title: "Email Marketing – Strategy for Startups",
      description: "Low-cost, high-return. Use email to nurture and convert early leads.",
      strategies: [
        "Offer freebies or early access in exchange for emails",
        "Set up welcome flows, product updates, and onboarding",
        "Test subject lines and timing to increase open rates"
      ],
      image: MEDIA_PHOTOS.services.leadGen
    },
    {
      icon: Bot,
      title: "Marketing Automation – Strategy for Startups",
      description: "Smart automation to save time and boost consistency.",
      strategies: [
        "Use automated workflows to connect forms, CRMs, and email tools",
        "Schedule consistent social publishing across channels",
        "Set up lead scoring for high-interest user prioritization"
      ],
      image: MEDIA_PHOTOS.services.devops
    },
    {
      icon: PenTool,
      title: "Content Creation Tools – Strategy for Startups",
      description: "Build trust with useful, niche content and visual storytelling.",
      strategies: [
        "Write articles that solve your target audience's problems",
        "Design cohesive campaign graphics and pitch decks",
        "Repurpose long content into reels, posts, and infographics"
      ],
      image: MEDIA_PHOTOS.services.uiuxDesign
    },
    {
      icon: TrendingUp,
      title: "Social Media Marketing – Strategy for Startups",
      description: "Drive growth with community content and storytelling.",
      strategies: [
        "Focus on 1–2 high-impact platforms",
        "Post behind-the-scenes, founder stories, and team culture",
        "Run polls and interactive stories to gather feedback and build trust"
      ],
      image: MEDIA_PHOTOS.services.digitalMarketing
    },
    {
      icon: Users,
      title: "Audience Management – Strategy for Startups",
      description: "Know your audience from day one and avoid costly pivots.",
      strategies: [
        "Build 2–3 core buyer personas",
        "Use Google Analytics & Meta Insights to track engagement",
        "Run early feedback loops to test messaging"
      ],
      image: MEDIA_PHOTOS.services.consulting
    },
    {
      icon: Globe,
      title: "Websites – Strategy for Startups",
      description: "Your website is your digital storefront. Make it count.",
      strategies: [
        "Build responsive, fast-loading landing pages",
        "Add clear CTAs, testimonials, and contact forms",
        "Optimize for mobile and SEO from day one"
      ],
      image: MEDIA_PHOTOS.services.websiteDev
    }
  ];

  const growthStrategies = [
    {
      icon: BarChart3,
      title: "Solutions – Strategy for Growth",
      description: "Scalable, data-driven strategies to expand reach and increase ROI.",
      strategies: [
        "Develop marketing funnels for each customer journey stage",
        "Run ad campaigns on Google & Meta",
        "Track KPIs, conversion rates, CAC, and LTV"
      ],
      image: MEDIA_PHOTOS.services.digitalMarketing
    },
    {
      icon: Mail,
      title: "Email Marketing – Strategy for Growth",
      description: "Retention, upsells, and reactivation—automated and personalized.",
      strategies: [
        "Segment audience by purchase, demographics, behavior",
        "Automate recovery, post-purchase emails, and re-engagement",
        "Run A/B tests on subject lines, design, and CTAs"
      ],
      image: MEDIA_PHOTOS.services.leadGen
    },
    {
      icon: Zap,
      title: "Marketing Automation – Strategy for Growth",
      description: "Automate across marketing, sales, and support for scale.",
      strategies: [
        "Set up multi-step CRM nurture workflows",
        "Automate lead scoring, sales follow-ups, and triggered actions",
        "Use analytics to continuously optimize automation flows"
      ],
      image: MEDIA_PHOTOS.services.softwareDev
    },
    {
      icon: PenTool,
      title: "Content Creation Tools – Strategy for Growth",
      description: "Content aligned with SEO, lead generation, and campaigns.",
      strategies: [
        "Build structured SEO content clusters and briefs",
        "Build lead magnets (guides, playbooks, templates)",
        "Develop monthly content calendars aligned with campaigns"
      ],
      image: MEDIA_PHOTOS.services.uiuxDesign
    },
    {
      icon: TrendingUp,
      title: "Social Media Marketing – Strategy for Growth",
      description: "Scale through paid, creator, and remarketing strategies.",
      strategies: [
        "Launch paid campaigns for traffic and conversions",
        "Use remarketing for cart recovery and bounce-back users",
        "Partner with relevant industry creators and leaders"
      ],
      image: MEDIA_PHOTOS.services.consulting
    },
    {
      icon: Users,
      title: "Audience Management – Strategy for Growth",
      description: "Personalization and retention through smart segmentation.",
      strategies: [
        "Build VIP customer lists and loyalty programs",
        "Use cohort analysis to segment based on behavior",
        "Integrate CRM + analytics for deeper insights"
      ],
      image: MEDIA_PHOTOS.office.contactBriefing
    },
    {
      icon: Globe,
      title: "Websites – Strategy for Growth",
      description: "Your site should convert—fast, optimized, and smart.",
      strategies: [
        "Optimize SEO, structure, and Core Web Vitals",
        "Measure user journeys with heatmaps and funnel analytics",
        "Add live chat, structured support, and lead capture funnels"
      ],
      image: MEDIA_PHOTOS.services.websiteDev
    }
  ];

  return (
    <Layout>
      <SeoHead
        title="Digital Marketing Services for Startups & Growth | PTS"
        description="Curated digital marketing strategies from Pawar Technology Services for startups and scaling enterprises."
        path="/services/digital-marketing-services"
      />

      {/* Hero Section */}
      <section className="bg-obsidian-cinema relative overflow-x-clip border-b border-[#14283D] pb-16 pt-28 sm:pb-20 sm:pt-32">
        <AmbientCyanField intensity="subtle" />
        <RevealBlock className="pts-container relative z-10 text-center">
          <p className="pts-eyebrow mb-4 text-[#00D9FF]">
            Startup &amp; Enterprise Growth
          </p>
          <h1 className="pts-page-title mb-6 text-[#F7F9FC]">
            Digital Marketing for Business &amp;{" "}
            <span className="font-editorial font-normal italic text-[#35E6FF]">Startup Growth</span>
          </h1>
          <p className="pts-lead mx-auto text-[#C7D2DE]">
            Whether you&apos;re launching a startup or scaling a growing business, our tailored digital marketing
            strategies are designed to deliver ROI and results. Explore our curated solutions below.
          </p>
        </RevealBlock>
      </section>

      {/* Startup Strategies Section */}
      <section className="pts-section relative overflow-x-clip bg-[#071525]">
        <div className="pts-container relative z-10">
          <SectionIndexRail
            chapter="01"
            label="Early-Stage Growth"
            theme="dark"
            rightLabel="7 Startup Modules"
          />
          <RevealBlock className="mb-12 text-center sm:mb-16">
            <h2 className="pts-section-title mb-4 text-[#F7F9FC]">Startup Launch Solutions</h2>
            <p className="pts-lead mx-auto text-[#C7D2DE]">
              Lean but powerful strategies designed for startups that need marketing that&apos;s quick, smart, and impactful.
            </p>
          </RevealBlock>

          <StaggerGrid className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3 xl:gap-8">
            {startupStrategies.map((strategy, index) => (
              <StaggerItem key={index}>
                <Card className="pts-glass-dark group h-full overflow-hidden border-[#1E3A5F] bg-[#040A13]/90 transition-all duration-300 hover:border-[#00D9FF]/60">
                  <CardHeader>
                    <div className="mb-4 overflow-hidden rounded-lg border border-[#1E3A5F]">
                      <img
                        src={strategy.image}
                        alt={strategy.title}
                        loading="lazy"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        className="pts-img-crisp h-48 w-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.03]"
                      />
                    </div>
                    <strategy.icon className="mb-2 h-7 w-7 text-[#00D9FF]" />
                    <CardTitle className="pts-card-title text-[#F7F9FC]">{strategy.title}</CardTitle>
                    <CardDescription className="text-sm text-[#C7D2DE]">{strategy.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2.5">
                      {strategy.strategies.map((item, idx) => (
                        <div key={idx} className="flex items-start gap-2.5">
                          <CheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#00D9FF]" />
                          <span className="text-sm leading-relaxed text-[#C7D2DE]">{item}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* Growth Strategies Section */}
      <section className="pts-section bg-obsidian-cinema relative overflow-x-clip border-t border-[#14283D]">
        <div className="pts-container relative z-10">
          <SectionIndexRail
            chapter="02"
            label="Scale-Stage Systems"
            theme="dark"
            rightLabel="7 Scaling Modules"
          />
          <RevealBlock className="mb-12 text-center sm:mb-16">
            <h2 className="pts-section-title mb-4 text-[#F7F9FC]">Business Growth Solutions</h2>
            <p className="pts-lead mx-auto text-[#C7D2DE]">
              As you scale, we align your digital marketing efforts to maximize reach, conversions, and long-term value.
            </p>
          </RevealBlock>

          <StaggerGrid className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3 xl:gap-8">
            {growthStrategies.map((strategy, index) => (
              <StaggerItem key={index}>
                <Card className="pts-glass-dark group h-full overflow-hidden border-[#1E3A5F] bg-[#071525] transition-all duration-300 hover:border-[#00D9FF]/60">
                  <CardHeader>
                    <div className="mb-4 overflow-hidden rounded-lg border border-[#1E3A5F]">
                      <img
                        src={strategy.image}
                        alt={strategy.title}
                        loading="lazy"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        className="pts-img-crisp h-48 w-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.03]"
                      />
                    </div>
                    <strategy.icon className="mb-2 h-7 w-7 text-[#00D9FF]" />
                    <CardTitle className="pts-card-title text-[#F7F9FC]">{strategy.title}</CardTitle>
                    <CardDescription className="text-sm text-[#C7D2DE]">{strategy.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2.5">
                      {strategy.strategies.map((item, idx) => (
                        <div key={idx} className="flex items-start gap-2.5">
                          <CheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#00D9FF]" />
                          <span className="text-sm leading-relaxed text-[#C7D2DE]">{item}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* CTA Section */}
      <section className="pts-section relative overflow-x-clip border-t border-[#14283D] bg-[#071525]">
        <AmbientCyanField intensity="subtle" />
        <RevealBlock className="pts-container relative z-10 text-center">
          <h2 className="pts-section-title mb-4 text-[#F7F9FC]">Want a Tailored Digital Marketing Plan?</h2>
          <p className="pts-lead mx-auto mb-8 text-[#C7D2DE]">
            Contact us today to get started with a comprehensive digital marketing strategy that drives measurable results.
          </p>
          <Link to="/appointment" className="pts-btn-cyan min-h-[44px]">
            Get a Free Strategy Session
          </Link>
        </RevealBlock>
      </section>
    </Layout>
  );
};

export default DigitalMarketingServices;


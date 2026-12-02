import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Layout from "@/components/Layout";
import SeoHead from "@/components/common/SeoHead";
import HeroSection from "@/components/sections/HeroSection";
import BrandIntroSection from "@/components/sections/BrandIntroSection";
import AboutSection from "@/components/sections/AboutSection";
import ProcessSection from "@/components/sections/ProcessSection";
import ServicesSection from "@/components/sections/ServicesSection";
import EcosystemShowcase from "@/components/sections/EcosystemShowcase";
import ProductsSection from "@/components/sections/ProductsSection";
import TechStackSection from "@/components/sections/TechStackSection";
import GrowthPreview from "@/components/sections/GrowthPreview";
import WhyChoosePTSSection from "@/components/sections/WhyChoosePTSSection";
import IndustriesSection from "@/components/sections/IndustriesSection";
import GrowthJourneySection from "@/components/sections/GrowthJourneySection";
import ProjectsSection from "@/components/sections/ProjectsSection";
import TeamSection from "@/components/sections/TeamSection";
import TestimonialsSection from "@/components/sections/TestimonialsSection";
import CompanyJourneySection from "@/components/sections/CompanyJourneySection";
import EcosystemGallerySection from "@/components/sections/EcosystemGallerySection";
import SolutionFinderSection from "@/components/sections/SolutionFinderSection";
import CaseStudiesSection from "@/components/sections/CaseStudiesSection";
import InsightsSection from "@/components/sections/InsightsSection";
import CTASection from "@/components/sections/CTASection";
import ContactSection from "@/components/sections/ContactSection";

gsap.registerPlugin(ScrollTrigger);

const Index = () => {
  useEffect(() => {
    window.scrollTo(0, 0);

    const refreshTriggers = () => {
      ScrollTrigger.refresh();
    };

    const timer = window.setTimeout(refreshTriggers, 350);
    window.addEventListener("load", refreshTriggers);

    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("load", refreshTriggers);
    };
  }, []);

  return (
    <Layout>
      <SeoHead
        title="Pawar Technology Services (PTS) | Your 360° Business & Technology Partner"
        description="Pune-based technology & business consulting firm delivering custom CRM, ERP, GST Billing (BIS), LMS, websites, branding, digital marketing, and company incorporation."
        path="/"
      />
      {/* Hero — Cinematic Brand Film (#040A13 Dark) + Trusted Client Brands */}
      <HeroSection />

      {/* 01 · Brand Thesis — Great Ideas Deserve Powerful Execution (Light · Ivory) */}
      <BrandIntroSection />

      {/* 02 · About PTS — Editorial Story & Culture Film (Dark · Charcoal Atelier) */}
      <AboutSection />

      {/* 03 · How We Work — Discover -> Strategize -> Design -> Develop -> Launch -> Grow (Light · Ivory) */}
      <ProcessSection />

      {/* 04 · Services & Capabilities (Dark · Obsidian Cinema) */}
      <ServicesSection />

      {/* 05 · Enterprise Software Suite — CRM, ERP, BIS (Light · Ivory) */}
      <ProductsSection />

      {/* 06 · 360° Connected Ecosystem — 8-Stage Interactive 3D Hub (Dark · Midnight Atelier) */}
      <EcosystemShowcase />

      {/* 07 · Engineering Architecture (Light · Ivory) */}
      <TechStackSection />

      {/* 08 · Growth Performance — Telemetry & Acquisition (Dark · Charcoal Atelier) */}
      <GrowthPreview />

      {/* 09 · Why Choose PTS (Light · Ivory) */}
      <WhyChoosePTSSection />

      {/* 10 · Industry Solutions — 8 Verticals (Dark · Obsidian Cinema) */}
      <IndustriesSection />

      {/* 11 · Startup to Scale — Interactive 7-Stage Growth Journey (Light · Ivory) */}
      <GrowthJourneySection />

      {/* 12 · Selected Portfolio — Signature Scroll Stage (Dark · Obsidian Cinema) */}
      <ProjectsSection />

      {/* 13 · Client Proof — Client Voices (Light · Ivory) */}
      <TestimonialsSection />

      {/* 14 · Leadership & Engineering Team (Dark · Charcoal Atelier) */}
      <TeamSection />

      {/* 15 · Visual Storytelling Archive — Inside the PTS Ecosystem (Light · Ivory) */}
      <EcosystemGallerySection theme="light" />

      {/* 16 · Company Evolution — 2024 Pune Incorporation to Present (Dark · Midnight Atelier) */}
      <CompanyJourneySection />

      {/* 17 · Verified Client Case Studies (Light · Ivory) */}
      <CaseStudiesSection />

      {/* 18 · Smart Business Solution Finder — Interactive Advisor (Dark · Charcoal Atelier) */}
      <SolutionFinderSection />

      {/* 19 · Insights & Technical Journal (Light · Ivory) */}
      <InsightsSection />

      {/* 20 · Commission a Build — Architectural Crest (Dark · Obsidian Cinema) */}
      <CTASection />

      {/* 21 · Executive Desk & Scope Estimator (Light · Ivory) */}
      <ContactSection />
    </Layout>
  );
};

export default Index;

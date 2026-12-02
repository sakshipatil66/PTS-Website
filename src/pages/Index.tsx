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
      {/* Hero — Cinematic Brand Film (#040A13) + Trusted Client Brands */}
      <HeroSection />

      {/* 01 · Brand Thesis — Great Ideas Deserve Powerful Execution (Ivory) */}
      <BrandIntroSection />

      {/* 02 · About PTS — Editorial Story & Culture Film (Ivory) */}
      <AboutSection />

      {/* 03 · How We Work — Discover -> Strategize -> Design -> Develop -> Launch -> Grow */}
      <ProcessSection />

      {/* 04 · Services & Capabilities — Obsidian Cinema */}
      <ServicesSection />

      {/* 05 · Enterprise Software Suite — CRM, ERP, BIS (Ivory) */}
      <ProductsSection />

      {/* 06 · 360° Connected Ecosystem — 8-Stage Interactive 3D Hub (Obsidian) */}
      <EcosystemShowcase />

      {/* 07 · Engineering Architecture (Ivory) */}
      <TechStackSection />

      {/* 08 · Growth Performance — Obsidian Telemetry */}
      <GrowthPreview />

      {/* 09 · Why Choose PTS — Ivory Editorial */}
      <WhyChoosePTSSection />

      {/* 10 · Industry Solutions — 8 Verticals (Obsidian) */}
      <IndustriesSection />

      {/* 10B · Startup to Scale — Interactive 7-Stage Growth Journey (Ivory) */}
      <GrowthJourneySection />

      {/* 11 · Selected Portfolio — Signature Scroll Stage (Obsidian) */}
      <ProjectsSection />

      {/* 12 · Client Proof — Ivory Editorial */}
      <TestimonialsSection />

      {/* 13 · Leadership & People — Ivory Editorial */}
      <TeamSection />

      {/* 14 · Company Evolution — 2024 Pune Incorporation to Present (Obsidian) */}
      <CompanyJourneySection />

      {/* 15 · Visual Storytelling Archive — Inside the PTS Ecosystem (Ivory) */}
      <EcosystemGallerySection theme="light" />

      {/* 16 · Smart Business Solution Finder — Interactive Advisor (Obsidian) */}
      <SolutionFinderSection />

      {/* 17 · Verified Client Case Studies (Ivory) */}
      <CaseStudiesSection />

      {/* 18 · Commission a Build — Obsidian Architectural Crest */}
      <CTASection />

      {/* 19 · Executive Desk & Scope Estimator (Ivory) */}
      <ContactSection />
    </Layout>
  );
};

export default Index;

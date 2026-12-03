import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Layout from "@/components/Layout";
import SeoHead from "@/components/common/SeoHead";
import {
  AmbientCursorGlow,
  ChapterItem,
  ChapterNavRail,
  MorphChapterDivider,
} from "@/components/common/MotionPrimitives";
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

const HOMEPAGE_CHAPTERS: ChapterItem[] = [
  { code: "01", label: "Digital Future", targetId: "chapter-01" },
  { code: "02", label: "The Challenge", targetId: "chapter-02" },
  { code: "03", label: "The Vision", targetId: "chapter-03" },
  { code: "04", label: "Capabilities", targetId: "chapter-04" },
  { code: "05", label: "The Solutions", targetId: "chapter-05" },
  { code: "06", label: "Industries", targetId: "chapter-06" },
  { code: "07", label: "The Work", targetId: "chapter-07" },
  { code: "08", label: "Partnership", targetId: "chapter-08" },
  { code: "09", label: "Next Chapter", targetId: "chapter-09" },
];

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

      <AmbientCursorGlow />
      <ChapterNavRail chapters={HOMEPAGE_CHAPTERS} />

      {/* CHAPTER 01 · THE DIGITAL FUTURE */}
      <div id="chapter-01">
        <HeroSection />
      </div>

      <MorphChapterDivider
        from="dark"
        to="light"
        chapterCode="CH 02"
        chapterTitle="The Challenge"
      />

      {/* CHAPTER 02 · THE CHALLENGE (Brand Thesis + Fragmented vs Unified Comparison) */}
      <div id="chapter-02">
        <BrandIntroSection />
      </div>

      <MorphChapterDivider
        from="light"
        to="charcoal"
        chapterCode="CH 03"
        chapterTitle="The Vision"
      />

      {/* CHAPTER 03 · THE VISION & TRANSFORMATION JOURNEY */}
      <div id="chapter-03">
        <AboutSection />
        <ProcessSection />
      </div>

      <MorphChapterDivider
        from="light"
        to="dark"
        chapterCode="CH 04"
        chapterTitle="The Capabilities"
        flip
      />

      {/* CHAPTER 04 · THE CAPABILITIES & 6-LAYER ARCHITECTURE */}
      <div id="chapter-04">
        <ServicesSection />
        <TechStackSection />
      </div>

      {/* CHAPTER 05 · THE SOLUTIONS (Software Suite + Product Builder + Digital Readiness) */}
      <div id="chapter-05">
        <ProductsSection />
        <EcosystemShowcase />
        <SolutionFinderSection />
      </div>

      <MorphChapterDivider
        from="charcoal"
        to="dark"
        chapterCode="CH 06"
        chapterTitle="The Industries"
      />

      {/* CHAPTER 06 · THE INDUSTRIES & GROWTH PATH */}
      <div id="chapter-06">
        <IndustriesSection />
        <GrowthJourneySection />
      </div>

      <MorphChapterDivider
        from="light"
        to="dark"
        chapterCode="CH 07"
        chapterTitle="The Work"
        flip
      />

      {/* CHAPTER 07 · THE WORK (Portfolio Showcase + Case Studies + Performance Preview) */}
      <div id="chapter-07">
        <ProjectsSection />
        <CaseStudiesSection />
        <GrowthPreview />
      </div>

      {/* CHAPTER 08 · THE PARTNERSHIP (Trust, Team, Voices, Culture, Milestones & Insights) */}
      <div id="chapter-08">
        <WhyChoosePTSSection />
        <TestimonialsSection />
        <TeamSection />
        <EcosystemGallerySection theme="light" chapter="08D" />
        <CompanyJourneySection />
        <InsightsSection />
      </div>

      <MorphChapterDivider
        from="light"
        to="dark"
        chapterCode="CH 09"
        chapterTitle="The Next Chapter"
      />

      {/* CHAPTER 09 · THE NEXT CHAPTER (Closing Architectural Statement & Direct Contact) */}
      <div id="chapter-09">
        <CTASection />
        <ContactSection />
      </div>
    </Layout>
  );
};

export default Index;


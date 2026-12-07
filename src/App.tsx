import { Suspense, lazy } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import ScrollToTop from "@/components/ScrollToTop";
import SectionErrorBoundary from "@/components/common/SectionErrorBoundary";
import EntranceSplash from "@/components/common/EntranceSplash";

// Eager primary entry & fallback
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";

// Code-split secondary, product, business, IT, portal & admin routes
const AboutUs = lazy(() => import("./pages/AboutUs"));
const Services = lazy(() => import("./pages/Services"));
const Products = lazy(() => import("./pages/Products"));
const CaseStudies = lazy(() => import("./pages/CaseStudies"));
const CaseStudyDetail = lazy(() => import("./pages/CaseStudyDetail"));
const Blog = lazy(() => import("./pages/Blog"));
const BlogDetail = lazy(() => import("./pages/BlogDetail"));
const TrustedBusinessPartners = lazy(() => import("./pages/TrustedBusinessPartners"));
const Partners = lazy(() => import("./pages/Partners"));
const Team = lazy(() => import("./pages/Team"));
const Careers = lazy(() => import("./pages/Careers"));
const Contact = lazy(() => import("./pages/Contact"));
const Appointment = lazy(() => import("./pages/Appointment"));
const Projects = lazy(() => import("./pages/Projects"));
const ProjectDetail = lazy(() => import("./pages/ProjectDetail"));
const CRM = lazy(() => import("./pages/products/CRM"));
const LMS = lazy(() => import("./pages/products/LMS"));
const ERP = lazy(() => import("./pages/products/ERP"));
const Billing = lazy(() => import("./pages/products/Billing"));
const GrowthResults = lazy(() => import("./pages/GrowthResults"));
const GrowthCaseStudy = lazy(() => import("./pages/GrowthCaseStudy"));
const PrivacyPolicy = lazy(() => import("./pages/PrivacyPolicy"));
const TermsOfService = lazy(() => import("./pages/TermsOfService"));
const Testimonials = lazy(() => import("./pages/Testimonials"));
const Industries = lazy(() => import("./pages/Industries"));
const TechStack = lazy(() => import("./pages/TechStack"));
const ClientPortal = lazy(() => import("./pages/ClientPortal"));
const AdminDashboard = lazy(() => import("./pages/AdminDashboard"));

// Startup
const BusinessPlanning = lazy(() => import("./pages/startup/BusinessPlanning"));
const MVPDevelopment = lazy(() => import("./pages/startup/MVPDevelopment"));
const MarketResearch = lazy(() => import("./pages/startup/MarketResearch"));
const ResumeServices = lazy(() => import("./pages/startup/ResumeServices"));
const StartupDigitalMarketing = lazy(() => import("./pages/startup/DigitalMarketing"));

// Growth
const SEOServices = lazy(() => import("./pages/growth/SEOServices"));
const SocialMediaGrowth = lazy(() => import("./pages/growth/SocialMediaGrowth"));
const ContentStrategy = lazy(() => import("./pages/growth/ContentStrategy"));
const LeadGeneration = lazy(() => import("./pages/growth/LeadGeneration"));

// Services
const HRServiceDetail = lazy(() => import("./pages/services/HRServiceDetail"));

// Business
const CompanyRegistration = lazy(() => import("./components/business/CompanyRegistration"));
const Branding = lazy(() => import("./components/business/Branding"));
const WebsiteDevelopment = lazy(() => import("./components/business/WebsiteDevelopment"));
const SoftwareDevelopment = lazy(() => import("./components/business/SoftwareDevelopment"));
const DigitalMarketingBusiness = lazy(() => import("./components/business/DigitalMarketing"));
const SupportHiring = lazy(() => import("./components/business/SupportHiring"));
const RealEstate = lazy(() => import("./components/business/RealEstate"));
const LoanSupport = lazy(() => import("./components/business/LoanSupport"));
const LeadSalesGeneration = lazy(() => import("./components/business/lead-sales-generation"));

// IT
const CloudServices = lazy(() => import("./components/it/CloudServices"));
const DevOps = lazy(() => import("./components/it/DevOps"));
const Cybersecurity = lazy(() => import("./components/it/Cybersecurity"));

const queryClient = new QueryClient();

const RouteFallback = () => (
  <div
    className="flex min-h-screen items-center justify-center bg-[#040A13] text-[#35E6FF]"
    aria-label="Loading page"
  >
    <div className="h-7 w-7 animate-spin rounded-full border-2 border-[#14283D] border-t-[#00D9FF]" />
  </div>
);

const App = () => {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <BrowserRouter>
          <ScrollToTop />
          <EntranceSplash />
          <Toaster />
          <Sonner />

          <SectionErrorBoundary
            name="AppRouter"
            fallback={
              <div className="flex min-h-screen flex-col items-center justify-center bg-[#040A13] px-6 text-center text-[#F7F9FC]">
                <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#00D9FF]">
                  Pawar Technology Services
                </p>
                <h1 className="mt-3 font-display text-2xl font-bold">
                  Unable to load this view
                </h1>
                <a
                  href="/"
                  className="mt-5 inline-flex items-center rounded-lg bg-[#00D9FF] px-5 py-2.5 text-sm font-bold text-[#071525]"
                >
                  Reload Homepage
                </a>
              </div>
            }
          >
          <Suspense fallback={<RouteFallback />}>
          <Routes>
            {/* HOME */}
            <Route path="/" element={<Index />} />

            {/* MAIN PAGES */}
            <Route path="/about" element={<AboutUs />} />
            <Route path="/team" element={<Team />} />
            <Route path="/services" element={<Services />} />
            <Route path="/services/hr-service" element={<HRServiceDetail />} />
            <Route path="/products" element={<Products />} />

            {/* PRODUCTS */}
            <Route path="/products/crm" element={<CRM />} />
            <Route path="/products/lms" element={<LMS />} />
            <Route path="/products/erp" element={<ERP />} />
            <Route path="/products/billing" element={<Billing />} />

            {/* STARTUP SOLUTIONS */}
            <Route path="/products/startup/business-planning" element={<BusinessPlanning />} />
            <Route path="/products/startup/mvp-development" element={<MVPDevelopment />} />
            <Route path="/products/startup/market-research" element={<MarketResearch />} />
            <Route path="/products/startup/resume-services" element={<ResumeServices />} />
            <Route path="/products/startup/digital-marketing" element={<StartupDigitalMarketing />} />

            {/* GROWTH SOLUTIONS */}
            <Route path="/products/growth/seo-services" element={<SEOServices />} />
            <Route path="/products/growth/social-media" element={<SocialMediaGrowth />} />
            <Route path="/products/growth/content-strategy" element={<ContentStrategy />} />
            <Route path="/products/growth/lead-generation" element={<LeadGeneration />} />

            {/* BUSINESS SERVICES */}
            <Route path="/business/company-registration" element={<CompanyRegistration />} />
            <Route path="/business/branding" element={<Branding />} />
            <Route path="/business/website-development" element={<WebsiteDevelopment />} />
            <Route path="/business/software-development" element={<SoftwareDevelopment />} />
            <Route path="/business/digital-marketing" element={<DigitalMarketingBusiness />} />
            <Route path="/business/support-hiring" element={<SupportHiring />} />
            <Route path="/business/real-estate" element={<RealEstate />} />
            <Route path="/business/loan-support" element={<LoanSupport />} />
            <Route path="/business/lead-sales-generation" element={<LeadSalesGeneration />} />

            {/* IT SERVICES */}
            <Route path="/it/cloud" element={<CloudServices />} />
            <Route path="/it/devops" element={<DevOps />} />
            <Route path="/it/cybersecurity" element={<Cybersecurity />} />

            {/* PROJECTS & GROWTH */}
            <Route path="/projects" element={<Projects />} />
            <Route path="/projects/:id" element={<ProjectDetail />} />
            <Route path="/growth-results" element={<GrowthResults />} />
            <Route path="/growth-results/:slug" element={<GrowthCaseStudy />} />

            {/* CASE STUDIES, INDUSTRIES, TECH STACK, WORKSPACES, BLOG, PARTNERS, CAREERS, CONTACT */}
            <Route path="/case-studies" element={<CaseStudies />} />
            <Route path="/case-studies/:id" element={<CaseStudyDetail />} />
            <Route path="/industries" element={<Industries />} />
            <Route path="/tech-stack" element={<TechStack />} />
            <Route path="/testimonials" element={<Testimonials />} />
            <Route path="/portal" element={<ClientPortal />} />
            <Route path="/admin" element={<AdminDashboard />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/blog/:slug" element={<BlogDetail />} />
            <Route path="/partners" element={<Partners />} />
            <Route path="/trusted-business-partners" element={<TrustedBusinessPartners />} />
            <Route path="/careers" element={<Careers />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/appointment" element={<Appointment />} />

            {/* LEGAL */}
            <Route path="/privacy" element={<PrivacyPolicy />} />
            <Route path="/terms" element={<TermsOfService />} />

            {/* BACKWARD COMPATIBILITY SERVICE REDIRECTS */}
            <Route path="/services/web-development" element={<Navigate to="/business/website-development" replace />} />
            <Route path="/services/software-development" element={<Navigate to="/business/software-development" replace />} />
            <Route path="/services/company-registration" element={<Navigate to="/business/company-registration" replace />} />
            <Route path="/services/branding" element={<Navigate to="/business/branding" replace />} />
            <Route path="/services/digital-marketing" element={<Navigate to="/business/digital-marketing" replace />} />
            <Route path="/services/hiring-support" element={<Navigate to="/business/support-hiring" replace />} />
            <Route path="/services/real-estate-loan-assistance" element={<Navigate to="/business/real-estate" replace />} />
            <Route path="/services/*" element={<Navigate to="/services" replace />} />

            {/* 404 */}
            <Route path="*" element={<NotFound />} />
          </Routes>
          </Suspense>
          </SectionErrorBoundary>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  );
};

export default App;
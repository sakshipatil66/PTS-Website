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

// Pages
import Index from "./pages/Index";
import AboutUs from "./pages/AboutUs";
import Services from "./pages/Services";
import Products from "./pages/Products";
import CaseStudies from "./pages/CaseStudies";
import CaseStudyDetail from "./pages/CaseStudyDetail";
import Blog from "./pages/Blog";
import BlogDetail from "./pages/BlogDetail";
import TrustedBusinessPartners from "./pages/TrustedBusinessPartners";
import Team from "./pages/Team";
import Careers from "./pages/Careers";
import Contact from "./pages/Contact";
import Appointment from "./pages/Appointment";
import Projects from "./pages/Projects";
import ProjectDetail from "./pages/ProjectDetail";
import CRM from "./pages/products/CRM";
import LMS from "./pages/products/LMS";
import ERP from "./pages/products/ERP";
import Billing from "./pages/products/Billing";
import GrowthResults from "./pages/GrowthResults";
import GrowthCaseStudy from "./pages/GrowthCaseStudy";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import TermsOfService from "./pages/TermsOfService";
import Testimonials from "./pages/Testimonials";
import Industries from "./pages/Industries";
import TechStack from "./pages/TechStack";
import ClientPortal from "./pages/ClientPortal";
import AdminDashboard from "./pages/AdminDashboard";

// Startup
import BusinessPlanning from "./pages/startup/BusinessPlanning";
import MVPDevelopment from "./pages/startup/MVPDevelopment";
import MarketResearch from "./pages/startup/MarketResearch";
import ResumeServices from "./pages/startup/ResumeServices";
import StartupDigitalMarketing from "./pages/startup/DigitalMarketing";

// Growth
import SEOServices from "./pages/growth/SEOServices";
import SocialMediaGrowth from "./pages/growth/SocialMediaGrowth";
import ContentStrategy from "./pages/growth/ContentStrategy";
import LeadGeneration from "./pages/growth/LeadGeneration";

// Services
import HRServiceDetail from "./pages/services/HRServiceDetail";

// Business
import CompanyRegistration from "./components/business/CompanyRegistration";
import Branding from "./components/business/Branding";
import WebsiteDevelopment from "./components/business/WebsiteDevelopment";
import SoftwareDevelopment from "./components/business/SoftwareDevelopment";
import DigitalMarketingBusiness from "./components/business/DigitalMarketing";
import SupportHiring from "./components/business/SupportHiring";
import RealEstate from "./components/business/RealEstate";
import LoanSupport from "./components/business/LoanSupport";
import LeadSalesGeneration from "./components/business/lead-sales-generation";

// IT
import CloudServices from "./components/it/CloudServices";
import DevOps from "./components/it/DevOps";
import Cybersecurity from "./components/it/Cybersecurity";

import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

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
          </SectionErrorBoundary>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  );
};

export default App;
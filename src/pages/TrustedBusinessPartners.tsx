import { useEffect } from "react";
import Layout from "@/components/Layout";
import SeoHead from "@/components/common/SeoHead";
import SubpageHero from "@/components/common/SubpageHero";
import {
  AmbientCyanField,
  MagneticButton,
  SectionHeader,
  SectionIndexRail,
  SpotlightFrame,
  StaggerGrid,
  StaggerItem,
} from "@/components/common/MotionPrimitives";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Building2,
  HeartPulse,
  ShoppingBag,
  Factory,
  GraduationCap,
  Landmark,
  Shirt,
  Hotel,
} from "lucide-react";
import { MEDIA_PHOTOS } from "@/data/mediaAssets";

const partnerLogos: Array<{
  name: string;
  logo: string;
  tone: "light" | "dark";
}> = [
  { name: "Jewelskart India", logo: "/image/brand/1.png", tone: "dark" },
  { name: "Tiksha's Wedding Attire & Rentals", logo: "/image/brand/2.png", tone: "dark" },
  { name: "Swami Vivekananda English Medium School", logo: "/image/brand/3.png", tone: "light" },
  { name: "Risepac LLP", logo: "/image/brand/4.png", tone: "dark" },
  { name: "Pawar Wealth Solutions", logo: "/image/brand/5.jpg", tone: "dark" },
  { name: "Celeb Fashion", logo: "/image/brand/6.jpg", tone: "dark" },
  { name: "Pawar Realty & Infrastructure", logo: "/image/brand/7.jpg", tone: "dark" },
  { name: "Edera", logo: "/image/brand/8.jpg", tone: "dark" },
  { name: "AIT — Artificial Intelligence Technology", logo: "/image/brand/9.jpg", tone: "dark" },
  { name: "SK Shilpakar Interior Design", logo: "/image/brand/10.jpg", tone: "dark" },
  { name: "Zarinova Event", logo: "/image/brand/11.png", tone: "dark" },
  { name: "Dharma", logo: "/image/brand/12_removebg.png", tone: "dark" },
  { name: "Samarth Bags", logo: "/image/brand/samarth_logo.png", tone: "dark" },
  { name: "MMX Design", logo: "/image/brand/14.png", tone: "light" },
  { name: "Payal Decor", logo: "/image/brand/15_removebg.png", tone: "dark" },
  { name: "Laxmi Paan (RS Battul)", logo: "/image/brand/16_removebg.png", tone: "light" },
  { name: "Shree Omkar Infocom Pvt Ltd", logo: "/image/brand/17_removebg.png", tone: "dark" },
  { name: "Delight Properties & Consultant", logo: "/image/brand/18.png", tone: "dark" },
  { name: "GlowDigitaly", logo: "/image/brand/19.png", tone: "light" },
  { name: "Kirti Nail Studio & Academy", logo: "/image/brand/20_removebg.png", tone: "dark" },
  { name: "Security 360 Plus", logo: "/image/brand/21_removebg.png", tone: "dark" },
  { name: "Kalcon", logo: "/image/brand/kalcon_logo_removebg.png", tone: "dark" },
  { name: "GRROL", logo: "/image/brand/23.png", tone: "light" },
  { name: "MH Unisex Salon", logo: "/image/brand/24.png", tone: "dark" },
  { name: "RS Dental Studio", logo: "/image/brand/25.png", tone: "light" },
];

const industries = [
  {
    icon: Building2,
    name: "Real Estate",
    description:
      "Property showcases, lead routing CRM, and buyer consultation workflows for developers and advisory teams.",
    services: ["Websites", "CRM", "Lead Gen"],
    image: MEDIA_PHOTOS.services.realEstate,
  },
  {
    icon: HeartPulse,
    name: "Healthcare",
    description:
      "Patient appointment portals, digital records systems, and accessible clinic web platforms.",
    services: ["EMR", "Apps", "Portals"],
    image: MEDIA_PHOTOS.generated.healthcareDigital,
  },
  {
    icon: ShoppingBag,
    name: "Retail & E-Commerce",
    description:
      "High-converting online storefronts, POS integration, and inventory synchronization.",
    services: ["E-Commerce", "POS", "Inventory"],
    image: MEDIA_PHOTOS.products.mobilePlatform,
  },
  {
    icon: Factory,
    name: "Manufacturing",
    description:
      "Custom ERP modules, vendor tracking, and production workflow automation.",
    services: ["ERP", "Operations", "Automation"],
    image: MEDIA_PHOTOS.generated.industrialMfg,
  },
  {
    icon: GraduationCap,
    name: "Education",
    description:
      "Learning management systems (LMS) and student engagement portals.",
    services: ["LMS", "Portals", "Apps"],
    image: MEDIA_PHOTOS.products.lmsPreview,
  },
  {
    icon: Landmark,
    name: "Finance",
    description:
      "Security-hardened financial portals, loan workflows, and client advisory dashboards.",
    services: ["Advisory", "Payments", "Security"],
    image: MEDIA_PHOTOS.generated.bankingAdvisory,
  },
  {
    icon: Shirt,
    name: "Fashion",
    description:
      "Lookbook storefronts, catalog engineering, and multi-channel brand launches.",
    services: ["Websites", "E-Commerce", "Branding"],
    image: MEDIA_PHOTOS.services.branding,
  },
  {
    icon: Hotel,
    name: "Hospitality",
    description:
      "Interactive hospitality showcases, direct booking experiences, and venue branding.",
    services: ["Booking", "POS", "CRM"],
    image: MEDIA_PHOTOS.office.ctaTower,
  },
];

const TrustedBusinessPartners = () => {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
  }, []);

  return (
    <Layout>
      <SeoHead
        title="Trusted Business Partners & Industries | Pawar Technology Services (PTS)"
        description="Organizations partnering with Pawar Technology Services across retail, real estate, jewellery, fashion, interiors, healthcare, education, and enterprise services."
        path="/trusted-business-partners"
      />
      <div className="min-h-screen overflow-x-clip bg-[#FAFBFD] text-[#07111F]">
        <SubpageHero
          eyebrow="Client Allies & Sectors"
          title="Trusted by Ambitious"
          accentTitle="Businesses."
          description="We partner with founders, retail houses, real estate developers, and enterprise operators to deliver scalable software, authentic brand identity, and measurable digital growth."
          image={MEDIA_PHOTOS.office.ctaTower}
          imageAlt="Trusted Business Partners of Pawar Technology Services"
          variant="cinematic"
          tone="indigo"
          highlights={[
            { label: "Partner Logos", value: "25+ Active Brands" },
            { label: "Industry Fit", value: "8 Core Verticals" },
            { label: "Collaboration", value: "Long-Term Support" },
          ]}
          breadcrumbs={[
            { label: "Home", to: "/" },
            { label: "Trusted Partners" },
          ]}
          actions={
            <MagneticButton>
              <Link to="/contact" className="pts-btn-cyan">
                <span>Become a Partner</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </MagneticButton>
          }
        />

        {/* Chapter 01: Partner Brand Wall — Ivory Editorial */}
        <section className="pts-section bg-ivory-editorial relative border-b border-[#D5DEE8]">
          <div className="bg-ivory-grid pointer-events-none absolute inset-0 opacity-60" />
          <div className="pts-container relative z-10">
            <SectionIndexRail
              chapter="01"
              label="Client Directory"
              theme="light"
              rightLabel={`${partnerLogos.length} Client & Partner Brands`}
            />
            <SectionHeader
              eyebrow="Valued Allies"
              title="Trusted Business"
              editorialAccent="Partners."
              description="Selected organizations and brands across jewellery, real estate, fashion, interiors, and enterprise services."
              theme="light"
            />

            <StaggerGrid className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
              {partnerLogos.map((partner, index) => (
                <StaggerItem key={`${partner.name}-${index}`}>
                  <SpotlightFrame
                    theme={partner.tone}
                    className={`group flex h-32 items-center justify-center rounded-xl border p-4 transition-all duration-300 hover:-translate-y-0.5 ${
                      partner.tone === "light"
                        ? "border-[#D5DEE8] bg-white shadow-[0_12px_28px_rgba(7,21,37,0.08)] hover:border-[#0077B6]"
                        : "border-[#1E3A5F] bg-[#071525] shadow-[0_12px_28px_rgba(7,21,37,0.14)] hover:border-[#00D9FF]/70"
                    }`}
                  >
                    <img
                      src={partner.logo}
                      alt={partner.name}
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      draggable={false}
                      className="pts-img-crisp max-h-20 max-w-[88%] object-contain opacity-95 transition-transform duration-300 group-hover:scale-105"
                    />
                  </SpotlightFrame>
                </StaggerItem>
              ))}
            </StaggerGrid>
          </div>
        </section>

        {/* Chapter 02: Industries Bento Grid — Obsidian Cinema */}
        <section className="pts-section bg-obsidian-cinema relative overflow-x-clip text-white">
          <AmbientCyanField />
          <div className="pts-container relative z-10">
            <SectionIndexRail
              chapter="02"
              label="Industry Matrix"
              theme="dark"
              rightLabel="8 Specialized Sectors"
            />
            <SectionHeader
              eyebrow="Domain Coverage"
              title="Industries We"
              editorialAccent="Transform."
              description="From core operations to customer acquisition, we deliver specialized platforms across key industry verticals."
              theme="dark"
            />

            <StaggerGrid className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:auto-rows-[220px] lg:grid-cols-4">
              {industries.map((industry, index) => {
                const Icon = industry.icon;
                const layoutClass =
                  index === 0
                    ? "lg:col-span-2 lg:row-span-2"
                    : index === 3
                    ? "lg:col-span-2"
                    : "";

                return (
                  <StaggerItem
                    key={industry.name}
                    className={`min-h-[230px] lg:min-h-0 ${layoutClass}`}
                  >
                    <article className="group relative h-full min-h-[230px] overflow-hidden rounded-2xl border border-[#1E3A5F] bg-[#071525] transition-colors hover:border-[#00D9FF]/70 lg:min-h-0">
                      <img
                        src={industry.image}
                        alt={industry.name}
                        loading="lazy"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        className="pts-img-crisp absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#071525] via-[#071525]/75 to-[#071525]/30" />

                      <div
                        className={`relative z-10 flex h-full flex-col justify-end p-6 ${
                          index === 0 ? "lg:max-w-[75%]" : ""
                        }`}
                      >
                        <span className="mb-3 grid h-9 w-9 place-items-center rounded-lg border border-[#1E3A5F] bg-[#071525]/95 text-[#35E6FF]">
                          <Icon className="h-4 w-4" />
                        </span>
                        <h3
                          className={`font-display font-bold text-white ${
                            index === 0 ? "text-2xl sm:text-3xl" : "text-xl"
                          }`}
                        >
                          {industry.name}
                        </h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-[#C7D2DE]">
                          {industry.description}
                        </p>
                        <p className="mt-2.5 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#35E6FF]">
                          {industry.services.join(" · ")}
                        </p>
                      </div>
                    </article>
                  </StaggerItem>
                );
              })}
            </StaggerGrid>
          </div>
        </section>

        {/* Chapter 03: Partnership CTA — Ivory Editorial */}
        <section className="pts-section-tight bg-ivory-editorial border-t border-[#D5DEE8] text-[#07111F]">
          <div className="pts-container flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
            <div>
              <p className="pts-eyebrow text-[#0077B6]">03 · Partner With PTS</p>
              <h2 className="pts-subsection-title mt-1.5 text-[#07111F]">
                Inspect Real Client Outcomes &amp; Case Dossiers
              </h2>
              <p className="mt-2 max-w-xl text-sm text-[#475569]">
                Review technical deliverables, growth metrics, or schedule an advisory workshop with our Pune team.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link to="/case-studies" className="pts-btn-cyan">
                <span>View Case Studies</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link to="/industries" className="pts-btn-secondary-light">
                Explore Industries
              </Link>
            </div>
          </div>
        </section>
      </div>
    </Layout>
  );
};

export default TrustedBusinessPartners;
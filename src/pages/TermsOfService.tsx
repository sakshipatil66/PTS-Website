import { useEffect } from "react";
import Layout from "@/components/Layout";
import SeoHead from "@/components/common/SeoHead";
import SubpageHero from "@/components/common/SubpageHero";
import {
  RevealBlock,
  SectionIndexRail,
} from "@/components/common/MotionPrimitives";
import { MEDIA_PHOTOS } from "@/data/mediaAssets";
import { FileText } from "lucide-react";

const TermsOfService = () => {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
  }, []);

  return (
    <Layout>
      <SeoHead
        title="Terms of Service | Pawar Technology Services"
        description="Terms and conditions governing consultations, software agreements, and digital services from Pawar Technology Services (PTS)."
        path="/terms"
      />
      <div className="bg-ivory-editorial overflow-x-clip text-[#07111F]">
        <SubpageHero
          variant="cinematic"
          compact
          tone="cyan"
          eyebrow="Legal & Terms"
          title="Terms of"
          accentTitle="Service"
          description="Pawar Technology Services (PTS) · Pune, Maharashtra, India"
          image={MEDIA_PHOTOS.office.ctaTower}
          imageAlt="Pawar Technology Services Engagement & Legal Terms"
          breadcrumbs={[
            { label: "Home", to: "/" },
            { label: "Terms of Service" },
          ]}
          rightSlot={
            <div className="flex items-center gap-3 rounded-xl border border-[#14283D] bg-[#040A13]/90 p-4">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-[#1E3A5F] bg-[#0B1930]">
                <FileText className="h-5 w-5 text-[#35E6FF]" />
              </span>
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.12em] text-[#00D9FF]">
                  Pune Jurisdiction Charter
                </p>
                <p className="mt-0.5 text-xs text-[#C7D2DE]">
                  Engagement deliverables and IP governed by signed service proposals.
                </p>
              </div>
            </div>
          }
        />

        <section className="pts-section">
          <div className="pts-container max-w-4xl">
            <SectionIndexRail
              chapter="01"
              label="Engagement & Legal Charter"
              theme="light"
              rightLabel="Pune Jurisdiction"
            />
            <RevealBlock>
            <div className="overflow-hidden rounded-2xl border border-[#D5DEE8] bg-white shadow-[0_14px_36px_rgba(4,10,19,0.05)]">
              <div className="pts-hairline-cyan h-[2px] w-full" />
              <div className="pts-prose space-y-7 p-6 text-sm leading-7 text-[#475569] sm:p-10">
                <section>
                  <h2 className="font-display text-lg font-bold text-[#07111F]">
                    1. Acceptance of Terms
                  </h2>
                  <p className="mt-2">
                    By accessing or using the Pawar Technology Services (PTS) website, submitting an enquiry, or scheduling a consultation, you agree to comply with these Terms of Service and applicable laws.
                  </p>
                </section>

                <section>
                  <h2 className="font-display text-lg font-bold text-[#07111F]">
                    2. Scope of Services &amp; Consultations
                  </h2>
                  <p className="mt-2">
                    Information presented across our service pages (Website &amp; App Development, Software Solutions, Company Registration, Corporate Branding, Digital Marketing, Hiring Support, and Real Estate &amp; Loan Assistance) outlines our capabilities. Specific deliverables, pricing, timelines, and intellectual property rights for client engagements are governed by mutually signed project proposals or service agreements.
                  </p>
                </section>

                <section>
                  <h2 className="font-display text-lg font-bold text-[#07111F]">
                    3. Intellectual Property
                  </h2>
                  <p className="mt-2">
                    All trademarks, brand assets, custom visuals, and proprietary software showcases displayed on this website belong to Pawar Technology Services or their respective client owners and may not be reproduced or redistributed without prior written permission.
                  </p>
                </section>

                <section>
                  <h2 className="font-display text-lg font-bold text-[#07111F]">
                    4. Governing Law
                  </h2>
                  <p className="mt-2">
                    These Terms of Service are governed by the laws of India, with jurisdiction vested in the courts of Pune, Maharashtra.
                  </p>
                </section>

                <section>
                  <h2 className="font-display text-lg font-bold text-[#07111F]">
                    5. Questions &amp; Contact
                  </h2>
                  <p className="mt-2">
                    For questions regarding these terms or formal service agreements, write to{" "}
                    <a
                      href="mailto:Pawartechnologyservices@gmail.com"
                      className="font-semibold text-[#0077B6] underline underline-offset-4 hover:text-[#07111F]"
                    >
                      Pawartechnologyservices@gmail.com
                    </a>{" "}
                    or visit Office No. A1002, Boulevard Towers, Sadhu Vaswani Chowk, Camp, Pune, Maharashtra 411001, India.
                  </p>
                </section>
              </div>
            </div>
            </RevealBlock>
          </div>
        </section>
      </div>
    </Layout>
  );
};

export default TermsOfService;

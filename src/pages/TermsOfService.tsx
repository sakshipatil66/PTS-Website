import { useEffect } from "react";
import { Link } from "react-router-dom";
import Layout from "@/components/Layout";
import SeoHead from "@/components/common/SeoHead";
import {
  AmbientCyanField,
  RevealBlock,
  SectionIndexRail,
} from "@/components/common/MotionPrimitives";
import { ArrowLeft, FileText } from "lucide-react";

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
        <section className="bg-obsidian-cinema relative overflow-x-clip border-b border-[#14283D] pb-14 pt-32 text-white">
          <AmbientCyanField />
          <div className="bg-architectural-grid pointer-events-none absolute inset-0 opacity-45" />
          <div className="pts-hairline-cyan absolute inset-x-0 bottom-0 h-[1px]" />
          <div className="pts-container relative z-10 max-w-4xl">
            <Link
              to="/"
              className="inline-flex min-h-[44px] items-center gap-2 text-xs font-medium text-[#35E6FF] transition hover:text-white"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Back to Home</span>
            </Link>

            <div className="mt-4 flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-xl border border-[#1E3A5F] bg-[#0B1930]">
                <FileText className="h-5 w-5 text-[#35E6FF]" />
              </span>
              <p className="pts-eyebrow text-[#00D9FF]">Legal &amp; Terms</p>
            </div>

            <h1 className="pts-page-title mt-4 text-white">
              Terms of{" "}
              <span className="font-editorial italic font-normal text-[#35E6FF]">
                Service
              </span>
            </h1>
            <p className="mt-3 text-sm text-[#C7D2DE]">
              Pawar Technology Services (PTS) · Pune, Maharashtra, India
            </p>
          </div>
        </section>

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

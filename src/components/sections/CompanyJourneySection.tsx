import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Building2, Code2, Layers, Rocket } from "lucide-react";
import {
  AmbientCyanField,
  ArchitecturalCorners,
  SectionHeader,
  SectionIndexRail,
  SpotlightFrame,
} from "@/components/common/MotionPrimitives";

const MILESTONES = [
  {
    phase: "Phase 01 · Foundation",
    period: "2024 · Pune, India",
    title: "Incorporated at Boulevard Towers, Pune",
    description:
      "Founded by Rahul Pawar and Chetan Pawar to eliminate vendor fragmentation by uniting business setup, branding, software engineering, and growth inside one team.",
    highlight: "Registered Pune Headquarters",
    icon: Building2,
  },
  {
    phase: "Phase 02 · Architecture",
    period: "360° Capabilities",
    title: "Unified Multi-Disciplinary Practice",
    description:
      "Expanded from web engineering into an eight-discipline service suite spanning corporate identity, company registration, digital marketing, hiring support, and IT advisory.",
    highlight: "8 Integrated Disciplines",
    icon: Layers,
  },
  {
    phase: "Phase 03 · Products",
    period: "Proprietary Platforms",
    title: "Launched CRM, ERP, BIS & LMS Suite",
    description:
      "Built ready-to-deploy business software modules for lead management, inventory and procurement, GST-compliant billing, and enterprise learning workflows.",
    highlight: "4 Enterprise Software Platforms",
    icon: Code2,
  },
  {
    phase: "Phase 04 · Ecosystem",
    period: "Active Client Delivery",
    title: "50+ Projects & 30+ Partner Brands",
    description:
      "Delivered production websites, portals, brand systems, and growth infrastructure across real estate, retail e-commerce, hospitality, healthcare, and B2B manufacturing.",
    highlight: "100% Quality & Support Commitment",
    icon: Rocket,
  },
];

export default function CompanyJourneySection() {
  return (
    <section
      id="company-journey"
      className="bg-midnight-atelier pts-section relative overflow-x-clip border-t border-[#14283D] text-[#F7F9FC]"
    >
      <div className="pointer-events-none absolute inset-0 bg-architectural-grid opacity-25" />
      <AmbientCyanField />

      <div className="pts-container relative z-10">
        <SectionIndexRail
          chapter="16"
          label="Company Evolution"
          theme="dark"
          rightLabel="2024 Incorporation to Present"
        />

        <SectionHeader
          eyebrow="Heritage & Trajectory"
          title="From Pune Studio to"
          editorialAccent="360° Technology Partner."
          description="An authentic timeline of how Pawar Technology Services built its engineering practice, proprietary software products, and multi-sector partner network."
          theme="dark"
          rightSlot={
            <Link to="/about" className="pts-btn-cyan text-sm">
              <span>Read Our Full Story</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          }
        />

        <div className="pts-stage-shell relative grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-[#1C3452] bg-[#1C3452] md:grid-cols-2 lg:grid-cols-4">
          <ArchitecturalCorners theme="dark" />
          {MILESTONES.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.article
                key={item.phase}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
                className="h-full"
              >
                <SpotlightFrame
                  theme="dark"
                  tilt
                  className="group relative flex h-full flex-col justify-between bg-[#040A13]/95 p-6 transition-colors duration-200 hover:bg-[#081322] sm:p-7"
                >
                  <span
                    aria-hidden="true"
                    className="pts-hairline-cyan pointer-events-none absolute inset-x-0 top-0 h-[1.5px] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  />

                  <div>
                    <div className="mb-5 flex items-center justify-between gap-2">
                      <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#00D9FF]/35 bg-[#081322] text-[#00D9FF] transition-colors group-hover:border-[#00D9FF] group-hover:bg-[#00D9FF] group-hover:text-[#071525]">
                        <Icon className="h-5 w-5" strokeWidth={1.7} />
                      </span>
                      <span className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#35E6FF]">
                        {item.period}
                      </span>
                    </div>

                    <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#00D9FF]">
                      {item.phase}
                    </p>
                    <h3 className="pts-card-title mt-1.5 text-[#F7F9FC]">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#C5D0DC]">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-6 border-t border-[#14283D] pt-4">
                    <p className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#35E6FF]">
                      {item.highlight}
                    </p>
                  </div>
                </SpotlightFrame>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

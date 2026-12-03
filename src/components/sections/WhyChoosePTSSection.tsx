import { Link } from "react-router-dom";
import {
  Compass,
  Cpu,
  Wrench,
  TrendingUp,
  Headphones,
  Layers,
  ArrowRight,
} from "lucide-react";
import { MEDIA_PHOTOS } from "@/data/mediaAssets";
import {
  ArchitecturalCorners,
  ImageReveal,
  RevealBlock,
  SectionIndexRail,
  StaggerGrid,
  StaggerItem,
} from "@/components/common/MotionPrimitives";

const PILLARS = [
  {
    index: "01",
    tag: "Unified Delivery",
    title: "End-to-End Business Solutions",
    description:
      "Registration, identity, custom software, and growth marketing coordinated under one accountable team.",
    icon: Compass,
  },
  {
    index: "02",
    tag: "Modern Stack",
    title: "Technology-Driven Approach",
    description:
      "Modern engineering stacks and practical automation replace fragmented spreadsheets and slow workflows.",
    icon: Cpu,
  },
  {
    index: "03",
    tag: "Tailored Systems",
    title: "Custom Development",
    description:
      "Software, portals, and websites crafted around how your team actually sells, bills, and serves clients.",
    icon: Wrench,
  },
  {
    index: "04",
    tag: "Outcome Aligned",
    title: "Business-Focused Solutions",
    description:
      "Every design decision prioritizes measurable lead generation, operational speed, and client trust.",
    icon: TrendingUp,
  },
  {
    index: "05",
    tag: "Pune Team Care",
    title: "Professional Support",
    description:
      "Direct communication with our Pune team, structured onboarding, and dependable post-launch care.",
    icon: Headphones,
  },
  {
    index: "06",
    tag: "Modular Scale",
    title: "Scalable Digital Systems",
    description:
      "Modular foundations that expand smoothly across new branches, catalogs, and user volumes.",
    icon: Layers,
  },
];

export default function WhyChoosePTSSection() {
  return (
    <section
      id="why-pts"
      className="bg-ivory-editorial pts-section relative overflow-x-clip border-t border-[#D5DEE8] text-[#07111F]"
    >
      <div className="pts-container">
        <SectionIndexRail
          chapter="08A"
          label="Why Choose PTS"
          theme="light"
          rightLabel="Institutional Execution Standard"
        />

        <RevealBlock className="mb-5 flex flex-col gap-3 sm:mb-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <h2 className="pts-section-title text-[#07111F]">
              A Single Partner Built for{" "}
              <span className="font-editorial font-normal italic text-[#0077B6]">
                Long-Term Execution.
              </span>
            </h2>
          </div>

          <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
            <p className="pts-lead max-w-sm text-[#475569]">
              Technology, creative direction, and business setup aligned under one roof.
            </p>
            <Link to="/about" className="pts-btn-primary text-xs">
              <span>About PTS</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </RevealBlock>

        <div className="grid grid-cols-1 items-stretch gap-5 lg:grid-cols-12">
          {/* Left Obsidian Studio Feature Frame */}
          <RevealBlock direction="left" className="lg:col-span-5">
            <div className="pts-stage-shell relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-[#1E3A5F] bg-[#040A13] shadow-[0_24px_60px_rgba(4,10,19,0.26)]">
              <ArchitecturalCorners theme="dark" />
              <div>
                <div className="pts-hairline-sweep h-[2px] w-full bg-gradient-to-r from-[#00D9FF] via-[#35E6FF] to-[#3478F6]" />
                <ImageReveal
                  src={MEDIA_PHOTOS.office.whyPtsWorkspace}
                  alt="Pawar Technology Services executive engineering workspace"
                  aspectClassName="aspect-[3/2] w-full"
                  frameAccent
                />
              </div>
              <div className="flex flex-1 flex-col justify-between p-5 text-[#F7F9FC]">
                <div>
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#00D9FF]">
                    Pune Engineering &amp; Consulting Hub
                  </p>
                  <h3 className="mt-1 font-display text-base font-bold leading-snug text-[#F7F9FC] sm:text-lg">
                    Accountable execution from architecture blueprint to rollout.
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#C5D0DC]">
                    Collaborate directly with our engineers, designers, and growth leads inside Boulevard Towers, Camp, Pune.
                  </p>
                </div>
                <Link
                  to="/contact"
                  className="mt-4 inline-flex items-center gap-2 text-xs font-semibold tracking-[0.06em] text-[#35E6FF] transition-colors hover:text-white"
                >
                  <span>Speak With Our Pune Team</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </RevealBlock>

          {/* Right 6-Pillar Architectural Monolith Matrix */}
          <StaggerGrid className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-[#D5DEE8] bg-[#D5DEE8] sm:grid-cols-2 lg:col-span-7">
            {PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <StaggerItem key={pillar.index}>
                  <div className="group relative flex h-full flex-col justify-between bg-[#FFFFFF] p-4 transition-colors duration-200 hover:bg-[#FAFBFD] sm:p-5">
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 top-0 h-[2px] bg-transparent transition-colors duration-200 group-hover:bg-gradient-to-r group-hover:from-[#00D9FF] group-hover:to-[#3478F6]"
                    />
                    <div>
                      <div className="mb-2 flex items-center justify-between">
                        <div className="flex h-8 w-8 items-center justify-center rounded-xl border border-[#D5DEE8] bg-[#FAFBFD] text-[#3478F6] transition-colors group-hover:border-[#040A13] group-hover:bg-[#040A13] group-hover:text-[#35E6FF]">
                          <Icon className="h-4 w-4" strokeWidth={1.7} />
                        </div>
                        <span className="font-editorial text-lg italic text-[#0077B6] tabular-nums">
                          {pillar.index}
                        </span>
                      </div>

                      <h3 className="mb-1 font-display text-sm font-bold leading-snug text-[#07111F] sm:text-base">
                        {pillar.title}
                      </h3>
                      <p className="text-xs leading-relaxed text-[#475569]">
                        {pillar.description}
                      </p>
                    </div>

                    <div className="mt-2.5 flex items-center justify-between border-t border-[#E2E8F0] pt-2">
                      <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#07111F]">
                        {pillar.tag}
                      </span>
                      <span className="h-px w-10 bg-[#D5DEE8] transition-colors duration-200 group-hover:bg-[#0077B6]" />
                    </div>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerGrid>
        </div>
      </div>
    </section>
  );
}

import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import {
  RevealBlock,
  SectionIndexRail,
  SpotlightFrame,
  StaggerGrid,
  StaggerItem,
} from "@/components/common/MotionPrimitives";

export interface RelatedSolutionItem {
  eyebrow: string;
  title: string;
  description: string;
  to: string;
  ctaLabel?: string;
}

interface RelatedSolutionsBandProps {
  chapter?: string;
  railLabel?: string;
  title?: string;
  accentTitle?: string;
  description?: string;
  items: RelatedSolutionItem[];
  theme?: "light" | "dark";
}

/**
 * Curated internal cross-navigation band connecting sibling Services, IT Practices,
 * Products, Industries, and Consultation workflows.
 */
export default function RelatedSolutionsBand({
  chapter = "Next",
  railLabel = "Related Capabilities",
  title = "Explore Connected",
  accentTitle = "PTS Solutions",
  description = "Combine software engineering, digital presence, compliance, and talent systems inside one accountable Pune delivery team.",
  items,
  theme = "light",
}: RelatedSolutionsBandProps) {
  const isDark = theme === "dark";

  return (
    <section
      className={`pts-section border-t ${
        isDark
          ? "border-[#14283D] bg-[#071525] text-white"
          : "border-[#D5DEE8] bg-[#FAFBFD] text-[#07111F]"
      }`}
    >
      <div className="pts-container">
        <SectionIndexRail
          chapter={chapter}
          label={railLabel}
          theme={theme}
          rightLabel="Internal Architecture"
        />

        <RevealBlock className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2
              className={`pts-section-title ${
                isDark ? "text-white" : "text-[#07111F]"
              }`}
            >
              {title}{" "}
              <span
                className={`font-editorial font-normal italic ${
                  isDark ? "text-[#35E6FF]" : "text-[#0077B6]"
                }`}
              >
                {accentTitle}
              </span>
            </h2>
            <p
              className={`pts-lead mt-2 max-w-2xl ${
                isDark ? "text-[#C7D2DE]" : "text-[#475569]"
              }`}
            >
              {description}
            </p>
          </div>
          <Link
            to="/services"
            className={isDark ? "pts-btn-secondary-dark" : "pts-btn-secondary-light"}
          >
            All Services
          </Link>
        </RevealBlock>

        <StaggerGrid className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {items.map((item) => (
            <StaggerItem key={item.to}>
              <SpotlightFrame
                theme={theme}
                className={`flex h-full flex-col justify-between p-6 transition-colors ${
                  isDark
                    ? "pts-glass-dark hover:border-[#00D9FF]/60"
                    : "pts-surface-light hover:border-[#0077B6]/50"
                }`}
              >
                <div>
                  <p
                    className={`font-mono text-xs font-semibold uppercase tracking-[0.14em] ${
                      isDark ? "text-[#00D9FF]" : "text-[#0077B6]"
                    }`}
                  >
                    {item.eyebrow}
                  </p>
                  <h3
                    className={`pts-card-title mt-2 ${
                      isDark ? "text-white" : "text-[#07111F]"
                    }`}
                  >
                    {item.title}
                  </h3>
                  <p
                    className={`mt-2.5 text-sm leading-relaxed ${
                      isDark ? "text-[#C7D2DE]" : "text-[#475569]"
                    }`}
                  >
                    {item.description}
                  </p>
                </div>

                <Link
                  to={item.to}
                  className={`mt-5 inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold transition-colors ${
                    isDark
                      ? "text-[#35E6FF] hover:text-white"
                      : "text-[#0077B6] hover:text-[#07111F]"
                  }`}
                >
                  <span>{item.ctaLabel || "Explore Practice"}</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </SpotlightFrame>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </div>
    </section>
  );
}

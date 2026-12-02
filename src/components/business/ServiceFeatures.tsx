import { RevealBlock, SpotlightFrame, StaggerGrid, StaggerItem } from "@/components/common/MotionPrimitives";
import { Briefcase, Target, MessageSquare, BarChart2 } from "lucide-react";

interface Feature {
  name: string;
  description: string;
  icon: string;
}

interface ServiceFeaturesProps {
  title: string;
  features: Feature[];
}

const iconComponents: Record<string, React.ComponentType<{ className?: string }>> = {
  target: Target,
  "message-square": MessageSquare,
  "bar-chart": BarChart2,
  briefcase: Briefcase,
};

const ServiceFeatures = ({ title, features }: ServiceFeaturesProps) => {
  return (
    <section className="bg-ivory-editorial pts-section overflow-x-clip border-b border-[#D5DEE8]">
      <div className="pts-container">
        <RevealBlock className="text-center">
          <h2 className="pts-section-title text-[#07111F]">
            {title}
          </h2>
        </RevealBlock>
        <div className="mt-12">
          <StaggerGrid className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((feature) => {
              const IconComponent = iconComponents[feature.icon] || Briefcase;
              return (
                <StaggerItem key={feature.name} className="pt-6">
                  <SpotlightFrame
                    theme="light"
                    className="flow-root h-full rounded-2xl border border-[#D5DEE8] bg-white px-6 pb-8 shadow-[0_14px_36px_rgba(4,10,19,0.06)] transition-all hover:border-[#0077B6]/60"
                  >
                    <div className="-mt-6">
                      <div>
                        <span className="inline-flex items-center justify-center rounded-xl border border-[#1E3A5F] bg-[#071525] p-3 text-[#35E6FF] shadow-lg">
                          <IconComponent className="h-6 w-6" />
                        </span>
                      </div>
                      <h3 className="pts-card-title mt-8 text-[#07111F]">
                        {feature.name}
                      </h3>
                      <p className="mt-4 text-sm leading-6 text-[#475569]">
                        {feature.description}
                      </p>
                    </div>
                  </SpotlightFrame>
                </StaggerItem>
              );
            })}
          </StaggerGrid>
        </div>
      </div>
    </section>
  );
};

export default ServiceFeatures;

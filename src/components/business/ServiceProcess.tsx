import { AmbientCyanField, RevealBlock } from "@/components/common/MotionPrimitives";
import { Users, Edit, Send, TrendingUp } from "lucide-react";

interface Step {
  name: string;
  description: string;
  icon: string;
}

interface ServiceProcessProps {
  title: string;
  steps: Step[];
}

const iconComponents: Record<string, React.ComponentType<{ className?: string }>> = {
  users: Users,
  edit: Edit,
  send: Send,
  "trending-up": TrendingUp,
};

const ServiceProcess = ({ title, steps }: ServiceProcessProps) => {
  return (
    <section className="bg-obsidian-cinema relative overflow-x-clip border-b border-[#14283D] pts-section">
      <AmbientCyanField intensity="subtle" />
      <div className="pts-container relative z-10">
        <RevealBlock className="lg:text-center">
          <h2 className="pts-section-title text-white">
            {title}
          </h2>
        </RevealBlock>

        <div className="mt-16">
          <div className="space-y-16">
            {steps.map((step, index) => {
              const IconComponent = iconComponents[step.icon] || Users;
              return (
                <RevealBlock
                  key={step.name}
                  direction={index % 2 === 0 ? "left" : "right"}
                  delay={index * 0.08}
                  className="flex flex-col-reverse lg:grid lg:grid-cols-12 lg:items-center lg:gap-8"
                >
                  <div
                    className={`mt-6 lg:col-span-7 lg:mt-0 ${
                      index % 2 === 0 ? "lg:col-start-1" : "lg:col-start-6"
                    }`}
                  >
                    <h3 className="pts-subsection-title text-white">
                      {step.name}
                    </h3>
                    <p className="pts-lead mt-3 text-[#C7D2DE]">
                      {step.description}
                    </p>
                  </div>
                  <div
                    className={`flex justify-center lg:col-span-5 ${
                      index % 2 === 0 ? "lg:col-start-8" : "lg:col-start-1"
                    }`}
                  >
                    <div className="flex h-20 w-20 items-center justify-center rounded-2xl border border-[#00D9FF]/45 bg-[#071525] text-[#35E6FF] shadow-xl">
                      <IconComponent className="h-10 w-10" />
                    </div>
                  </div>
                </RevealBlock>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServiceProcess;

import { AmbientCyanField, RevealBlock } from "@/components/common/MotionPrimitives";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

interface ServiceCTAProps {
  title: string;
  description: string;
  buttonText: string;
}

const ServiceCTA = ({ title, description, buttonText }: ServiceCTAProps) => {
  return (
    <section className="bg-obsidian-cinema relative overflow-x-clip border-t border-[#14283D] pts-section">
      <AmbientCyanField intensity="subtle" />
      <div className="pts-container relative z-10">
        <RevealBlock className="text-center">
          <h2 className="pts-section-title text-white">
            {title}
          </h2>
          <p className="pts-lead mx-auto mt-3 text-[#C7D2DE]">
            {description}
          </p>
          <div className="mt-8 flex justify-center">
            <Link
              to="/contact"
              className="pts-btn-cyan min-h-[44px]"
            >
              <span>{buttonText}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </RevealBlock>
      </div>
    </section>
  );
};

export default ServiceCTA;

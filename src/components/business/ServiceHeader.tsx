import { AmbientCyanField, RevealBlock } from "@/components/common/MotionPrimitives";

interface ServiceHeaderProps {
  title: string;
  description: string;
  imageUrl: string;
}

const ServiceHeader = ({ title, description, imageUrl }: ServiceHeaderProps) => {
  return (
    <div className="bg-obsidian-cinema relative overflow-x-clip border-b border-[#14283D]">
      <div className="absolute inset-0">
        <img
          className="pts-img-crisp h-full w-full object-cover object-center opacity-20"
          src={imageUrl}
          alt={title}
          loading="eager"
          decoding="async"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#040A13] via-[#071525]/80 to-[#040A13]/60" />
      </div>
      <AmbientCyanField intensity="subtle" />
      <div className="pts-container relative z-10 pb-16 pt-28 sm:pb-24 sm:pt-36">
        <RevealBlock className="text-center">
          <h1 className="pts-page-title text-[#F7F9FC]">
            {title}
          </h1>
          <p className="pts-lead mx-auto mt-6 text-[#C7D2DE]">
            {description}
          </p>
        </RevealBlock>
      </div>
    </div>
  );
};

export default ServiceHeader;

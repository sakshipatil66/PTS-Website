import { RevealBlock, SpotlightFrame, StaggerGrid, StaggerItem } from "@/components/common/MotionPrimitives";

interface Testimonial {
  quote: string;
  author: string;
  company: string;
}

interface ServiceTestimonialsProps {
  testimonials: Testimonial[];
}

const ServiceTestimonials = ({ testimonials }: ServiceTestimonialsProps) => {
  return (
    <section className="overflow-x-clip bg-white pts-section">
      <div className="pts-container">
        <RevealBlock className="mb-12 lg:text-center">
          <h2 className="pts-section-title text-[#07111F]">
            What Our Clients Say
          </h2>
        </RevealBlock>
        <StaggerGrid className="grid grid-cols-1 gap-8 sm:grid-cols-2">
          {testimonials.map((testimonial, index) => (
            <StaggerItem key={index}>
              <SpotlightFrame
                theme="light"
                className="h-full rounded-2xl border border-[#D5DEE8] bg-[#FAFBFD] p-8 shadow-[0_12px_32px_rgba(4,10,19,0.04)] transition-all hover:border-[#0077B6]/60"
              >
                <div className="relative">
                  <svg
                    className="absolute left-0 top-0 h-8 w-8 -translate-x-3 -translate-y-2 transform text-[#0077B6]/25"
                    fill="currentColor"
                    viewBox="0 0 32 32"
                  >
                    <path d="M9.352 4C4.456 7.456 1 13.12 1 19.36c0 5.088 3.072 8.064 6.624 8.064 3.36 0 5.856-2.688 5.856-5.856 0-3.168-2.208-5.472-5.088-5.472-.576 0-1.344.096-1.536.192.48-3.264 3.552-7.104 6.624-9.024L9.352 4zm16.512 0c-4.8 3.456-8.256 9.12-8.256 15.36 0 5.088 3.072 8.064 6.624 8.064 3.264 0 5.856-2.688 5.856-5.856 0-3.168-2.304-5.472-5.184-5.472-.576 0-1.248.096-1.44.192.48-3.264 3.456-7.104 6.528-9.024L25.864 4z" />
                  </svg>
                  <blockquote className="relative">
                    <p className="text-base leading-7 text-[#07111F] sm:text-lg">{testimonial.quote}</p>
                  </blockquote>
                  <footer className="mt-6">
                    <p className="text-base font-semibold text-[#07111F]">
                      {testimonial.author}
                    </p>
                    <p className="text-sm font-medium text-[#0077B6]">
                      {testimonial.company}
                    </p>
                  </footer>
                </div>
              </SpotlightFrame>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </div>
    </section>
  );
};

export default ServiceTestimonials;

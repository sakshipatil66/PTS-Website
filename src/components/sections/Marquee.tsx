import React from 'react';

const Marquee = () => {
  const clientLogos: Array<{ src: string; alt: string; tone: "dark" | "light" }> = [
    { src: "/image/brand/1.png", alt: "Jewelskart India", tone: "dark" },
    { src: "/image/brand/2.png", alt: "Tiksha's Wedding Attire & Rentals", tone: "dark" },
    { src: "/image/brand/3.png", alt: "Swami Vivekananda English Medium School", tone: "light" },
    { src: "/image/brand/4.png", alt: "Risepac LLP", tone: "dark" },
    { src: "/image/brand/5.jpg", alt: "Pawar Wealth Solutions", tone: "dark" },
    { src: "/image/brand/6.jpg", alt: "Celeb Fashion", tone: "dark" },
    { src: "/image/brand/7.jpg", alt: "Pawar Realty & Infrastructure", tone: "dark" },
    { src: "/image/brand/8.jpg", alt: "Edera", tone: "dark" },
    { src: "/image/brand/12.png", alt: "Dharma", tone: "dark" },
    { src: "/image/brand/samarth_logo.png", alt: "Samarth Bags", tone: "dark" },
    { src: "/image/brand/14.png", alt: "MMX Design", tone: "dark" },
    { src: "/image/brand/15.png", alt: "Payal Decor", tone: "dark" },
    { src: "/image/brand/16_removebg.png", alt: "Laxmi Paan", tone: "light" },
    { src: "/image/brand/17.png", alt: "Shree Omkar Infocom Pvt Ltd", tone: "dark" },
  ];

  // Duplicate for seamless loop
  const duplicatedLogos = [...clientLogos, ...clientLogos];

  return (
    <div className="relative overflow-hidden py-8">
      <div className="pts-marquee-track flex w-max items-center">
        {duplicatedLogos.map((logo, index) => (
          <div key={`${logo.src}-${index}`} className="shrink-0 px-4">
            <div
              className={`flex h-28 w-44 items-center justify-center rounded-xl border p-4 shadow-sm transition-all duration-300 hover:scale-105 sm:h-32 sm:w-48 ${
                logo.tone === "light"
                  ? "border-[#D5DEE8] bg-white"
                  : "border-[#1E3A5F] bg-[#071525]"
              }`}
            >
              <img
                src={logo.src}
                alt={logo.alt}
                loading="lazy"
                decoding="async"
                referrerPolicy="no-referrer"
                className="pts-img-crisp max-h-20 max-w-full object-contain opacity-95"
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Marquee;
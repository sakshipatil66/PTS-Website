import React from 'react';

const Marquee = () => {
  const clientLogos = [
    "/image/brand/1.png",
    "/image/brand/2.png",
    "/image/brand/3.png",
    "/image/brand/4.png",
    "/image/brand/5.jpg",
    "/image/brand/6.jpg",
    "/image/brand/7.jpg",
    "/image/brand/8.jpg",
    "/image/brand/12.png",
    "/image/brand/13.png",
    "/image/brand/14.png",
    "/image/brand/15.png",
    "/image/brand/16.png",
    "/image/brand/17.png",
  ];

  // Duplicate for seamless loop
  const duplicatedLogos = [...clientLogos, ...clientLogos];

  return (
    <div className="relative overflow-hidden py-8">
      <div className="pts-marquee-track flex w-max items-center">
        {duplicatedLogos.map((logo, index) => (
          <div key={index} className="shrink-0 px-8">
            <img
              src={logo}
              alt={`Client ${index + 1}`}
              loading="lazy"
              decoding="async"
              referrerPolicy="no-referrer"
              className="pts-img-crisp h-36 w-48 object-contain opacity-90 grayscale transition-all duration-300 hover:scale-105 hover:opacity-100 hover:grayscale-0 sm:h-40 sm:w-52"
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default Marquee;
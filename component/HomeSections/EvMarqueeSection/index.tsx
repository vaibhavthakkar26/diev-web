"use client";
import React from 'react';

const EvMarquee = () => {
  const marqueeItems = [
    "INSTANT TORQUE",
    "REGENERATIVE BRAKING", 
    "QUIET OPERATION",
    "ZERO EMISSIONS",
    "FAST CHARGING",
    "SMART TECHNOLOGY",
    "ECO FRIENDLY",
    "SUSTAINABLE POWER"
  ];

  return (
    <section className="bg-black py-4 sm:py-4 md:py-4 overflow-hidden">
      <div className="relative w-full">
        {/* Marquee Container */}
        <div className="w-full whitespace-nowrap">
          <div className="inline-flex animate-marquee">
            {/* First Set */}
            <div className="inline-flex items-center">
              {marqueeItems.map((item, index) => (
                <span key={`first-${index}`} className="inline-flex items-center text-white font-bold text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl tracking-wider mr-4 sm:mr-8 whitespace-nowrap">
                  {item}
                  <span className="text-[#4d97bc] font-normal mx-4 sm:mx-8">—</span>
                </span>
              ))}
            </div>
            <div className="inline-flex items-center">
              {marqueeItems.map((item, index) => (
                <span key={`second-${index}`} className="inline-flex items-center text-white font-bold text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl tracking-wider mr-4 sm:mr-8 whitespace-nowrap">
                  {item}
                  <span className="text-[#4d97bc] font-normal mx-4 sm:mx-8">—</span>
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes marquee {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }

        .animate-marquee {
          animation: marquee 60s linear infinite;
        }

        @media (max-width: 640px) {
          .animate-marquee {
            animation: marquee 40s linear infinite;
          }
        }

        @media (min-width: 1024px) {
          .animate-marquee {
            animation: marquee 55s linear infinite;
          }
        }
      `}</style>
    </section>
  );
};

export default EvMarquee;

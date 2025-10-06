import Image from "next/image";
import React from "react";
// import heroImg from "@/public/homeHeroImage.png";
import heroImg from "@/public/newHero.jpeg";
import Button from "@/component/ui/Button";

const HeroSection = () => {
  return (
    <section className="relative py-36 sm:py-32 md:py-60 flex items-center overflow-x-hidden">
      {/* Background Image */}
      <Image
        src={heroImg}
        alt="Electric scooter background" 
        fill
        style={{ objectFit: 'cover' }}
        quality={100}
        priority
        className="absolute inset-0 z-0"
      />
      
      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent z-10"></div>
      
      {/* Content */}
      <div className="relative container mx-auto z-20 w-full px-4 py-8 sm:px-6 lg:px-8">
        <div className="container mx-auto">
          <div className="text-center md:text-left max-w-full md:max-w-2xl mx-auto md:mx-0 mt-16">
            <h1 className="font-bold text-white leading-tight drop-shadow-2xl text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-5xl">
              Smart. Stylish. Safe.
            </h1>
            <p
              className="text-gray-200 mb-6 sm:mb-8 leading-relaxed drop-shadow-lg 
                          max-w-full sm:max-w-lg mx-auto md:mx-0
                          text-sm sm:text-base md:text-lg lg:text-xl
                          px-2 sm:px-0"
            >
              Built for the Bold. Powered by Electricity.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center md:justify-start">
              <Button variant="custom" size="md" fullWidth>
                Feel the Electric Thrill
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
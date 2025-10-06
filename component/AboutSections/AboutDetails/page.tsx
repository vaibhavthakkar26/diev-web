"use client";
import React, { useEffect, useRef, useState } from "react";
import plantImage from "@/public/plantImage.png";
import Image from "next/image";
import Button from "@/component/ui/Button";
import { Award, Globe, Users, Zap } from "lucide-react";

type Stat = {
  number: string;
  label: string;
};

const AboutDetails = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [animatedNumbers, setAnimatedNumbers] = useState([0, 0, 0, 0]);
  const sectionRef = useRef(null);
  const statsRef = useRef<HTMLDivElement>(null);

  const stats: Stat[] = [
    {
      number: "5,000+",
      label: "Sq.ft. Plant",
    },
    {
      number: "100+",
      label: "Skilled Professionals",
    },
    {
      number: "100%",
      label: "In-house Assembly",
    },
  ];

  // Extract numeric values from stat numbers
  const getNumericValue = (numberString: string): number => {
    return parseInt(numberString.replace(/[^0-9]/g, ""));
  };

  const targetNumbers = stats.map((stat) => getNumericValue(stat.number));

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  // Animate numbers when component becomes visible
  useEffect(() => {
    if (!isVisible) return;

    const duration = 2000; // 2 seconds animation
    const frameRate = 60; // 60 FPS
    const totalFrames = (duration / 1000) * frameRate;

    let currentFrame = 0;
    const timer = setInterval(() => {
      currentFrame++;
      const progress = currentFrame / totalFrames;

      // Easing function for smooth animation (ease-out)
      const easeOut = 1 - Math.pow(1 - progress, 3);

      const newNumbers = targetNumbers.map((target) =>
        Math.floor(target * easeOut)
      );

      setAnimatedNumbers(newNumbers);

      if (currentFrame >= totalFrames) {
        setAnimatedNumbers(targetNumbers); // Ensure final values are exact
        clearInterval(timer);
      }
    }, 1000 / frameRate);

    return () => clearInterval(timer);
  }, [isVisible]);

  const formatNumber = (num: number, originalString: string): string => {
    if (originalString.includes("+")) {
      return num.toLocaleString() + "+";
    }
    return num.toLocaleString();
  };

  return (
    <section
      ref={sectionRef}
      className="min-h-screen bg-white py-16 px-4 sm:px-6 lg:px-8"
    >
      <div className="container mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Image Section */}
          <div
            className={`relative overflow-hidden rounded-2xl shadow-2xl transform transition-all duration-1000 ease-out ${
              isVisible
                ? "translate-y-0 opacity-100"
                : "translate-y-8 opacity-0"
            }`}
          >
            <div className="aspect-[4/3] bg-gradient-to-br from-gray-100 to-gray-200 relative">
              {/* Placeholder for high-resolution plant image */}
              <Image
                src={plantImage}
                alt="EV Manufacturing Plant"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
            </div>
          </div>

          {/* Content Section */}
          <div
            className={`space-y-6 transform transition-all duration-1000 ease-out delay-300 ${
              isVisible
                ? "translate-y-0 opacity-100"
                : "translate-y-8 opacity-0"
            }`}
          >
            {/* Heading */}
            <div className="space-y-3">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-black leading-tight">
                Where Ideas
                <span className="block text-gray-700">Become Machines.</span>
              </h2>

              <h4 className="text-lg sm:text-xl lg:text-xl text-gray-600 font-light leading-relaxed">
                Precision, passion, and performance 
                <br className="hidden sm:block" />
                all begin at our in-house facility
              </h4>
            </div>

            {/* Description */}
            <div className="space-y-4">
              <p className="text-base sm:text-lg text-gray-700 leading-relaxed">
                Hidden behind the clean lines of our scooters is a powerhouse of
                innovation — our state-of-the-art manufacturing plant. Designed
                to blend technology with sustainability, this is where our
                journey begins. From ideation and engineering to assembly and
                rigorous testing, every vehicle is built in-house with precision
                and pride.
              </p>
            </div>

            {/* CTA Button */}
            {/* <div className="pt-2">
              <button className="group relative inline-flex items-center justify-center px-8 py-4 text-lg font-semibold text-black bg-white border-2 border-black rounded-full overflow-hidden transition-all duration-300 ease-out hover:bg-black hover:text-white hover:shadow-xl hover:scale-105 active:scale-95">
                <span className="relative z-10 transition-transform duration-300 group-hover:translate-x-1">
                  Learn More
                </span>
                <svg
                  className="ml-2 w-5 h-5 transition-transform duration-300 group-hover:translate-x-1"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17 8l4 4m0 0l-4 4m4-4H3"
                  />
                </svg>
                <div className="absolute inset-0 bg-black transform scale-x-0 origin-left transition-transform duration-300 group-hover:scale-x-100"></div>
              </button>
            </div> */}
            {/* <Button variant="outline">Learn More</Button> */}
          </div>
        </div>

        {/* Stats Section */}
        <div ref={statsRef} className="bg-white py-12 sm:py-16 lg:py-18">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 sm:gap-12">
              {stats.map((stat, index) => (
                <div key={index} className="text-center relative">
                  {/* Large Background Number */}
                  <div className="relative">
                    <div className="text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-bold text-gray-200 leading-none select-none">
                      {formatNumber(
                        animatedNumbers[index],
                        stat.number
                      ).replace(/[^0-9]/g, "")}
                    </div>
                    {/* Overlay Number */}
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 leading-none">
                        {formatNumber(animatedNumbers[index], stat.number)}
                      </div>
                    </div>
                  </div>
                  {/* Label */}
                  <div className="mt-4 text-sm sm:text-base lg:text-lg text-gray-600 font-medium">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutDetails;

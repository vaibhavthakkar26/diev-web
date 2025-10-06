"use client";
import React, { ReactNode, useState, useRef, useEffect } from "react";
import { ChevronDown, ChevronUp, Users, Zap, Award, Globe } from "lucide-react";

type Stat = {
  icon: React.ReactElement;
  number: string;
  label: string;
  color: string;
};

type FAQ = {
  question: string;
  answer: string;
};

const FAQandNumberSection: React.FC = () => {
  const [openFAQ, setOpenFAQ] = useState<number | null>(0);
  const [isVisible, setIsVisible] = useState(false);
  const [animatedNumbers, setAnimatedNumbers] = useState([0, 0, 0, 0]);
  const statsRef = useRef<HTMLDivElement>(null);

  const stats: Stat[] = [
    {
      icon: <Users className="w-10 h-10 text-[#4d97bc]" />,
      number: "500+",
      label: "Riders Across India",
      color: "text-[#4d97bc]",
    },
    {
      icon: <Zap className="w-8 h-8 sm:w-10 sm:h-10 text-[#4d97bc]" />,
      number: "240+",
      label: "Charger Stations",
      color: "text-yellow-400",
    },
    {
      icon: <Award className="w-10 h-10 text-[#4d97bc]" />,
      number: "158+",
      label: "Skilled Technicians",
      color: "text-[#4d97bc]",
    },
    {
      icon: <Globe className="w-10 h-10 text-[#4d97bc]" />,
      number: "20+",
      label: "Market Presence",
      color: "text-[#4d97bc]",
    },
  ];

  const faqs: FAQ[] = [
    {
      question: "How Do I charge an Electric Scooter ?",
      answer:
        "There are three convenient ways to charge your Diev electric scooter Portable Charger: Use the portable charger provided with your scooter, which can be plugged into any standard 5-amp socket at charging a mobile phone. Fast-Charging Grids: Access fast-charging grids, we are constantly working on creating and delivering fast charging infrastructure for DIEV Users Public Charging Points: Charge at public spaces such as apartment complexes, malls, university campuses, and office buildings equipped with Diev Neighborhood charging stations.",
    },
    {
      question: "Can I use an Electric Scooter if i Live in an Apartment?",
      answer:
        "Yes, you just need a 5-amp socket at your parking slot. You can conveniently charge your Diev Scooter using the portable charger in any apartment with a basic electricity connection in the parking area.",
    },
    {
      question:
        "Do I need's Driver License, Helmet and Registration to Use and Electric Scooter?",
      answer:
        "A Diev electric scooter is subject to the same Central and State road safety laws as any other scooter. Therefore, a valid driver’s license, registration, and helmet are absolutely mandatory for riding a Diev electric scooter.",
    },
    {
      question: "Why do Electric Scooters have Riding Modes?",
      answer:
        "Diev electric scooters offer various riding modes to cater to the diverse needs of its riders. If you prioritize more range, you can choose Smart ECO or Eco Mode. For higher acceleration and speed, switch to modes like Level 1, 2 & 3.",
    },
    {
      question: "can Electric Scooters be used in the rain?",
      answer:
        "Diev electric scooter batteries are IP67 rated, making them water-resistant. Even the electronic dashboard is water-resistant, ensuring reliable performance. Whether it’s heavy rain or extreme heat, riding a Diev scooter is worry-free.",
    },
  ];

  // Extract numeric values from stat numbers
  const getNumericValue = (numberString: string): number => {
    return parseInt(numberString.replace(/[^0-9]/g, ""));
  };

  const targetNumbers = stats.map((stat) => getNumericValue(stat.number));

  // Intersection Observer to detect when stats section is in view
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !isVisible) {
          setIsVisible(true);
        }
      },
      {
        threshold: 0.5, // Trigger when 50% of the component is visible
        rootMargin: "0px 0px -50px 0px", // Add some margin to trigger a bit earlier
      }
    );

    if (statsRef.current) {
      observer.observe(statsRef.current);
    }

    return () => {
      if (statsRef.current) {
        observer.unobserve(statsRef.current);
      }
    };
  }, [isVisible]);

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

  const toggleFAQ = (index: number) => {
    setOpenFAQ(openFAQ === index ? null : index);
  };

  return (
    <div className="bg-white py-8 sm:py-12 lg:py-16">
      {/* Stats Section */}
      <div ref={statsRef} className="bg-white py-12 sm:py-16 lg:py-10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-12">
            {stats.map((stat, index) => (
              <div key={index} className="text-center relative">
                {/* Large Background Number */}
                <div className="relative">
                  <div className="text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-bold text-gray-200 leading-none select-none">
                    {formatNumber(animatedNumbers[index], stat.number).replace(
                      /[^0-9]/g,
                      ""
                    )}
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

      {/* FAQ Section */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="py-8 sm:py-12 lg:py-16">
          {/* FAQ Header */}
          <div className="mb-8 sm:mb-12">
            <div className="inline-block bg-gray-200 text-gray-700 text-sm px-4 py-2 rounded-full mb-4">
              Do You Have
            </div>
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900">
                Any questions?
              </h2>
            </div>
          </div>

          {/* FAQ Grid */}
          <div className="grid grid-cols-1 gap-4 sm:gap-6">
            {faqs.map((faq, index) => (
              <div key={index} className="border-b border-gray-300 pb-4">
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full text-left flex justify-between items-start py-3 sm:py-4 hover:text-gray-600 transition-colors group"
                >
                  <span className="font-medium text-gray-900 pr-4 text-sm sm:text-base leading-relaxed">
                    {faq.question}
                  </span>
                  <div className="flex-shrink-0 mt-1">
                    {openFAQ === index ? (
                      <ChevronUp className="w-4 h-4 sm:w-5 sm:h-5 text-gray-500 group-hover:text-gray-700 transition-colors" />
                    ) : (
                      <ChevronDown className="w-4 h-4 sm:w-5 sm:h-5 text-gray-500 group-hover:text-gray-700 transition-colors" />
                    )}
                  </div>
                </button>
                {openFAQ === index && (
                  <div className="pb-3 sm:pb-4 pr-6 sm:pr-8 animate-in slide-in-from-top-2 duration-200">
                    <p className="text-gray-600 text-xs sm:text-sm leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default FAQandNumberSection;

"use client";
import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import ZeroEmission from "@/public/feature_img/zero-emmission.png";
import EVScooter from "@/public/feature_img/EV-Scooter.png";
import BatteryIcon from "@/public/feature_img/battery.png";
import ConnectEV from "@/public/feature_img/connect-EV.png";
import CostSavings from "@/public/feature_img/cost-savings.png";
import Range from "@/public/feature_img/range.png";

import { renderAnimatedText } from "@/component/utils/renderAnimatedtext";
import Button from "@/component/ui/Button";
import BookDrive from "@/component/Modals/BookTestDrive";

const WhyUsSection = () => {
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);
  const [isBookDriveOpen, setIsBookDriveOpen] = useState(false);
  const titleLines = ["For Cleaner and", "Brighter Future"];

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { threshold: 0.2 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => {
      if (sectionRef.current) observer.unobserve(sectionRef.current);
    };
  }, []);

  const items = [
    {
      id: 1,
      icon: ZeroEmission,
      alt: "Zero Emission Icon",
      text: "DIEV vehicles produce zero emissions, contributing to a healthier environment for future generations.",
    },
    {
      id: 2,
      icon: BatteryIcon,
      alt: "Battery Icon",
      text: "Our cutting-edge battery-swapping technology allows you to exchange a depleted battery for a fully charged one within minutes. Whether you're on a tight schedule or exploring new destinations, DIEV keeps you moving.",
    },
    {
      id: 3,
      icon: ConnectEV,
      alt: "Connected EV Icon",
      text: "Equipped with GPS and 5G, DIEV vehicles offer real-time tracking, advanced navigation, and instant reporting for a safer and smarter ride.",
    },
    {
      id: 4,
      icon: CostSavings,
      alt: "Cost Savings Icon",
      text: "Lower operational costs mean you save significantly on fuel and maintenance expenses compared to traditional vehicles.",
    },
    {
      id: 5,
      icon: EVScooter,
      alt: "EV Scooter Icon",
      text: "Built to last, DIEV's ergonomic designs and sturdy floor battery layout ensure a smooth and stable ride every time. Instant torque for smooth and powerful acceleration.",
    },
    {
      id: 6,
      icon: Range,
      alt: "Range Icon",
      text: "Each fully charged battery provides more than 100 km of range. With our network of swapping stations, range anxiety is a thing of the past.",
    },
  ];

  const handleBookDriveClick = (e: React.MouseEvent) => {
    e.preventDefault();
    setIsBookDriveOpen(true);
  };

  // Handle closing the Book Drive modal
  const handleCloseBookDrive = () => {
    setIsBookDriveOpen(false);
  };

  return (
    <>
      <section ref={sectionRef} className="py-12 bg-white overflow-x-hidden">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          {/* Title */}
          <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center mb-8 sm:mb-12 gap-4">
            <div className="flex-1">
              <div className="inline-block bg-gray-200 text-gray-700 text-sm px-4 py-2 rounded-full mb-4">
                Why Choose Us
              </div>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-bold text-gray-900 leading-tight">
                {titleLines.map((line, idx) => (
                  <div key={idx}>{renderAnimatedText(line, isVisible)}</div>
                ))}
              </h2>
            </div>
          </div>

          {/* Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {items.map((item, index) => {
              return (
                <div
                  key={item.id}
                  className={`flex items-start gap-4 p-6 bg-white border border-gray-100 rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 ${
                    isVisible
                      ? "opacity-100 translate-y-0"
                      : "opacity-0 translate-y-6"
                  }`}
                  style={{
                    transitionDelay: `${index * 100}ms`,
                  }}
                >
                  {/* Image Container */}
                  <div className="w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0">
                    <div className="w-8 h-8 relative">
                      <Image
                        src={item.icon}
                        alt={item.alt}
                        fill
                        className="object-contain"
                        sizes="24px"
                      />
                    </div>
                  </div>
                  <p className="text-gray-700 text-base font-medium">
                    {item.text}
                  </p>
                </div>
              );
            })}
          </div>

          {/* CTA */}
          <div
            className={`mt-16 text-center transition-all duration-1000 opacity-100 translate-y-0"
            }`}
          >
            <h3 className="text-2xl font-semibold text-gray-900 mb-4">
              Ready to Make the Switch?
            </h3>
            <div onClick={handleBookDriveClick} className="w-full">
              <Button variant="outline" size="md">
                Book Your Test Ride Today
              </Button>
            </div>
          </div>
        </div>
      </section>
      <BookDrive isOpen={isBookDriveOpen} onClose={handleCloseBookDrive} />
    </>
  );
};

export default WhyUsSection;

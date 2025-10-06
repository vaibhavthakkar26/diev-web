'use client'
import React, { useState, useEffect } from "react";

const Advantages = () => {
  const [visibleItems, setVisibleItems] = useState<number[]>([]);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const advantages = [
    {
      title: "No Waiting Time",
      description:
        "Our cutting-edge battery-swapping technology allows you to exchange a depleted battery for a fully charged one within minutes. Whether you're on a tight schedule or exploring new destinations, DIEV keeps you moving.",
    },
    {
      title: "Unparalleled Range",
      description:
        "Each fully charged battery provides more than 100 km of range. With our network of swapping stations, range anxiety is a thing of the past.",
    },
    {
      title: "Eco-Friendly Commute",
      description:
        "DIEV vehicles produce zero emissions, contributing to a healthier environment for future generations.",
    },
    {
      title: "Smart Connectivity",
      description:
        "Equipped with GPS and 5G, DIEV vehicles offer real-time tracking, advanced navigation, and instant reporting for a safer and smarter ride.",
    },
    {
      title: "Cost Savings",
      description:
        "Lower operational costs mean you save significantly on fuel and maintenance expenses compared to traditional vehicles.",
    },
    {
      title: "Unmatched Durability and Comfort",
      description:
        "Built to last, DIEV's ergonomic designs and sturdy floor battery layout ensure a smooth and stable ride every time.",
    },
  ];

  useEffect(() => {
    // Stagger the appearance of items
    advantages.forEach((_, index) => {
      setTimeout(() => {
        setVisibleItems(prev => [...prev, index]);
      }, index * 200);
    });
  }, []);

  const RedStar = ({ index, isHovered }: {index: number, isHovered: boolean}) => (
    <div className="relative">
      <svg
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        className={`text-red-500 flex-shrink-0 mt-1 transition-all duration-300 ${
          isHovered ? 'scale-110 rotate-12' : 'scale-100 rotate-0'
        }`}
        style={{
          filter: isHovered ? 'drop-shadow(0 0 8px rgba(239, 68, 68, 0.4))' : 'none'
        }}
      >
        <path
          d="M12 2L13.09 8.26L20 9L13.09 9.74L12 16L10.91 9.74L4 9L10.91 8.26L12 2Z"
          fill="currentColor"
        />
      </svg>
      
      {/* Pulse animation ring */}
      <div 
        className={`absolute inset-0 border border-red-300 rounded-full transition-all duration-500 ${
          isHovered ? 'scale-125 opacity-0' : 'scale-100 opacity-0'
        }`}
      />
    </div>
  );

  return (
    <div className="w-full bg-white py-12 px-4 sm:px-6 lg:px-8 overflow-hidden">
      <style jsx>{`
        @keyframes pulse-ring {
          0% {
            transform: scale(1);
            opacity: 0.3;
          }
          100% {
            transform: scale(2);
            opacity: 0;
          }
        }
        
        @keyframes slideInLeft {
          from {
            opacity: 0;
            transform: translateX(-50px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        
        @keyframes float {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-5px);
          }
        }
      `}</style>
      
      <div className="container mx-auto">
        {/* Heading and Description */}
        <div className="text-center mb-12 transform transition-all duration-1000 opacity-100 translate-y-0">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 hover:scale-105 transition-transform duration-300">
            Why DIEV is Your Perfect Ride Partner
          </h2>
          <p className="mt-4 text-lg text-gray-600 hover:text-gray-800 transition-colors duration-300">
            Choosing DIEV isn't just a purchase; it's a commitment to smarter, greener, and more efficient travel. Here's why DIEV stands out:
          </p>
        </div>

        {/* Advantages List */}
        <div className="space-y-6 sm:space-y-8">
          {advantages.map((advantage, index) => (
            <div
              key={index}
              className={`flex items-start gap-4 sm:gap-6 cursor-pointer group transition-all duration-500 ${
                visibleItems.includes(index)
                  ? 'opacity-100 translate-x-0'
                  : 'opacity-0 -translate-x-10'
              } ${
                hoveredIndex === index
                  ? 'transform scale-102 translate-x-1'
                  : 'transform scale-100 translate-x-0'
              }`}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
              style={{
                transitionDelay: `${index * 100}ms`
              }}
            >
              <RedStar index={index} isHovered={hoveredIndex === index} />
              
              <div className="flex-1 overflow-hidden">
                <p className={`text-lg sm:text-xl lg:text-2xl font-semibold text-gray-800 transition-all duration-300 ${
                  hoveredIndex === index 
                    ? 'text-gray-900' 
                    : 'text-gray-800'
                }`}>
                  <span className={`inline-block transition-all duration-200 ${
                    hoveredIndex === index ? 'scale-105' : 'scale-100'
                  }`}>
                    {index + 1}.
                  </span>
                  <span className="ml-2">{advantage.title}</span>
                </p>
                
                <div className="overflow-hidden">
                  <p className={`text-base sm:text-lg text-gray-600 mt-1 transition-all duration-300 ${
                    hoveredIndex === index
                      ? 'text-gray-700'
                      : 'text-gray-600'
                  }`}>
                    {advantage.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        {/* Floating elements for ambient motion */}
        <div className="fixed top-20 right-10 opacity-10 pointer-events-none">
          <div 
            className="w-4 h-4 bg-gray-400 rounded-full"
            style={{
              animation: 'float 3s ease-in-out infinite',
              animationDelay: '0s'
            }}
          />
        </div>
        <div className="fixed top-40 right-32 opacity-10 pointer-events-none">
          <div 
            className="w-3 h-3 bg-gray-400 rounded-full"
            style={{
              animation: 'float 4s ease-in-out infinite',
              animationDelay: '1s'
            }}
          />
        </div>
        <div className="fixed top-60 right-20 opacity-10 pointer-events-none">
          <div 
            className="w-2 h-2 bg-gray-400 rounded-full"
            style={{
              animation: 'float 5s ease-in-out infinite',
              animationDelay: '2s'
            }}
          />
        </div>
      </div>
    </div>
  );
};

export default Advantages;
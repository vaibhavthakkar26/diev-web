'use client'
import Image from "next/image";

import React, { useState, useEffect } from "react";
import EvCharge from "@/public/bike-charge.png"

const BatteryInfo = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const handleMouseMove = (e: { currentTarget: { getBoundingClientRect: () => any; }; clientX: number; clientY: number; }) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setMousePosition({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  return (
    <div className="relative min-h-screen bg-white flex items-center justify-center p-4 overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-blue-100 rounded-full opacity-30 animate-pulse delay-1000"></div>
        {/* <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-gradient-to-r from-lime-200 to-blue-200 rounded-full opacity-10 animate-spin slow-spin"></div> */}
      </div>

      <div className="relative w-full container container">
        <div 
          className={`bg-white rounded-2xl md:rounded-3xl p-6 md:p-8 lg:p-12 relative overflow-hidden shadow-2xl border border-gray-100 transition-all duration-1000 transform ${
            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
          }`}
          onMouseMove={handleMouseMove}
          style={{
            background: `radial-gradient(600px circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(34, 197, 94, 0.1), transparent 40%)`
          }}
        >
          {/* Floating particles */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            {[...Array(6)].map((_, i) => (
              <div
                key={i}
                className={`absolute w-2 h-2 bg-lime-400 rounded-full opacity-30 animate-bounce`}
                style={{
                  left: `${20 + i * 15}%`,
                  top: `${10 + i * 12}%`,
                  animationDelay: `${i * 0.5}s`,
                  animationDuration: `${2 + i * 0.3}s`
                }}
              ></div>
            ))}
          </div>

          {/* Subtle gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-br from-lime-50/30 via-transparent to-blue-50/30 pointer-events-none"></div>

          <div className="relative z-10 grid lg:grid-cols-2 gap-6 md:gap-8 lg:gap-12 items-center">
            {/* Left Content */}
            <div className="text-gray-900 space-y-4 md:space-y-6 lg:order-1 order-2">
              <div 
                className={`space-y-3 md:space-y-4 transition-all duration-700 delay-300 transform ${
                  isVisible ? 'translate-x-0 opacity-100' : '-translate-x-8 opacity-0'
                }`}
              >
                <p className="text-gray-600 text-md md:text-xl leading-relaxed">
                  We've developed a smart charging system exclusively for our EV
                  scooters. Each charger is uniquely paired with your scooter,
                  ensuring no one else can use it. This not only protects your
                  investment but also extends the life of your charger.
                </p>
              </div>

              <div 
                className={`space-y-1 md:space-y-2 transition-all duration-700 delay-500 transform ${
                  isVisible ? 'translate-x-0 opacity-100' : '-translate-x-8 opacity-0'
                }`}
              >
                <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold leading-tight text-gray-800">
                  LEARN ABOUT OUR
                </h1>
               
                <div className="flex items-center gap-2">
                  <h3 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-lime-500">
                   CHARGING OPTIONS
                  </h3>
                  <div className="w-6 h-6 sm:w-8 sm:h-8 bg-lime-500 rounded-full flex items-center justify-center ml-2 shadow-lg">
                    <svg
                      className="w-3 h-3 sm:w-4 sm:h-4 text-white animate-pulse"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Image */}
            <div 
              className={`lg:order-2 order-1 transition-all duration-700 delay-200 transform ${
                isVisible ? 'translate-x-0 opacity-100 scale-100' : 'translate-x-8 opacity-0 scale-95'
              }`}
            >
              <div className="relative group">
                <div className="bg-gradient-to-br from-gray-100 to-gray-50 backdrop-blur-sm rounded-3xl p-1 border border-gray-200 shadow-xl group-hover:shadow-2xl group-hover:scale-105 transition-all duration-500">
                  <div className="aspect-[4/3] rounded-2xl overflow-hidden relative">
                    <div className="w-full h-full relative overflow-hidden">
                      <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent z-10"></div>
                      <Image
                        src={EvCharge}
                        alt="EV Charge"
                        className="w-full h-full object-cover rounded-2xl group-hover:scale-110 transition-transform duration-700"
                      />
                      {/* Energy waves overlay */}
                      <div className="absolute inset-0 flex items-center justify-center z-10 pointer-events-none">
                        {[...Array(2)].map((_, i) => (
                          <div
                            key={i}
                            className="absolute w-20 h-20 md:w-32 md:h-32 border border-lime-400/30 rounded-full animate-ping"
                            style={{
                              animationDelay: `${i * 1}s`,
                              animationDuration: '3s'
                            }}
                          ></div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Hover effect overlay */}
                {/* <div className="absolute inset-0 bg-gradient-to-br from-lime-400/0 to-blue-400/0 group-hover:from-lime-400/10 group-hover:to-blue-400/10 rounded-3xl transition-all duration-500 pointer-events-none"></div> */}
              </div>
            </div>
          </div>
         </div>
      </div>

      <style jsx>{`
        .slow-spin {
          animation: spin 20s linear infinite;
        }
        @keyframes spin {
          from { transform: translate(-50%, -50%) rotate(0deg); }
          to { transform: translate(-50%, -50%) rotate(360deg); }
        }
      `}</style>
    </div>
  );
};

export default BatteryInfo;
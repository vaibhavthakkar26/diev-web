'use client'
import React from 'react'
import { motion } from 'framer-motion'
import Image from 'next/image'

interface HeroSectionProps {
  vehicle: {
    heroTitle: string;
    heroBgImage: string;
    heroMainImage: string;
  };
}

const HeroSection: React.FC<HeroSectionProps> = ({ vehicle }) => {
  return (
    <div className="relative w-full h-screen bg-white overflow-hidden flex items-center justify-center px-4 sm:px-6 lg:px-8">
      {/* Background image */}
      <Image 
        src={vehicle.heroBgImage} 
        alt="Hero Background"
        fill
        priority
        className="object-cover z-0"
      />

      <div className="relative w-full container flex flex-col items-center justify-center z-10 pt-8 sm:pt-12 md:pt-16 lg:pt-20">
        
        {/* Hero Title with fade-in animation */}
        <motion.h1 
          className="absolute text-[18vw] xs:text-[16vw] sm:text-[14vw] md:text-[12vw] lg:text-[10vw] xl:text-[8vw] 2xl:text-[140px] font-bold text-[#4B5563] z-0 leading-none top-[25%] xs:top-[10%] sm:top-[12%] md:top-[15%] lg:top-[17%] text-center font-serif whitespace-nowrap"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ 
            duration: 1.2, 
            delay: 0.3, 
            ease: "easeOut" 
          }}
        >
          {vehicle.heroTitle}
        </motion.h1>

      
        {/* Scooter Image Container with slide-in from left animation */}
        <motion.div 
          className="relative w-[95vw] xs:w-[90vw] sm:w-[85vw] md:w-[75vw] lg:w-[65vw] xl:w-[950px] aspect-[3/2] z-10 mt-35 xs:mt-20 sm:mt-24 md:mt-28 lg:mt-35 xl:mt-[105px]"
          initial={{ opacity: 0, x: "100%" }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ 
            duration: 1.5, 
            delay: 0.8, 
            ease: "easeOut" 
          }}
        >
          <Image 
            src={vehicle.heroMainImage} 
            alt="Scooter Image"
            fill
            priority
            className="object-contain"
            sizes="(max-width: 475px) 95vw, (max-width: 640px) 90vw, (max-width: 768px) 85vw, (max-width: 1024px) 75vw, (max-width: 1280px) 65vw, 950px"
          />
        </motion.div>
        
      </div>
    </div>
  )
}

export default HeroSection
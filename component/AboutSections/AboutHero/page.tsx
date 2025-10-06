'use client';
import React, { useEffect, useState } from "react";
import Image from "next/image";
import BackgroundPattern from "@/public/AboutHero.png"; // Adjust to your actual path

const AboutHero = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 300);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section className="relative h-screen w-full overflow-hidden bg-white">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src={BackgroundPattern}
          alt="EV pattern background"
          fill
          className="object-cover"
          priority
        />
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full px-4 text-center max-w-5xl mx-auto">
        {/* Label */}
        <span
          className={`text-sm sm:text-base tracking-widest text-gray-500 uppercase mb-4 transition-all duration-1000 ${
            visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          DIEV
        </span>

        {/* Title */}
        <h1
          className={`font-semibold leading-tight text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl transition-all duration-1000 delay-200 ${
            visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
          <div className="space-y-3">
            <div className="text-gray-500">Less Emission.</div>
            <div className="text-black font-bold">More Motion.</div>
          </div>
        </h1>

        {/* Description */}
        <p
          className={`mt-6 text-base sm:text-lg md:text-xl text-gray-700 font-light max-w-3xl transition-all duration-1000 delay-400 ${
            visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          With precision-crafted EV scooters and forward-thinking design, DIEV leads the path to a smarter, cleaner future of urban mobility.
        </p>

        {/* Scroll Indicator */}
        <div
          className={`mt-12 flex flex-col items-center text-sm text-gray-500 uppercase tracking-wider transition-all duration-1000 delay-700 ${
            visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          <span>Scroll to Discover</span>
          <div className="w-px h-6 bg-gray-400 mt-2 mb-1"></div>
          <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
        </div>
      </div>
    </section>
  );
};

export default AboutHero;


// import React from "react";
// import Image from "next/image";
// import AboutHeroImg from "@/public/logo.png";

// const AboutHero = () => {
//   const YOUTUBE_VIDEO_ID = "z_eaaTI1uzM";
  
//   return (
//     <section className="relative h-screen w-full overflow-hidden">
//       {/* YouTube Video Background */}
//       <div className="absolute inset-0 overflow-hidden">
//         <iframe
//           src={`https://www.youtube.com/embed/${YOUTUBE_VIDEO_ID}?autoplay=1&mute=1&loop=1&playlist=${YOUTUBE_VIDEO_ID}&controls=0&showinfo=0&rel=0&iv_load_policy=3&modestbranding=1&disablekb=1&fs=0&cc_load_policy=0&playsinline=1&enablejsapi=0`}
//           title="Background Video"
//           className="absolute pointer-events-none"
//           style={{
//             top: '50%',
//             left: '50%',
//             width: '100vw',
//             height: '56.25vw', // 16:9 aspect ratio
//             minHeight: '100vh',
//             minWidth: '177.78vh', // 16:9 aspect ratio
//             transform: 'translate(-50%, -50%)',
//           }}
//           frameBorder="0"
//           allow="autoplay; encrypted-media"
//           allowFullScreen
//         />
        
//         {/* Fallback image for when video fails to load */}
//         <Image
//           src={AboutHeroImg}
//           alt="Sustainable technology background"
//           fill
//           className="object-cover"
//           priority
//           style={{ zIndex: -1 }}
//         />
      
//       </div>


//     </section>
//   );
// };

// export default AboutHero;
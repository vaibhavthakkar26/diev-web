// 'use client';

// import React, { useRef } from 'react';
// import { motion, useInView } from 'framer-motion';
// import { ArrowRight } from 'lucide-react';
// import Image from 'next/image';
// import mainImage from '@/public/feature_middle.png';
// import leafIcon from '../../commons/Icons/leaf-svgrepo-com.svg';
// import roadIcon from '../../commons/Icons/road-svgrepo-com.svg';
// import thunderIcon from '../../commons/Icons/thunder-svgrepo-com.svg';
// import muteIcon from '../../commons/Icons/mute-3-svgrepo-com.svg';

// const AdvancedFeatureSection = () => {
//   const sectionRef = useRef(null);
//   const isInView = useInView(sectionRef, { once: true, amount: 0.1 });

//   const features = [
//     {
//       id: '01',
//       title: 'Electric Drive',
//       description: 'Advanced electric motor technology delivering instant torque and smooth acceleration for an unparalleled driving experience.',
//       icon: thunderIcon,
//       position: 'top-left',
//       color: 'bg-green-500'
//     },
//     {
//       id: '02',
//       title: 'Silent Power',
//       description: 'Whisper-quiet operation that transforms your daily commute into a peaceful, refined journey.',
//       icon: muteIcon,
//       position: 'bottom-left',
//       color: 'bg-green-500'
//     },
//     {
//       id: '03',
//       title: 'Zero Emissions',
//       description: 'Completely emission-free driving that contributes to a cleaner environment and sustainable future.',
//       icon: leafIcon,
//       position: 'top-right',
//       color: 'bg-green-500'
//     },
//     {
//       id: '04',
//       title: 'Longer Range',
//       description: 'Extended battery life and efficient energy management for worry-free long-distance travel.',
//       icon: roadIcon,
//       position: 'bottom-right',
//       color: 'bg-green-500'
//     }
//   ];

//   // Animation variants
//   const containerVariants = {
//     hidden: { opacity: 0 },
//     visible: {
//       opacity: 1,
//       transition: {
//         staggerChildren: 0.2,
//         delayChildren: 0.1
//       }
//     }
//   };

//   const itemVariants = {
//     hidden: {
//       opacity: 0,
//       y: 30,
//       scale: 0.9
//     },
//     visible: {
//       opacity: 1,
//       y: 0,
//       scale: 1,
//       transition: {
//         duration: 0.6,
//         ease: [0.25, 0.1, 0.25, 1]
//       }
//     }
//   };

//   const imageVariants = {
//     hidden: {
//       opacity: 0,
//       scale: 0.8,
//       rotateY: -15
//     },
//     visible: {
//       opacity: 1,
//       scale: 1,
//       rotateY: 0,
//       transition: {
//         duration: 1,
//         ease: [0.25, 0.1, 0.25, 1]
//       }
//     }
//   };

//   const featureVariants = (index: number) => ({
//     hidden: { opacity: 0, y: 50 },
//     visible: {
//       opacity: 1,
//       y: 0,
//       transition: { delay: (index + 2) * 0.2 + 0.3, duration: 0.5 }
//     }
//   });

//   const iconVariants = {
//     rest: { scale: 1, rotate: 0 },
//     hover: {
//       scale: 1.1,
//       rotate: 5,
//       transition: {
//         duration: 0.2,
//         ease: "easeOut"
//       }
//     }
//   };

//   return (
//     <section ref={sectionRef} className="py-16 md:py-20 lg:py-24 px-4 bg-gradient-to-br from-gray-50 to-white overflow-hidden">
//       <div className="container mx-auto">
//         {/* Header */}
//         <motion.div
//           className="flex flex-col sm:flex-row sm:justify-between sm:items-end mb-6 md:mb-6 gap-6"
//           variants={containerVariants}
//           initial="hidden"
//           animate={isInView ? "visible" : "hidden"}
//         >
//           <motion.div variants={itemVariants}>
//             <motion.h2
//               className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 leading-tight"
//               initial={{ opacity: 0, y: -20 }}
//               animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: -20 }}
//               transition={{ duration: 0.6, delay: 0.1 }}
//             >
//               Advanced Features
//             </motion.h2>
//             <motion.div
//               className="w-20 h-1 bg-[#4d97bc] mt-4"
//               initial={{ width: 0 }}
//               animate={isInView ? { width: 80 } : { width: 0 }}
//               transition={{ duration: 0.8, delay: 0.3 }}
//             />
//           </motion.div>

//           <motion.button
//             className="group text-[#4d97bc] hover:text-[#76a1bc] font-semibold flex items-center gap-2 transition-all duration-300"
//             variants={itemVariants}
//             whileTap={{ scale: 0.95 }}
//           >
//             Discover all features
//             <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
//           </motion.button>
//         </motion.div>

//         {/* Main Content */}
//         <motion.div
//           className="relative"
//           variants={containerVariants}
//           initial="hidden"
//           animate={isInView ? "visible" : "hidden"}
//         >
//           {/* Desktop Layout (lg+) */}
//           <div className="hidden lg:block">
//             <div className="grid grid-cols-3 gap-8 xl:gap-12 items-center my-12">
//               {/* Left Features */}
//               <div className="space-y-16">
//                 {features.slice(0, 2).map((feature, index) => (
//                   <motion.div
//                     key={feature.id}
//                     className="flex items-start gap-6 justify-end"
//                     variants={featureVariants(index)}
//                     initial="hidden"
//                     animate={isInView ? "visible" : "hidden"}
//                     transition={{ delay: index * 0.2 + 0.3 }}
//                   >
//                     <div className="max-w-sm text-right">
//                       <div className="flex items-center gap-3 mb-4 justify-end">
//                         <span className="text-sm font-medium text-gray-400">{feature.id}</span>
//                         <h3 className="text-xl font-bold text-gray-900">{feature.title}</h3>
//                       </div>
//                       <p className="text-gray-600 leading-relaxed">{feature.description}</p>
//                     </div>
//                     <motion.div
//                       className={`flex-shrink-0 w-16 h-16 rounded-xl flex items-center justify-center text-white ${feature.color} shadow-lg`}
//                       variants={iconVariants}
//                       initial="rest"
//                       whileHover="hover"
//                     >
//                       <Image src={feature.icon} alt={feature.title} width={24} height={24} className="w-8 h-8" />
//                     </motion.div>
//                   </motion.div>
//                 ))}
//               </div>

//               {/* Center Image */}
//               <div className="flex justify-center items-center">
//                 <motion.div
//                   className="relative"
//                   variants={imageVariants}
//                 >
//                   <Image
//                     src={mainImage}
//                     alt="Electric Vehicle Features"
//                     width={320}
//                     height={320}
//                     className="relative z-10 w-80 h-80 object-contain drop-shadow-2xl"
//                   />
//                 </motion.div>
//               </div>

//               {/* Right Features */}
//               <div className="space-y-16">
//                 {features.slice(2, 4).map((feature, index) => (
//                   <motion.div
//                     key={feature.id}
//                     className="flex items-start gap-6"
//                     variants={featureVariants(index)}
//                     initial="hidden"
//                     animate={isInView ? "visible" : "hidden"}
//                     transition={{ delay: (index + 2) * 0.2 + 0.3 }}
//                   >
//                     <motion.div
//                       className={`flex-shrink-0 w-16 h-16 rounded-xl flex items-center justify-center text-white ${feature.color} shadow-lg`}
//                       variants={iconVariants}
//                       initial="rest"
//                       whileHover="hover"
//                     >
//                       <Image src={feature.icon} alt={feature.title} width={24} height={24} className="w-8 h-8" />
//                     </motion.div>
//                     <div className="max-w-sm">
//                       <div className="flex items-center gap-3 mb-4">
//                         <h3 className="text-xl font-bold text-gray-900">{feature.title}</h3>
//                         <span className="text-sm font-medium text-gray-400">{feature.id}</span>
//                       </div>
//                       <p className="text-gray-600 leading-relaxed">{feature.description}</p>
//                     </div>
//                   </motion.div>
//                 ))}
//               </div>
//             </div>
//           </div>

//           {/* Tablet Layout (md to lg) */}
//           <div className="hidden md:block lg:hidden">
//             <div className="flex flex-col items-center">
//               {/* Center Image */}
//               <motion.div
//                 className="mb-12"
//                 variants={imageVariants}
//               >
//                 <div className="relative">
//                   <Image
//                     src={mainImage}
//                     alt="Electric Vehicle Features"
//                     width={280}
//                     height={280}
//                     className="relative z-10 w-64 h-64 md:w-80 md:h-80 object-contain drop-shadow-xl"
//                   />
//                 </div>
//               </motion.div>

//               {/* Features Grid */}
//               <div className="grid grid-cols-2 gap-8 max-w-4xl">
//                 {features.map((feature, index) => (
//                   <motion.div
//                     key={feature.id}
//                     className="flex flex-col items-center text-center p-6 rounded-2xl bg-white/50 backdrop-blur-sm border border-gray-100 hover:shadow-lg transition-all duration-300"
//                     variants={itemVariants}
//                     initial="hidden"
//                     animate={isInView ? "visible" : "hidden"}
//                     transition={{ delay: index * 0.1 + 0.4 }}
//                     whileHover={{ y: -5 }}
//                   >
//                     <motion.div
//                       className={`w-16 h-16 rounded-xl flex items-center justify-center text-white mb-4 ${feature.color} shadow-lg`}
//                       variants={iconVariants}
//                       initial="rest"
//                       whileHover="hover"
//                     >
//                       <Image src={feature.icon} alt={feature.title} width={24} height={24} className="w-8 h-8" />
//                     </motion.div>
//                     <div className="flex items-center gap-2 mb-3">
//                       <span className="text-xs font-medium text-gray-400">{feature.id}</span>
//                       <h3 className="text-lg font-bold text-gray-900">{feature.title}</h3>
//                     </div>
//                     <p className="text-gray-600 leading-relaxed text-sm">{feature.description}</p>
//                   </motion.div>
//                 ))}
//               </div>
//             </div>
//           </div>

//           {/* Mobile Layout */}
//           <div className="md:hidden">
//             {/* Top Features */}
//             <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-10">
//               {features.slice(0, 2).map((feature, index) => (
//                 <motion.div
//                   key={feature.id}
//                   className="flex flex-col items-center text-center p-6 rounded-2xl bg-white border border-gray-100 shadow-sm hover:shadow-md transition-all duration-300"
//                   variants={itemVariants}
//                   initial="hidden"
//                   animate={isInView ? "visible" : "hidden"}
//                   transition={{ delay: index * 0.1 + 0.2 }}
//                 >
//                   <motion.div
//                     className={`w-14 h-14 rounded-xl flex items-center justify-center text-white mb-4 ${feature.color} shadow-md`}
//                     variants={iconVariants}
//                     initial="rest"
//                     whileHover="hover"
//                   >
//                     <Image src={feature.icon} alt={feature.title} width={20} height={20} className="w-8 h-8" />
//                   </motion.div>
//                   <div className="flex items-center gap-2 mb-3">
//                     <span className="text-xs font-medium text-gray-400">{feature.id}</span>
//                     <h3 className="text-lg font-bold text-gray-900">{feature.title}</h3>
//                   </div>
//                   <p className="text-gray-600 leading-relaxed text-sm">{feature.description}</p>
//                 </motion.div>
//               ))}
//             </div>

//             {/* Center Image */}
//             <motion.div
//               className="flex justify-center mb-10"
//               variants={imageVariants}
//             >
//               <div className="relative">
//                 <Image
//                   src={mainImage}
//                   alt="Electric Vehicle Features"
//                   width={240}
//                   height={240}
//                   className="relative z-10 w-60 h-60 object-contain drop-shadow-xl"
//                 />
//               </div>
//             </motion.div>

//             {/* Bottom Features */}
//             <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
//               {features.slice(2, 4).map((feature, index) => (
//                 <motion.div
//                   key={feature.id}
//                   className="flex flex-col items-center text-center p-6 rounded-2xl bg-white border border-gray-100 shadow-sm hover:shadow-md transition-all duration-300"
//                   variants={itemVariants}
//                   initial="hidden"
//                   animate={isInView ? "visible" : "hidden"}
//                   transition={{ delay: (index + 4) * 0.1 + 0.2 }}
//                 >
//                   <motion.div
//                     className={`w-14 h-14 rounded-xl flex items-center justify-center text-white mb-4 ${feature.color} shadow-md`}
//                     variants={iconVariants}
//                     initial="rest"
//                     whileHover="hover"
//                   >
//                     <Image src={feature.icon} alt={feature.title} width={20} height={20} className="w-8 h-8" />
//                   </motion.div>
//                   <div className="flex items-center gap-2 mb-3">
//                     <span className="text-xs font-medium text-gray-400">{feature.id}</span>
//                     <h3 className="text-lg font-bold text-gray-900">{feature.title}</h3>
//                   </div>
//                   <p className="text-gray-600 leading-relaxed text-sm">{feature.description}</p>
//                 </motion.div>
//               ))}
//             </div>
//           </div>
//         </motion.div>
//       </div>
//     </section>
//   );
// };

// export default AdvancedFeatureSection;

// import React from "react";
// import Image from "next/image";

// import LongerRange from "@/public/longer-range-v.png";
// import ZeroEmission from "@/public/zero-emission.png";
// import SilentPower from "@/public/silent-power.png";
// import ElectricDrive from "@/public/electric-driver.png";

// const ImageGridSection = () => {
//   const imageData = [
//     {
//       id: 1,
//       src: ElectricDrive,
//       alt: "Electric Drive",
//       title: "Electric Drive",
//       description:
//         "Advanced electric motor technology delivering instant torque and smooth acceleration for an unparalleled driving experience.",
//       size: "large",
//       height: "h-80",
//     },
//     {
//       id: 2,
//       src: SilentPower,
//       alt: "Silent Power",
//       title: "Silent Power",
//       description:
//         "Whisper-quiet operation that transforms your daily commute into a peaceful, refined journey.",
//       size: "medium",
//       height: "h-64",
//     },
//     {
//       id: 3,
//       src: LongerRange,
//       alt: "Longer Range",
//       title: "Longer Range",
//       description:
//         "Extended battery life and efficient energy management for worry-free long-distance travel.",
//       size: "medium",
//       height: "h-64",
//     },
//     {
//       id: 4,
//       src: ZeroEmission,
//       alt: "Lake reflection",
//       title: "Zero Emissions",
//       description:
//         "Completely emission-free driving that contributes to a cleaner environment and sustainable future.",
//       size: "large",
//       height: "h-80",
//     },
//   ];

//   return (
//     <div className="bg-white p-4 sm:p-16 lg:p-20">
//       <div className="bg-slate-900 py-16 px-4 sm:px-6 lg:px-8 rounded-2xl">
//         <div className="container mx-auto">
//           {/* Header */}
//           <div className="text-start mb-12">
//             <h2 className="text-4xl font-bold text-white mb-4">
//               Advanced Features
//             </h2>
//           </div>

//           <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//             {imageData.map((image, index) => (
//               <div
//                 key={image.id}
//                 className={`relative group ${
//                   image.size === "large" ? "md:col-span-2" : ""
//                 }`}
//               >
//                 <div
//                   className={`relative ${image.height} rounded-2xl overflow-hidden shadow-2xl`}
//                 >
//                   <Image
//                     src={image.src}
//                     alt={image.alt}
//                     fill
//                     className="object-contain rounded-2xl"
//                     priority={index < 2}
//                   />
//                   <div className="absolute inset-0 transition-all duration-300"></div>
//                   <div
//                     className={`absolute text-white ${
//                       image.size === "large" && index === 0
//                         ? "top-8 left-8"
//                         : "top-4 left-4"
//                     }`}
//                   >
//                     <h3
//                       className={`font-bold mb-1 ${
//                         image.size === "large"
//                           ? "text-2xl sm:text-3xl"
//                           : "text-xl sm:text-2xl"
//                       }`}
//                     >
//                       {image.title}
//                     </h3>
//                     <p
//                       className={`opacity-90 ${
//                         image.size === "large"
//                           ? "text-sm sm:text-base"
//                           : "text-xs sm:text-sm"
//                       }`}
//                     >
//                       {image.description}
//                     </p>
//                   </div>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default ImageGridSection;

"use client";
import React, { useState } from "react";
import { ArrowUpRight, Zap, Volume2, Leaf, Battery } from "lucide-react";
import LongerRange from "@/public/advance-feature/longer-range.png";
import ZeroEmission from "@/public/advance-feature/zero-emission.png";
import SilentPower from "@/public/advance-feature/silent-power.png";
import ElectricDrive from "@/public/advance-feature/electric-drive.png";
import Image from "next/image";
import Button from "@/component/ui/Button";

const AdvancedFeaturesGallery = () => {
  const [activeCard, setActiveCard] = useState<number | null>(null);

  const features = [
    {
      id: 1,
      title: "Electric Drive",
      description:
        "Advanced electric motor technology delivering instant torque and smooth acceleration.",
      icon: Zap,
      image: ElectricDrive,
      size: "large",
    },
    {
      id: 2,
      title: "Silent Power",
      description: "Whisper-quiet operation for a peaceful, refined journey.",
      icon: Volume2,
      image: SilentPower,
      size: "medium",
    },
    {
      id: 3,
      title: "Longer Range",
      description: "Extended battery life for worry-free long-distance travel.",
      icon: Battery,
      image: LongerRange,
      size: "medium",
    },
    {
      id: 4,
      title: "Zero Emissions",
      description:
        "Completely emission-free driving for a cleaner environment.",
      icon: Leaf,
      image: ZeroEmission,
      size: "large",
    },
  ];

  return (
    <div className="bg-white py-20 px-4">
      <div className="container mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold text-slate-900 mb-4">
            Advanced Features
          </h2>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            Experience cutting-edge technology designed for the modern rider
          </p>
        </div>

        {/* Features Grid - New Layout */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {/* First Row */}
          {/* Card 1 - Large (spans 3 columns) */}
          <div
            className={`group relative overflow-hidden rounded-3xl cursor-pointer transition-all duration-500 md:col-span-3 h-[550px] ${
              activeCard === 1
                ? "scale-[1.02] shadow-2xl"
                : "shadow-lg hover:shadow-xl"
            }`}
            onMouseEnter={() => setActiveCard(1)}
            onMouseLeave={() => setActiveCard(null)}
          >
            {/* Background Image */}
            <div className="absolute inset-0">
              <Image
                src={features[0].image}
                alt={features[0].title}
                className={`w-full h-full object-cover transition-all duration-700 ${
                  activeCard === 1 ? "scale-105" : "scale-100"
                }`}
              />
              {/* <div
                className={`absolute inset-0 transition-all duration-500 ${
                  activeCard === 1 ? "bg-slate-900/40" : "bg-slate-900/50"
                }`}
              ></div> */}
            </div>

            {/* Content */}
            <div className="relative h-full flex flex-col justify-between p-8">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div
                    className={`p-3 rounded-2xl transition-all duration-300 ${
                      activeCard === 1
                        ? "bg-white text-slate-900 shadow-lg"
                        : "bg-white/20 text-white backdrop-blur-sm"
                    }`}
                  >
                    <Zap className="w-6 h-6" />
                  </div>
                  <span className="text-white/60 text-sm font-medium">01</span>
                </div>
                <div
                  className={`p-2 rounded-full transition-all duration-300 ${
                    activeCard === 1
                      ? "bg-white text-slate-900 translate-x-0 translate-y-0"
                      : "bg-white/10 text-white translate-x-2 translate-y-2"
                  }`}
                >
                  <ArrowUpRight className="w-5 h-5" />
                </div>
              </div>
              <div className="space-y-3">
                <h3
                  className={`font-bold text-white transition-all duration-300 text-3xl`}
                >
                  {features[0].title}
                </h3>
                <p className="text-white/90 text-sm leading-relaxed">
                  {features[0].description}
                </p>
              </div>
            </div>
            {/* <div
              className={`absolute inset-0 rounded-3xl border transition-all duration-300 ${
                activeCard === 1 ? "border-white/30" : "border-white/10"
              }`}
            ></div> */}
          </div>

          {/* Card 2 - Medium (spans 1 column) */}
          <div
            className={`group relative overflow-hidden rounded-3xl cursor-pointer transition-all duration-500 h-[550px] ${
              activeCard === 2
                ? "scale-[1.02] shadow-2xl"
                : "shadow-lg hover:shadow-xl"
            }`}
            onMouseEnter={() => setActiveCard(2)}
            onMouseLeave={() => setActiveCard(null)}
          >
            <div className="absolute inset-0">
              <Image
                src={features[1].image}
                alt={features[1].title}
                className={`w-full h-full object-cover transition-all duration-700 ${
                  activeCard === 2 ? "scale-105" : "scale-100"
                }`}
              />
                {/* <div
                  className={`absolute inset-0 transition-all duration-500 ${
                    activeCard === 2 ? "bg-slate-900/40" : "bg-slate-900/60"
                  }`}
                ></div> */}
            </div>
            <div className="relative h-full flex flex-col justify-between p-8">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div
                    className={`p-3 rounded-2xl transition-all duration-300 ${
                      activeCard === 2
                        ? "bg-white text-slate-900 shadow-lg"
                        : "bg-white/20 text-white backdrop-blur-sm"
                    }`}
                  >
                    <Volume2 className="w-6 h-6" />
                  </div>
                  <span className="text-white/60 text-sm font-medium">02</span>
                </div>
                <div
                  className={`p-2 rounded-full transition-all duration-300 ${
                    activeCard === 2
                      ? "bg-white text-slate-900 translate-x-0 translate-y-0"
                      : "bg-white/10 text-white translate-x-2 translate-y-2"
                  }`}
                >
                  <ArrowUpRight className="w-5 h-5" />
                </div>
              </div>
              <div className="space-y-3">
                <h3
                  className={`font-bold text-white transition-all duration-300 text-2xl`}
                >
                  {features[1].title}
                </h3>
                <p className="text-white/90 text-sm leading-relaxed">
                  {features[1].description}
                </p>
              </div>
            </div>
            <div
              className={`absolute inset-0 rounded-3xl border transition-all duration-300 ${
                activeCard === 2 ? "border-white/30" : "border-white/10"
              }`}
            ></div>
          </div>

          {/* Second Row */}
          {/* Card 3 - Medium (spans 1 column) */}
          <div
            className={`group relative overflow-hidden rounded-3xl cursor-pointer transition-all duration-500 h-[520px] ${
              activeCard === 3
                ? "scale-[1.02] shadow-2xl"
                : "shadow-lg hover:shadow-xl"
            }`}
            onMouseEnter={() => setActiveCard(3)}
            onMouseLeave={() => setActiveCard(null)}
          >
            <div className="absolute inset-0">
              <Image
                src={features[2].image}
                alt={features[2].title}
                className={`w-full h-full object-cover transition-all duration-700 ${
                  activeCard === 3 ? "scale-105" : "scale-100"
                }`}
              />
              {/* <div
                className={`absolute inset-0 transition-all duration-500 ${
                  activeCard === 3 ? "bg-slate-900/40" : "bg-slate-900/60"
                }`}
              ></div> */}
            </div>
            <div className="relative h-full flex flex-col justify-between p-8">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div
                    className={`p-3 rounded-2xl transition-all duration-300 ${
                      activeCard === 3
                        ? "bg-white text-slate-900 shadow-lg"
                        : "bg-white/20 text-white backdrop-blur-sm"
                    }`}
                  >
                    <Battery className="w-6 h-6" />
                  </div>
                  <span className="text-white/60 text-sm font-medium">03</span>
                </div>
                <div
                  className={`p-2 rounded-full transition-all duration-300 ${
                    activeCard === 3
                      ? "bg-white text-slate-900 translate-x-0 translate-y-0"
                      : "bg-white/10 text-white translate-x-2 translate-y-2"
                  }`}
                >
                  <ArrowUpRight className="w-5 h-5" />
                </div>
              </div>
              <div className="space-y-3">
                <h3
                  className={`font-bold text-white transition-all duration-300 text-2xl`}
                >
                  {features[2].title}
                </h3>
                <p className="text-white/90 text-sm leading-relaxed">
                  {features[2].description}
                </p>
              </div>
            </div>
            {/* <div
              className={`absolute inset-0 rounded-3xl border transition-all duration-300 ${
                activeCard === 3 ? "border-white/30" : "border-white/10"
              }`}
            ></div> */}
          </div>

          {/* Card 4 - Large (spans 3 columns) */}
          <div
            className={`group relative overflow-hidden rounded-3xl cursor-pointer tra                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     n   nsition-all duration-500 md:col-span-3 h-[520px] ${
              activeCard === 4
                ? "scale-[1.02] shadow-2xl"
                : "shadow-lg hover:shadow-xl"
            }`}
            onMouseEnter={() => setActiveCard(4)}
            onMouseLeave={() => setActiveCard(null)}
          >
            <div className="absolute inset-0">
              <Image
                src={features[3].image}
                alt={features[3].title}
                className={`w-full h-full object-cover transition-all duration-700 ${
                  activeCard === 4 ? "scale-105" : "scale-100"
                }`}
              />
              {/* <div
                className={`absolute inset-0 transition-all duration-500 ${
                  activeCard === 4 ? "bg-slate-900/40" : "bg-slate-900/60"
                }`}
              ></div> */}
            </div>
            <div className="relative h-full flex flex-col justify-between p-8">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div
                    className={`p-3 rounded-2xl transition-all duration-300 ${
                      activeCard === 4
                        ? "bg-white text-slate-900 shadow-lg"
                        : "bg-white/20 text-white backdrop-blur-sm"
                    }`}
                  >
                    <Leaf className="w-6 h-6" />
                  </div>
                  <span className="text-white/60 text-sm font-medium">04</span>
                </div>
                <div
                  className={`p-2 rounded-full transition-all duration-300 ${
                    activeCard === 4
                      ? "bg-white text-slate-900 translate-x-0 translate-y-0"
                      : "bg-white/10 text-white translate-x-2 translate-y-2"
                  }`}
                >
                  <ArrowUpRight className="w-5 h-5" />
                </div>
              </div>
              <div className="space-y-3">
                <h3
                  className={`font-bold text-white transition-all duration-300 text-3xl`}
                >
                  {features[3].title}
                </h3>
                <p className="text-white/90 text-sm leading-relaxed">
                  {features[3].description}
                </p>
              </div>
            </div>
            <div
              className={`absolute inset-0 rounded-3xl border transition-all duration-300 ${
                activeCard === 4 ? "border-white/30" : "border-white/10"
              }`}
            ></div>
          </div>
        </div>
        {/* <div className="my-8 flex justify-center">
          <Button variant="outline" size="md">
            Discover all Features
          </Button>
        </div> */}
      </div>
    </div>
  );
};

export default AdvancedFeaturesGallery;

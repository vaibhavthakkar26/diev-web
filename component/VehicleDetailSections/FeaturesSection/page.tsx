// "use client";
// import React, { useState, useEffect } from "react";
// import Image from "next/image";
// import {
//   Battery,
//   Zap,
//   Shield,
//   Gauge,
//   Wind,
//   Lock,
//   Smartphone,
//   MapPin,
// } from "lucide-react";
// import { motion } from "framer-motion";

// // Example image imports — replace with your real 5 angles for each color
// import Blue1 from "@/public/vehicle-detail/appro/appro-blue/right.png";
// import Blue2 from "@/public/vehicle-detail/appro/appro-blue/front-right.png";
// import Blue3 from "@/public/vehicle-detail/appro/appro-blue/front-left.png";
// import Blue4 from "@/public/vehicle-detail/appro/appro-blue/left.png";
// import Blue5 from "@/public/vehicle-detail/appro/appro-blue/backside.png";

// import White1 from "@/public/vehicle-detail/appro/appro-white/right.png";
// import White2 from "@/public/vehicle-detail/appro/appro-white/front-right.png";
// import White3 from "@/public/vehicle-detail/appro/appro-white/front-left.png";
// import White4 from "@/public/vehicle-detail/appro/appro-white/left.png";
// import White5 from "@/public/vehicle-detail/appro/appro-white/backside.png";

// import Black1 from "@/public/vehicle-detail/appro/appro-black/right.png";
// import Black2 from "@/public/vehicle-detail/appro/appro-black/front-right.png";
// import Black3 from "@/public/vehicle-detail/appro/appro-black/front-left.png";
// import Black4 from "@/public/vehicle-detail/appro/appro-black/left.png";
// import Black5 from "@/public/vehicle-detail/appro/appro-black/backside.png";

// const FeaturesSection = () => {
//   type ColorKey = "blue" | "white" | "black";

//   const scooterImages: Record<ColorKey, any[]> = {
//     blue: [Blue1, Blue2, Blue3, Blue4, Blue5],
//     white: [White1, White2, White3, White4, White5],
//     black: [Black1, Black2, Black3, Black4, Black5],
//   };

//   const colorMeta: Record<ColorKey, { name: string; color: string }> = {
//     blue: { name: "Navy Blue", color: "#273a50" },
//     white: { name: "White", color: "#ffffff" },
//     black: { name: "Midnight Black", color: "#1a1a1a" },
//   };

//   const [selectedColor, setSelectedColor] = useState<ColorKey>("blue");
//   const [angleIndex, setAngleIndex] = useState<number>(0);

//   // Auto-rotate images
//   useEffect(() => {
//     const interval = setInterval(() => {
//       setAngleIndex((prev) => (prev + 1) % 5);
//     }, 1500);
//     return () => clearInterval(interval);
//   }, []);

//   // useEffect(() => {
//   //   Object.values(scooterImages)
//   //     .flat()
//   //     .forEach((img) => {
//   //       const image = new Image();
//   //       image.src = img.src;
//   //     });
//   // }, []);

//   const handleColorChange = (color: ColorKey) => {
//   if (color !== selectedColor) {
//     setSelectedColor(color);
//   }
// };

//   const features = [
//     {
//       icon: Battery,
//       title: "Long Range Battery",
//       desc: "Up to 120km on single charge",
//     },
//     { icon: Zap, title: "Fast Charging", desc: "0-80% in just 2 hours" },
//     {
//       icon: Shield,
//       title: "IP67 Waterproof",
//       desc: "Ride in any weather condition",
//     },
//     {
//       icon: Gauge,
//       title: "Smart Dashboard",
//       desc: "Digital display with live stats",
//     },
//     { icon: Wind, title: "Eco Mode", desc: "Maximize efficiency & range" },
//     { icon: Lock, title: "Anti-Theft", desc: "GPS tracking & remote lock" },
//     {
//       icon: Smartphone,
//       title: "App Control",
//       desc: "Remote monitoring & control",
//     },
//     {
//       icon: MapPin,
//       title: "Find My Scooter",
//       desc: "Never lose your ride again",
//     },
//   ];

//   return (
//     <div className="w-full">
//       {/* Top Section */}
//       <div className="w-full bg-white">
//         <div className="max-w-7xl mx-auto px-6 py-16 flex flex-col-reverse lg:flex-row items-center justify-between gap-10">
//           {/* Left Content */}
//           <div className="w-full lg:w-1/2">
//             <h1 className="text-5xl font-bold text-gray-900 mb-4">
//               Custom made.
//               <br />
//               For you
//             </h1>
//             <p className="text-lg text-gray-600 mb-6">
//               Go glossy. Go matte. Go full technicolour.
//               <br />
//               Choose your vibe here.
//             </p>

//             {/* Color Selectors */}
//             <div className="flex gap-6 mt-6">
//               {Object.entries(colorMeta).map(([key, value]) => (
//                 <button
//                   key={key}
//                   onClick={() => setSelectedColor(key as ColorKey)}
//                   className={`w-12 h-12 rounded-full border-4 transition-all duration-300 hover:scale-110 ${
//                     selectedColor === key
//                       ? "border-green-500 scale-110"
//                       : "border-gray-300"
//                   }`}
//                   style={{ backgroundColor: value.color }}
//                   title={value.name}
//                 />
//               ))}
//             </div>

//             {/* Color Name */}
//             <div className="mt-3 text-lg font-semibold text-gray-800">
//               {colorMeta[selectedColor].name}
//             </div>
//           </div>

//           {/* Right Image */}
//           <div className="w-full lg:w-1/2 flex justify-center">
//             <Image
//               key={`${selectedColor}-${angleIndex}`}
//               src={scooterImages[selectedColor][angleIndex]}
//               alt={`${selectedColor} scooter angle ${angleIndex}`}
//               className="w-[90%] max-w-md object-contain transition-all duration-500"
//               style={{
//                 width: "100%",
//                 maxWidth: "400px",
//                 height: "400px", // fixed height
//                 objectFit: "contain",
//               }}
//               priority
//             />
//           </div>
//         </div>
//       </div>

//       {/* Features Section */}
//       <div className="bg-white w-full">
//         <div className="max-w-7xl mx-auto px-6 py-10">
//           <h2 className="text-4xl font-bold text-center text-gray-900 mb-12">
//             Smart Features for Smarter Riding
//           </h2>
//           <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
//             {features.map((feature, index) => (
//               <motion.div
//                 key={index}
//                 initial={{ opacity: 0, y: 30 }}
//                 whileInView={{ opacity: 1, y: 0 }}
//                 viewport={{ once: true }}
//                 transition={{ duration: 0.4, delay: index * 0.1 }}
//                 whileHover={{ scale: 1.03 }}
//                 className="bg-white border border-gray-100 rounded-2xl p-6 shadow-md hover:shadow-lg transition duration-300 group hover:bg-gray-50"
//               >
//                 <div className="w-14 h-14 flex items-center justify-center bg-gray-100 rounded-xl mb-4 group-hover:bg-black">
//                   <feature.icon className="w-6 h-6 text-gray-700 group-hover:text-white transition-colors duration-300" />
//                 </div>
//                 <h3 className="text-lg font-semibold text-gray-900 mb-1 group-hover:text-gray-800 transition-colors">
//                   {feature.title}
//                 </h3>
//                 <p className="text-sm text-gray-600 group-hover:text-gray-700 transition-colors">
//                   {feature.desc}
//                 </p>
//               </motion.div>
//             ))}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default FeaturesSection;

"use client";
import React, { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Vehicle } from "@/component/lib/vehicleData";
import * as LucideIcons from "lucide-react";

const FeaturesSection = ({ vehicle }: { vehicle: Vehicle }) => {
  const colorKeys = Object.keys(vehicle.scooterImagesByColor);
  const [selectedColor, setSelectedColor] = useState(colorKeys[0]);

  return (
    <div className="bg-white">
      {/* Scooter Display Section */}
      <div className="container mx-auto bg-white flex items-center justify-center pt-12 px-4">
        <div className="bg-gradient-to-b from-gray-200 to-gray-300 rounded-2xl w-full max-w-6xl flex flex-col items-center justify-center relative overflow-hidden shadow-xl p-4 sm:p-6 md:p-8">
          {/* Scooter Image */}
          <div className="w-full max-w-sm sm:max-w-md md:max-w-lg lg:max-w-2xl mx-auto">
            <Image
              key={selectedColor}
              src={vehicle.scooterImagesByColor[selectedColor]}
              alt={`${selectedColor} scooter`}
              className="w-full h-auto object-contain"
              priority
              width={600}
              height={600}
            />
          </div>

          {/* Color Selector */}
          <div className="mt-6 mb-2 flex flex-wrap justify-center items-center gap-5">
            {vehicle.colorOptions.map((color) => (
              <div key={color.name} className="relative group">
                <button
                  onClick={() => setSelectedColor(color.name)}
                  className={`w-6 h-6 sm:w-8 sm:h-8 rounded-full border-2 transition-transform duration-300 ${
                    selectedColor === color.name
                      ? "border-green-500 scale-110"
                      : "border-gray-300"
                  }`}
                  style={{ backgroundColor: color.hex }}
                />

                {/* Tooltip on hover */}
                <div className="absolute bottom-full mb-2 left-1/2 -translate-x-1/2 bg-gray-800 text-white text-xs rounded px-2 py-1 opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-10">
                  {color.name}
                </div>
              </div>
            ))}
          </div>

          {/* Price */}
          < div className="my-6 text-center">
            <span className="inline-block text-[#4B5563] text-4xl font-bold">
              Starting at ₹{vehicle.price.toLocaleString()}
            </span>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="bg-white w-full">
        <div className="container mx-auto px-4 py-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-center text-gray-900 mb-4">
            Smart Features for Smarter Riding
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {vehicle.features.map((feature, index) => {
              const Icon = LucideIcons[
                feature.icon as keyof typeof LucideIcons
              ] as React.ElementType;

              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  whileHover={{ scale: 1.03 }}
                  className="bg-white border border-gray-100 rounded-2xl p-6 shadow-md hover:shadow-lg transition duration-300 group hover:bg-gray-50"
                >
                  <div className="w-14 h-14 flex items-center justify-center bg-gray-100 rounded-xl mb-4 transition-all duration-300 group-hover:bg-black">
                    {Icon && (
                      <Icon className="w-6 h-6 text-gray-700 group-hover:text-white transition-colors duration-300" />
                    )}
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-1 group-hover:text-gray-800 transition-colors">
                    {feature.title}
                  </h3>
                  <p className="text-sm text-gray-600 group-hover:text-gray-700 transition-colors">
                    {feature.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default FeaturesSection;

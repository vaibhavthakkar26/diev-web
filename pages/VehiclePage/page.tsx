// "use client";
// import React from "react";
// import Image from "next/image";
// import Link from "next/link";
// import BlueImg from "@/public/appro/appro-blue/left - Demo.png";
// import RedImg from "@/public/grace/grace-red/right - Demo.png";
// import BlackImg from "@/public/cado/cado-black/left - Demo.png";
// import WhiteImg from "@/public/cado/cado-grey/left - Demo.png";
// import MobileBlueImg from "@/public/appro/appro-blue/left.png";
// import MobileRedImg from "@/public/grace/grace-red/right.png";
// import MobileBlackImg from "@/public/cado/cado-black/left.png";
// import MobileWhiteImg from "@/public/cado/cado-grey/left.png";
// import heroImg from "@/public/vehicle-detail/vehicleHero.png";
// import Button from "@/component/ui/Button";
// import { motion } from "framer-motion";
// import VehicleCTASection from "./VehicleCTASection/page";

// const VehicleSections = () => {
//   const columns = [
//     {
//       title: "Appro",
//       hoverBg: "hover:bg-blue-900",
//       bgColor: "bg-blue-900",
//       image: BlueImg,
//       mobileImage: MobileBlueImg,
//       topText: "",
//       number: "01",
//     },
//     {
//       title: "Grace",
//       hoverBg: "hover:bg-red-600",
//       bgColor: "bg-red-600",
//       image: RedImg,
//       mobileImage: MobileRedImg,
//       topText: "",
//       number: "02",
//     },
//     {
//       title: "Cado",
//       hoverBg: "hover:bg-black",
//       bgColor: "bg-black",
//       image: BlackImg,
//       mobileImage: MobileBlackImg,
//       topText: "",
//       number: "03",
//     },
//     {
//       title: "Grey",
//       hoverBg: "hover:bg-gray-400",
//       bgColor: "bg-gray-400",
//       image: WhiteImg,
//       mobileImage: MobileWhiteImg,
//       topText: "",
//       number: "04",
//     },
//   ];

//   return (
//     <>
//       <section className="relative min-h-screen w-full overflow-hidden">
//         {/* Background Image */}
//         <div className="absolute inset-0 h-full w-full">
//           <Image
//             src={heroImg}
//             alt="Electric scooter background"
//             className="w-full h-full object-cover"
//             style={{ objectPosition: "center center" }}
//             priority
//           />
//           <div className="absolute inset-0 bg-black/40"></div>
//         </div>

//         {/* Top-Centered Motion Text */}
//         <div className="relative z-10 w-full flex justify-center pt-24 px-4 sm:px-6 lg:px-8">
//           <motion.div
//             initial={{ opacity: 0, y: 30 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 1, ease: "easeOut" }}
//           >
//             <h1 className="font-bold font-serif text-white leading-tight text-3xl sm:text-4xl md:text-5xl">
//               Charge Ahead
//             </h1>
//             <p className="text-white font-serif mt-4 text-base sm:text-lg md:text-xl">
//               Designed for your ride. Built for tomorrow.
//             </p>
//           </motion.div>
//         </div>
//       </section>

//       {/* Desktop Version */}
//       {/* <div className="hidden md:flex flex-col bg-white">

//         <div className="pt-10 md:pt-24 mb-12 px-4 sm:px-6 lg:px-8 text-center">
//           <motion.div
//             initial={{ opacity: 0, y: 20 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.8, ease: "easeOut" }}
//             viewport={{ once: true }}
//           >
//             <h2 className="text-4xl md:text-5xl font-bold text-black mb-4 font-serif">
//               Our Electric Collection
//             </h2>
//             <p className="text-lg text-gray-600 max-w-2xl mx-auto">
//               Get a Closer Look — Hover Over a Model
//             </p>
//           </motion.div>
//         </div>

//         <div className="h-screen w-full flex-row flex">
//           {columns.map((col, index) => (
//             <div
//               key={index}
//               className={`relative overflow-hidden flex-1 text-black hover:text-white flex items-center justify-center group transition-all duration-300 ${col.hoverBg} cursor-pointer`}
//             >
//               <div className="absolute inset-0 opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 transition-opacity duration-500 z-0">
//                 <Image
//                   src={col.image}
//                   alt={col.title}
//                   layout="fill"
//                   objectFit="cover"
//                   className="pointer-events-none"
//                 />
//               </div>

//               <div className="absolute text-[100px] font-bold text-white/10 z-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
//                 {col.title}
//               </div>

//               <div className="relative z-10 flex flex-col items-center justify-center text-center h-full py-12 px-4 w-full">

//                 <div className="flex flex-col items-center justify-center transition-all duration-500 ease-in-out transform group-hover:translate-y-64">
//                   <h2 className="text-4xl font-bold mb-6 group-hover:text-white transition-colors duration-300">
//                     {col.title}
//                   </h2>
//                   <Link
//                     href={`/vehicles/${col.title.toLowerCase().replace(' ', '-')}`}
//                     className="border-2 border-black group-hover:border-white px-8 py-3 text-sm font-medium hover:bg-white hover:text-black group-hover:hover:bg-black group-hover:hover:text-white group-hover:hover:border-black transition-all duration-300 rounded-full group-hover:text-white"
//                   >
//                     VIEW MODEL
//                   </Link>
//                 </div>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div> */}

//       {/* Mobile Version */}
//       {/* <div className="md:hidden w-full bg-white">
//         <div className="pt-10 mb-8 px-4 text-center">
//           <motion.div
//             initial={{ opacity: 0, y: 20 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.8, ease: "easeOut" }}
//             viewport={{ once: true }}
//           >
//             <h2 className="text-3xl font-bold text-black mb-4 font-serif">
//               Our Electric Collection
//             </h2>
//             <p className="text-base text-gray-600">
//               Discover our range of premium electric scooters, each designed with unique features and style.
//             </p>
//           </motion.div>
//         </div>
//         {columns.map((col, index) => (
//           <div
//             key={index}
//             className="relative overflow-hidden w-full h-64 bg-white text-black flex items-center border-b border-gray-200"
//           >
//             {index % 2 === 0 ? (
//               <>
//                 <div className="flex-1 flex flex-col justify-center px-6 z-10 h-full py-6">
//                   <div>
//                     <h2 className="text-2xl font-bold mb-2">{col.title}</h2>
//                     <Link
//                       href={`/vehicles/${col.title.toLowerCase().replace(' ', '-')}`}
//                       className="border-2 border-black px-4 py-2 text-sm font-medium hover:bg-black hover:text-white transition-all duration-300 text-center w-fit"
//                     >
//                       VIEW MODEL
//                     </Link>
//                   </div>
//                 </div>
//                 <div className="flex-1 relative h-full">
//                   <Image
//                     src={col.mobileImage}
//                     alt={col.title}
//                     layout="fill"
//                     objectFit="contain"
//                     className="pointer-events-none"
//                   />
//                 </div>
//               </>
//             ) : (
//               <>
//                 <div className="flex-1 relative h-full">
//                   <Image
//                     src={col.mobileImage}
//                     alt={col.title}
//                     layout="fill"
//                     objectFit="contain"
//                     className="pointer-events-none"
//                   />
//                 </div>
//                 <div className="flex-1 flex flex-col justify-center px-6 z-10 h-full py-6">
//                   <div>
//                     <h2 className="text-2xl font-bold mb-2">{col.title}</h2>
//                     <Link
//                       href={`/vehicles/${col.title.toLowerCase().replace(' ', '-')}`}
//                       className="border-2 border-black px-4 py-2 text-sm font-medium hover:bg-black hover:text-white transition-all duration-300 text-center w-fit"
//                     >
//                       VIEW MODEL
//                     </Link>
//                   </div>
//                 </div>
//               </>
//             )}
//           </div>
//         ))}
//       </div> */}

//       <VehicleCTASection youtubeUrl="https://www.youtube.com/watch?v=aii7OB9JAog" />
//     </>
//   );
// };

// export default VehicleSections;
"use client";
import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";

// Dummy Vehicle Data
import Appro from "@/public/appro-hero.png";
import Grace from "@/public/grace-hero.png";
import Cado from "@/public/cado-hero.png";
import Max from "@/public/mx-hero.png";
import skyhawk from "@/public/skyhawk-hero.png";
import { ArrowUpRight } from "lucide-react";
import Button from "@/component/ui/Button";
import BookDrive from "@/component/Modals/BookTestDrive";

const vehicles = [
  {
    id: 1,
    name: "Appro",
    url: "appro",
    image: Appro,
    price: "69,999",
  },
  {
    id: 2,
    name: "Grace",
    url: "grace",
    image: Grace,
    price: "89,999",
  },
  {
    id: 3,
    name: "Cado",
    url: "cado",
    image: Cado,
    price: "72,999",
  },
  {
    id: 4,
    name: "Max",
    url: "max",
    image: Max,
    price: "74,999",
  },
  {
    id: 5,
    name: "Sky Hawk",
    url: "skyhawk",
    image: skyhawk,
    price: "69,999",
  },
];

export default function VehiclePage() {
  const [isBookDriveOpen, setIsBookDriveOpen] = useState(false);

  const handleBookDriveClick = () => {
    // e.preventDefault();
    setIsBookDriveOpen(true);
  };

  const handleCloseBookDrive = () => {
    setIsBookDriveOpen(false);
  };

  return (
    <>
      <section className="bg-white min-h-screen py-28 px-4 sm:px-6 lg:px-8">
        {/* Title and Subtitle */}
        <div className="text-center max-w-4xl mx-auto mb-20">
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-light text-gray-900 mb-6 tracking-tight leading-none">
            <span className="block font-bold text-black">
              {" "}
              Electric Scooters
            </span>
          </h1>

          <div className="max-w-2xl mx-auto">
            <p className="text-xl text-gray-500 leading-relaxed font-light">
              Experience the future of urban mobility with our premium
              collection of
              <span className="text-black font-medium"> sustainable </span>
              and
              <span className="text-black font-medium"> high-performance </span>
              electric vehicles.
            </p>
          </div>

          {/* <div className="mt-8 flex justify-center">
          <div className="w-16 h-[1px] bg-gradient-to-r from-transparent via-black to-transparent"></div>
        </div> */}
        </div>

        {/* Our Collection Label */}
        <div className="flex justify-center items-center gap-3 mb-12">
          <div className="w-12 h-[2px] bg-black"></div>
          <span className="text-sm font-medium tracking-[0.2em] text-gray-500 uppercase">
            Our Collection
          </span>
          <div className="w-12 h-[2px] bg-black"></div>
        </div>

        {/* Vehicle Grid */}
        <div className="container mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {vehicles.map((product) => (
            <div
              key={product.id}
              className="relative bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden group cursor-pointer transition-all duration-500 ease-out hover:shadow-2xl hover:shadow-black/10 hover:-translate-y-2"
            >
              <Link href={`/vehicles/${product.url}`}>
                <div className="relative aspect-square overflow-hidden rounded-t-3xl">
                  <div className="absolute inset-0 bg-gradient-to-br from-gray-50 to-gray-100 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  <Image
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover transition-all duration-700 ease-out group-hover:scale-110"
                  />

                  {/* Overlay with subtle pattern */}
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-all duration-500"></div>

                  {/* Floating price tag */}
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-full px-2 py-2 shadow-lg transform translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 delay-100">
                    <span className="text-sm font-semibold text-gray-900">
                      <ArrowUpRight />
                    </span>
                  </div>
                </div>
              </Link>
              
              <div className="p-6 space-y-4">
                <div className="space-y-2">
                  <h3 className="text-2xl font-bold text-gray-900 group-hover:text-black transition-colors duration-300">
                    {product.name}
                  </h3>
                  <p className="text-gray-500 group-hover:text-gray-600 transition-colors duration-300">
                    Starting at ₹{product.price}
                  </p>
                </div>

                {/* Buttons Container - Fixed layout */}
                <div className="flex flex-col xl:flex-row gap-3 pt-4">
                  <div className="lg:flex-1">
                    <Button
                      variant="primary"
                      size="sm"
                      className="w-full"
                      onClick={handleBookDriveClick}
                    >
                      Book Test Drive
                    </Button>
                  </div>

                  <div className="lg:flex-1">
                    <Link
                      href={`/vehicles/${product.url}`}
                      className="block w-full"
                    >
                      <Button variant="outline" size="sm" className="w-full">
                        Explore {product.name}
                      </Button>
                    </Link>
                  </div>
                </div>
              </div>

              {/* Subtle bottom accent line */}
              <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-black/20 to-transparent transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 delay-200"></div>
            </div>
          ))}
        </div>

        {/* Additional styling for extra responsiveness */}
        <style jsx>{`
          @media (max-width: 640px) {
            .grid {
              gap: 1.5rem;
            }
          }

          @media (max-width: 480px) {
            .aspect-square {
              aspect-ratio: 4/3;
            }
          }
        `}</style>
      </section>
      <BookDrive isOpen={isBookDriveOpen} onClose={handleCloseBookDrive} />
    </>
  );
}

import React from "react";
import Image from "next/image";
import BlueImg from "@/public/appro/appro-blue/left - Demo.png";
import RedImg from "@/public/grace/grace-red/right - Demo.png";
import BlackImg from "@/public/cado/cado-black/left - Demo.png";
import WhiteImg from "@/public/cado/cado-grey/left - Demo.png";
import MobileBlueImg from "@/public/appro/appro-blue/left.png";
import MobileRedImg from "@/public/grace/grace-red/right.png";
import MobileBlackImg from "@/public/cado/cado-black/left.png";
import MobileWhiteImg from "@/public/cado/cado-grey/left.png";
import Button from "./ui/Button";
import heroImg from "@/public/demoHeroImg.png";

const Demo = () => {
  const columns = [
    {
      title: "Appro",
      desc: "Riders Across India",
      hoverBg: "hover:bg-blue-900",
      bgColor: "bg-blue-900",
      image: BlueImg,
      mobileImage: MobileBlueImg,
      topText: "",
    },
    {
      title: "Grace",
      desc: "Charger Stations",
      hoverBg: "hover:bg-red-600",
      bgColor: "bg-red-600",
      image: RedImg,
      mobileImage: MobileRedImg,
      topText: "",
    },
    {
      title: "Cado",
      desc: "Skilled Technicians",
      hoverBg: "hover:bg-black",
      bgColor: "bg-black",
      image: BlackImg,
      mobileImage: MobileBlackImg,
      topText: "",
    },
    {
      title: "Cado",
      desc: "Market Presence",
      hoverBg: "hover:bg-gray-400",
      bgColor: "bg-gray-400",
      image: WhiteImg,
      mobileImage: MobileWhiteImg,
      topText: "",
    },
  ];

  return (
    <>
      <section className="relative min-h-screen w-full flex items-center overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 h-full w-full">
          <Image
            src={heroImg}
            alt="Electric scooter background"
            className="w-full h-full object-cover"
            style={{
              objectPosition: "center center",
            }}
          />
          {/* <div
              className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent 
                            md:bg-gradient-to-r md:from-black/70 md:via-black/40 md:to-black/20"
            ></div> */}

          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent md:bg-transparent"></div>
        </div>
        <div className="relative container mx-auto z-10 w-full px-4 py-8 sm:px-6 lg:px-8">
          <div className="container mx-auto">
            <div className="text-center md:text-left max-w-full md:max-w-2xl mx-auto md:mx-0">
              <h1 className="font-bold text-black leading-tight drop-shadow-2xl text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-5xl">
                Smart. Stylish. Safe.
              </h1>
              <p
                className="text-black mb-6 sm:mb-8 leading-relaxed drop-shadow-lg 
                              max-w-full sm:max-w-lg mx-auto md:mx-0
                              text-sm sm:text-base md:text-lg lg:text-xl
                              px-2 sm:px-0"
              >
                Built for the Bold. Powered by Electricity.
              </p>

              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center md:justify-start">
                <Button variant="custom" size="md" fullWidth>
                  Feel the Electric Thrill
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Desktop Version */}
      <div className="hidden md:flex h-screen w-full bg-white flex-row">
        {columns.map((col, index) => (
          <div
            key={index}
            className={`relative overflow-hidden flex-1 text-black hover:text-white border flex items-center justify-center group transition-all duration-300 ${col.hoverBg}`}
          >
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-0">
              <Image
                src={col.image}
                alt={col.desc}
                layout="fill"
                objectFit="cover"
                className="pointer-events-none"
              />
            </div>

            <div className="absolute text-[100px] font-bold text-black/5 z-0">
              {col.title}
            </div>

            <div className="relative z-10 flex flex-col items-center justify-between text-center h-full py-12 px-4 transition-all duration-500 transform group-hover:translate-y-24">
              <p className="text-xl">{col.topText}</p>
              <div className="relative z-10 flex flex-col items-center justify-center transition-all duration-500 transform group-hover:translate-y-48">
                <h2 className="text-3xl font-bold mb-2">{col.title}</h2>
                <p className="text-lg opacity-90">{col.desc}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Mobile Version */}
      <div className="md:hidden w-full bg-white">
        {columns.map((col, index) => (
          <div
            key={index}
            className={`relative overflow-hidden w-full h-64 ${col.bgColor} text-white flex items-center`}
          >
            {/* Alternating layout: even indexes (0,2) - text left, image right; odd indexes (1,3) - image left, text right */}
            {index % 2 === 0 ? (
              <>
                {/* Text on left, Image on right */}
                <div className="flex-1 flex flex-col justify-center px-6 z-10">
                  <h2 className="text-2xl font-bold mb-2">{col.title}</h2>
                  <p className="text-base opacity-90">{col.desc}</p>
                </div>
                <div className="flex-1 relative h-full">
                  <Image
                    src={col.mobileImage}
                    alt={col.desc}
                    layout="fill"
                    objectFit="contain"
                    className="pointer-events-none"
                  />
                </div>
              </>
            ) : (
              <>
                {/* Image on left, Text on right */}
                <div className="flex-1 relative h-full">
                  <Image
                    src={col.mobileImage}
                    alt={col.desc}
                    layout="fill"
                    objectFit="contain"
                    className="pointer-events-none"
                  />
                </div>
                <div className="flex-1 flex flex-col justify-center px-6 z-10">
                  <h2 className="text-2xl font-bold mb-2">{col.title}</h2>
                  <p className="text-base opacity-90">{col.desc}</p>
                </div>
              </>
            )}

            {/* Background title */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div className="text-6xl font-bold text-white/10 z-0">
                {col.title}
              </div>
            </div>
          </div>
        ))}
      </div>
    </>
  );
};

export default Demo;

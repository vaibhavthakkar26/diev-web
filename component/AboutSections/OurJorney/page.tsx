  // "use client";
  // import React, { useState, useEffect, useRef } from "react";
  // import { ChevronLeft, ChevronRight } from "lucide-react";
  // import LogoImg from "@/public/OurJourney/logo.png";
  // import PlantImg from "@/public/OurJourney/plant.png";
  // import ManufacturingImg from "@/public/OurJourney/manufacturing-plant.png";
  // import LaunchImg from "@/public/OurJourney/launch.png";
  // import ResearchImg from "@/public/OurJourney/research.png";
  // import DesigjImg from "@/public/OurJourney/design.png";
  // import Image, { StaticImageData } from "next/image";

  // interface JourneyItem {
  //   date: string;
  //   title: string;
  //   subtitle: string;
  //   description: string;
  //   icon: string | StaticImageData;
  // }

  // const OurJourney: React.FC = () => {
  //   const [visibleCards, setVisibleCards] = useState<Set<number>>(new Set());
  //   const [canScrollLeft, setCanScrollLeft] = useState<boolean>(false);
  //   const [canScrollRight, setCanScrollRight] = useState<boolean>(true);
  //   const [scrollProgress, setScrollProgress] = useState<number>(0);

  //   const sectionRef = useRef<HTMLElement>(null);
  //   const scrollRef = useRef<HTMLDivElement>(null);
  //   const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  //   const containerRef = useRef<HTMLDivElement>(null);

  //   const journeyData: JourneyItem[] = [
  //     {
  //       date: "JAN 21",
  //       title: "Founded Denji International",
  //       subtitle: "Vision for the Future",
  //       description:
  //         "DIEV was born with a mission to create sustainable and intelligent electric vehicles for the Indian market.",
  //       icon: LogoImg,
  //     },
  //     {
  //       date: "JUN 21",
  //       title: "Manufacturing Plant Finalized",
  //       subtitle: "Built for Innovation",
  //       description:
  //         "We laid the foundation of our state-of-the-art manufacturing facility focused on automation, precision, and sustainability.",
  //       icon: ManufacturingImg,
  //     },
  //     {
  //       date: "FEB 22",
  //       title: "R&D and Prototyping",
  //       subtitle: "Crafting the Future",
  //       description:
  //         "After extensive research and testing, we created multiple prototypes optimized for Indian roads and usage patterns.",
  //       icon: ResearchImg,
  //     },
  //     {
  //       date: "SEP 22",
  //       title: "Design Finalization",
  //       subtitle: "Built for India",
  //       description:
  //         "Our vehicle designs were refined and finalized, integrating both practicality and elegance for everyday commuting.",
  //       icon: DesigjImg,
  //     },
  //     {
  //       date: "APR 23",
  //       title: "Plant Commissioned",
  //       subtitle: "Infrastructure Ready",
  //       description:
  //         "The facility was equipped with advanced tools and systems, ready to roll out our first electric scooters.",
  //       icon: PlantImg,
  //     },
  //     {
  //       date: "DEC 24",
  //       title: "Launch Planning Phase",
  //       subtitle: "Ready for Rollout",
  //       description:
  //         "We began preparation for market launch with strategic planning around delivery, support, and customer experience.",
  //       icon: LaunchImg,
  //     },
  //     {
  //       date: "2H 2025",
  //       title: "Official Product Launch",
  //       subtitle: "Future Begins",
  //       description:
  //         "Our first lineup of electric scooters will hit the road, setting new standards in smart mobility.",
  //       icon: LaunchImg,
  //     },
  //   ];

  //   // Simplified sticky scroll effect - removed the complex calculations
  //   useEffect(() => {
  //     let ticking = false;

  //     const handleScroll = () => {
  //       if (!ticking) {
  //         requestAnimationFrame(() => {
  //           if (
  //             !sectionRef.current ||
  //             !scrollRef.current ||
  //             !containerRef.current
  //           ) {
  //             ticking = false;
  //             return;
  //           }

  //           const section = sectionRef.current;
  //           const scrollContainer = scrollRef.current;
  //           const rect = section.getBoundingClientRect();
  //           const viewportHeight = window.innerHeight;

  //           // Check if section is in sticky range
  //           const isInStickyRange = rect.top <= 0 && rect.bottom > viewportHeight;

  //           if (isInStickyRange && rect.top <= 0) {
  //             // Calculate progress more reliably
  //             const totalScrollableHeight = section.offsetHeight - viewportHeight;
  //             const currentScroll = Math.abs(rect.top);
  //             const progress = Math.min(
  //               Math.max(currentScroll / totalScrollableHeight, 0),
  //               1
  //             );

  //             setScrollProgress(progress);

  //             // Apply horizontal scroll based on progress
  //             const maxHorizontalScroll = Math.max(
  //               0,
  //               scrollContainer.scrollWidth - scrollContainer.clientWidth
  //             );
  //             const targetScrollLeft = progress * maxHorizontalScroll;

  //             // Only update if the value is valid and different
  //             if (
  //               !isNaN(targetScrollLeft) &&
  //               Math.abs(scrollContainer.scrollLeft - targetScrollLeft) > 1
  //             ) {
  //               scrollContainer.scrollLeft = targetScrollLeft;
  //             }
  //           }

  //           ticking = false;
  //         });
  //         ticking = true;
  //       }
  //     };

  //     window.addEventListener("scroll", handleScroll, { passive: true });

  //     // Initial call
  //     handleScroll();

  //     return () => {
  //       window.removeEventListener("scroll", handleScroll);
  //     };
  //   }, []);

  //   // Intersection Observer for cards
  //   useEffect(() => {
  //     const observers = cardRefs.current.map((ref, index) => {
  //       if (!ref) return null;

  //       const observer = new IntersectionObserver(
  //         ([entry]) => {
  //           if (entry.isIntersecting) {
  //             setVisibleCards((prev) => new Set([...prev, index]));
  //           }
  //         },
  //         { threshold: 0.2, rootMargin: "-50px" }
  //       );

  //       observer.observe(ref);
  //       return observer;
  //     });

  //     return () => {
  //       observers.forEach((observer) => observer?.disconnect());
  //     };
  //   }, []);

  //   const checkScrollButtons = (): void => {
  //     if (scrollRef.current) {
  //       const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
  //       setCanScrollLeft(scrollLeft > 10);
  //       setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 10);
  //     }
  //   };

  //   const scroll = (direction: "left" | "right"): void => {
  //     if (scrollRef.current) {
  //       const scrollAmount = 320;
  //       const targetScroll =
  //         direction === "left"
  //           ? scrollRef.current.scrollLeft - scrollAmount
  //           : scrollRef.current.scrollLeft + scrollAmount;

  //       scrollRef.current.scrollTo({
  //         left: targetScroll,
  //         behavior: "smooth",
  //       });
  //     }
  //   };

  //   useEffect(() => {
  //     const timer = setTimeout(checkScrollButtons, 200);
  //     const handleResize = () => setTimeout(checkScrollButtons, 200);

  //     window.addEventListener("resize", handleResize);
  //     return () => {
  //       clearTimeout(timer);
  //       window.removeEventListener("resize", handleResize);
  //     };
  //   }, []);

  //   return (
  //     <section
  //       ref={sectionRef}
  //       className="relative bg-white md:py-16"
  //       style={{ height: "300vh" }}
  //     >
  //       <div
  //         ref={containerRef}
  //         className="sticky top-0 w-full h-screen bg-white flex flex-col justify-center z-40"
  //       >
  //         <div className="container mx-auto px-4 sm:px-6 lg:px-8 h-full flex flex-col justify-center">
  //           {/* Header */}
  //           <div className="text-center mb-8 sm:mb-16">
  //             <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-black mb-4">
  //               Our Journey 
  //             </h2>
  //             <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto">
  //               Every milestone brings us closer to launching India's most
  //               reliable electric vehicles.
  //             </p>
  //           </div>

  //           {/* Timeline Container */}
  //           <div className="relative flex-1 flex items-center">
  //             {/* Scroll Buttons */}
  //             <button
  //               onClick={() => scroll("left")}
  //               disabled={!canScrollLeft}
  //               className={`absolute left-2 sm:left-4 text-[#4d97bc] top-1/2 -translate-y-1/2 z-30 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white shadow-lg border-2 border-gray-200 flex items-center justify-center transition-all duration-300 ${
  //                 canScrollLeft
  //                   ? "hover:bg-[#4d97bc] hover:text-white hover:border-[#4d97bc] cursor-pointer"
  //                   : "opacity-50 cursor-not-allowed"
  //               }`}
  //             >
  //               <ChevronLeft size={16} className="sm:w-5 sm:h-5" />
  //             </button>

  //             <button
  //               onClick={() => scroll("right")}
  //               disabled={!canScrollRight}
  //               className={`absolute right-2 sm:right-4 text-[#4d97bc] top-1/2 -translate-y-1/2 z-30 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white shadow-lg border-2 border-gray-200 flex items-center justify-center transition-all duration-300 ${
  //                 canScrollRight
  //                   ? "hover:bg-[#4d97bc] hover:text-white hover:border-[#4d97bc] cursor-pointer"
  //                   : "opacity-50 cursor-not-allowed"
  //               }`}
  //             >
  //               <ChevronRight size={16} className="sm:w-5 sm:h-5" />
  //             </button>

  //             {/* Timeline Scroll Container */}
  //             <div className="px-6 sm:px-8 lg:px-16 relative w-full h-96">
  //               {/* Main Horizontal Timeline Line */}
  //               <div className="absolute top-1/2 left-6 right-6 sm:left-8 sm:right-8 lg:left-16 lg:right-16 h-1 bg-[#4d97bc] transform -translate-y-1/2 z-10 rounded-full"></div>

  //               <div
  //                 ref={scrollRef}
  //                 className="flex gap-4 lg:gap-8 overflow-x-hidden h-full"
  //                 style={{
  //                   scrollbarWidth: "none",
  //                   msOverflowStyle: "none",
  //                 }}
  //                 onScroll={checkScrollButtons}
  //               >
  //                 {journeyData.map((item, index) => (
  //                   <div
  //                     key={index}
  //                     ref={(el) => {
  //                       cardRefs.current[index] = el;
  //                     }}
  //                     className="relative flex-shrink-0 w-64 lg:w-72 h-full flex items-center"
  //                   >
  //                     <div className="relative w-full h-full flex flex-col justify-center items-center">
  //                       {/* Card Above Timeline (Even indices) */}
  //                       {index % 2 === 0 && (
  //                         <div className="absolute top-0 w-full flex flex-col items-center">
  //                           <div
  //                             className={`transform transition-all duration-700 ${
  //                               visibleCards.has(index)
  //                                 ? "opacity-100 translate-y-0"
  //                                 : "opacity-0 translate-y-4"
  //                             }`}
  //                           >
  //                             <div className="bg-white rounded-xl p-4 lg:p-6 shadow-lg border-2 border-gray-100 hover:shadow-xl hover:border-[#4d97bc] transition-all duration-300">
  //                               <div className="flex items-center justify-between mb-4">
  //                                 <span className="text-xs font-semibold text-white bg-[#4d97bc] px-2 py-1 rounded-full">
  //                                   {item.date}
  //                                 </span>
  //                                 <Image
  //                                   src={item.icon}
  //                                   alt={item.title}
  //                                   width={28}
  //                                   height={28}
  //                                 />
  //                               </div>
  //                               <h3 className="text-lg lg:text-xl font-bold text-black mb-2">
  //                                 {item.title}
  //                               </h3>
  //                               <p className="text-sm font-medium text-[#4d97bc]">
  //                                 {item.subtitle}
  //                               </p>
  //                             </div>
  //                           </div>
  //                         </div>
  //                       )}

  //                       {/* Timeline Point */}
  //                       <div
  //                         className={`relative z-20 transform transition-all duration-500 ${
  //                           visibleCards.has(index)
  //                             ? "scale-100 opacity-100"
  //                             : "scale-50 opacity-50"
  //                         }`}
  //                       >
  //                         <div className="w-5 h-5 lg:w-6 lg:h-6 rounded-full bg-[#4d97bc] border-4 border-white shadow-lg ring-2 ring-[#4d97bc]/20"></div>
  //                       </div>

  //                       {/* Card Below Timeline (Odd indices) */}
  //                       {index % 2 === 1 && (
  //                         <div className="absolute bottom-0 w-full flex flex-col items-center">
  //                           <div
  //                             className={`transform transition-all duration-700 ${
  //                               visibleCards.has(index)
  //                                 ? "opacity-100 translate-y-0"
  //                                 : "opacity-0 -translate-y-4"
  //                             }`}
  //                           >
  //                             <div className="bg-white rounded-xl p-4 lg:p-6 shadow-lg border-2 border-gray-100 hover:shadow-xl hover:border-[#4d97bc] transition-all duration-300">
  //                               <div className="flex items-center justify-between mb-4">
  //                                 <span className="text-xs font-semibold text-white bg-[#4d97bc] px-2 py-1 rounded-full">
  //                                   {item.date}
  //                                 </span>
  //                                 <Image
  //                                   src={item.icon}
  //                                   alt={item.title}
  //                                   width={28}
  //                                   height={28}
  //                                 />
  //                               </div>
  //                               <h3 className="text-lg lg:text-xl font-bold text-black mb-2">
  //                                 {item.title}
  //                               </h3>
  //                               <p className="text-sm font-medium text-[#4d97bc]">
  //                                 {item.subtitle}
  //                               </p>
  //                             </div>
  //                           </div>
  //                         </div>
  //                       )}
  //                     </div>
  //                   </div>
  //                 ))}
  //               </div>
  //             </div>
  //           </div>

  //           {/* Progress Indicator */}
  //           <div className="mt-8 flex justify-center">
  //             <div className="w-32 h-1 bg-gray-300 rounded-full overflow-hidden">
  //               <div
  //                 className="h-full bg-[#4d97bc] transition-all duration-100 ease-out"
  //                 style={{ width: `${scrollProgress * 100}%` }}
  //               />
  //             </div>
  //           </div>
  //         </div>
  //       </div>
  //     </section>
  //   );
  // };

  // export default OurJourney;

"use client";
import React, { useState, useEffect, useRef } from "react";
import Image, { StaticImageData } from "next/image";
import LogoImg from "@/public/OurJourney/logo.png";
import PlantImg from "@/public/OurJourney/plant.png";
import ManufacturingImg from "@/public/OurJourney/manufacturing-plant.png";
import LaunchImg from "@/public/OurJourney/launch.png";
import ResearchImg from "@/public/OurJourney/research.png";
import DesigjImg from "@/public/OurJourney/design.png";

interface JourneyItem {
  date: string;
  title: string;
  subtitle: string;
  description: string;
  icon: string | StaticImageData;
}

const OurJourney: React.FC = () => {
  const [visibleCards, setVisibleCards] = useState<Set<number>>(new Set());
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  const journeyData: JourneyItem[] = [
    {
      date: "JAN 21",
      title: "Founded Denji International",
      subtitle: "Vision for the Future",
      description:
        "DIEV was born with a mission to create sustainable and intelligent electric vehicles for the Indian market.",
      icon: LogoImg,
    },
    {
      date: "JUN 21",
      title: "Manufacturing Plant Finalized",
      subtitle: "Built for Innovation",
      description:
        "We laid the foundation of our state-of-the-art manufacturing facility focused on automation, precision, and sustainability.",
      icon: ManufacturingImg,
    },
    {
      date: "FEB 22",
      title: "R&D and Prototyping",
      subtitle: "Crafting the Future",
      description:
        "After extensive research and testing, we created multiple prototypes optimized for Indian roads and usage patterns.",
      icon: ResearchImg,
    },
    {
      date: "SEP 22",
      title: "Design Finalization",
      subtitle: "Built for India",
      description:
        "Our vehicle designs were refined and finalized, integrating both practicality and elegance for everyday commuting.",
      icon: DesigjImg,
    },
    {
      date: "APR 23",
      title: "Plant Commissioned",
      subtitle: "Infrastructure Ready",
      description:
        "The facility was equipped with advanced tools and systems, ready to roll out our first electric scooters.",
      icon: PlantImg,
    },
    {
      date: "DEC 24",
      title: "Launch Planning Phase",
      subtitle: "Ready for Rollout",
      description:
        "We began preparation for market launch with strategic planning around delivery, support, and customer experience.",
      icon: LaunchImg,
    },
    {
      date: "2H 2025",
      title: "Official Product Launch",
      subtitle: "Future Begins",
      description:
        "Our first lineup of electric scooters will hit the road, setting new standards in smart mobility.",
      icon: LaunchImg,
    },
  ];

  // Intersection Observer for cards
  useEffect(() => {
    const observers = cardRefs.current.map((ref, index) => {
      if (!ref) return null;

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setVisibleCards((prev) => new Set([...prev, index]));
          }
        },
        { threshold: 0.3, rootMargin: "0px 0px -50px 0px" }
      );

      observer.observe(ref);
      return observer;
    });

    return () => {
      observers.forEach((observer) => observer?.disconnect());
    };
  }, []);

  return (
    <section className="py-16 lg:py-24 bg-gradient-to-b from-gray-50 to-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Our Journey
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Every milestone brings us closer to launching India's most reliable electric vehicles.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative max-w-4xl mx-auto">
          {/* Vertical Line */}
          <div className="absolute left-4 md:left-1/2 md:transform md:-translate-x-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-[#4d97bc] to-[#2c5f7a] rounded-full"></div>

          {/* Journey Items */}
          <div className="space-y-12">
            {journeyData.map((item, index) => (
              <div
                key={index}
                ref={(el) => {
                  cardRefs.current[index] = el;
                }}
                className={`relative flex items-center ${
                  index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                } flex-col md:justify-between`}
              >
                {/* Timeline Point */}
                <div className={`absolute left-4 md:left-1/2 md:transform md:-translate-x-1/2 ${
                  visibleCards.has(index) ? 'scale-100 opacity-100' : 'scale-50 opacity-50'
                } transition-all duration-500 z-10`}>
                  <div className="w-8 h-8 rounded-full bg-[#4d97bc] border-4 border-white shadow-lg flex items-center justify-center">
                    <div className="w-2 h-2 rounded-full bg-white"></div>
                  </div>
                </div>

                {/* Card */}
                <div className={`w-full md:w-5/12 ml-16 md:ml-0 ${
                  visibleCards.has(index) 
                    ? 'opacity-100 translate-y-0' 
                    : 'opacity-0 translate-y-8'
                } transition-all duration-700 delay-${index * 100}`}>
                  <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 hover:border-[#4d97bc]/30 group">
                    {/* Date Badge */}
                    <div className="inline-block mb-4">
                      <span className="bg-[#4d97bc] text-white text-sm font-semibold px-4 py-2 rounded-full">
                        {item.date}
                      </span>
                    </div>

                    {/* Icon */}
                    <div className="mb-6 p-4 rounded-xl w-fit group-hover:scale-110 transition-transform duration-300">
                      <Image
                        src={item.icon}
                        alt={item.title}
                        width={40}
                        height={40}
                        className="object-contain"
                      />
                    </div>

                    {/* Content */}
                    <h3 className="text-2xl font-bold text-gray-900 mb-2 group-hover:text-[#4d97bc] transition-colors duration-300">
                      {item.title}
                    </h3>
                    <p className="text-lg font-medium text-[#4d97bc] mb-4">
                      {item.subtitle}
                    </p>
                    <p className="text-gray-600 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>

                {/* Spacer for alternating layout */}
                <div className="hidden md:block w-5/12"></div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <div className="inline-block bg-gradient-to-r from-[#4d97bc] to-[#2c5f7a] p-1 rounded-2xl">
            <div className="bg-white rounded-xl px-8 py-4">
              <p className="text-lg font-semibold text-gray-800">
                The journey continues... 
                <span className="text-[#4d97bc] ml-2">Next stop: Revolution!</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default OurJourney;
'use client'
import React, { useState, useEffect, useRef } from "react";

interface TeamMember {
  id: number;
  name: string;
  designation: string;
  image: string;
  bio?: string;
}

const OurTeam: React.FC = () => {
  const [visibleCards, setVisibleCards] = useState<Set<number>>(new Set());
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  const teamMembers: TeamMember[] = [
    {
      id: 1,
      name: "Rajesh Kumar",
      designation: "Chief Executive Officer",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=500&fit=crop&crop=face",
      bio: "Visionary leader with 15+ years in automotive industry"
    },
    {
      id: 2,
      name: "Arjun Patel",
      designation: "Head of Design",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=500&fit=crop&crop=face",
      bio: "Creative designer with passion for sustainable mobility"
    }
  ];

  // Intersection Observer for card animations
  useEffect(() => {
    const observers = cardRefs.current.map((ref, index) => {
      if (!ref) return null;

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setVisibleCards((prev) => new Set([...prev, index]));
          }
        },
        { threshold: 0.3, rootMargin: "-50px" }
      );

      observer.observe(ref);
      return observer;
    });

    return () => {
      observers.forEach((observer) => observer?.disconnect());
    };
  }, []);

  return (
    <section className="bg-white py-16 sm:py-20 lg:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12 sm:mb-16 lg:mb-20">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-black mb-4 sm:mb-6">
            Our Team
          </h2>
          <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto">
            Meet the passionate minds driving innovation in electric mobility
          </p>
        </div>

        {/* Team Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8 sm:gap-10 lg:gap-12 max-w-6xl mx-auto">
          {teamMembers.map((member, index) => (
            <div
              key={member.id}
              ref={(el) => {
                cardRefs.current[index] = el;
              }}
              className={`group relative transform transition-all duration-700 ${
                visibleCards.has(index)
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-8"
              }`}
              style={{
                transitionDelay: `${index * 200}ms`
              }}
            >
              {/* Card Container */}
              <div className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2">
                {/* Image Container */}
                <div className="relative overflow-hidden aspect-[3/4] bg-gray-100">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover object-center transition-all duration-500 filter grayscale group-hover:grayscale-0 group-hover:scale-105"
                    loading="lazy"
                  />
                  
                  {/* Overlay for better text visibility */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  
                  {/* Decorative element */}
                  <div className="absolute top-4 right-4 w-12 h-12 border-2 border-white/30 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-x-4 group-hover:translate-x-0">
                    <div className="w-6 h-6 bg-[#4d97bc] rounded-full"></div>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 sm:p-8 text-center">
                  <h3 className="text-xl sm:text-2xl font-bold text-black mb-2 group-hover:text-[#4d97bc] transition-colors duration-300">
                    {member.name}
                  </h3>
                  <p className="text-sm sm:text-base font-medium text-gray-600 mb-3">
                    {member.designation}
                  </p>
                  {member.bio && (
                    <p className="text-xs sm:text-sm text-gray-500 leading-relaxed opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-y-2 group-hover:translate-y-0">
                      {member.bio}
                    </p>
                  )}
                  
                  {/* Decorative line */}
                  <div className="mt-4 mx-auto w-12 h-0.5 bg-gray-300 group-hover:bg-[#4d97bc] group-hover:w-16 transition-all duration-500"></div>
                </div>
              </div>

              {/* Background decoration */}
              <div className="absolute -inset-1 bg-gradient-to-r from-[#4d97bc]/20 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10 blur-sm"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default OurTeam;
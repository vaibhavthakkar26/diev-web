"use client";
import React, { useState, useEffect, useRef } from "react";
import { Calendar, ArrowRight, Newspaper } from "lucide-react";

interface NewsletterItem {
  id: number;
  date: string;
  headline: string;
  description: string;
  image: string;
  category: string;
}

const NewsletterComponent: React.FC = () => {
  const [visibleCards, setVisibleCards] = useState<Set<number>>(new Set());
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  const newsletterData: NewsletterItem[] = [
    {
      id: 1,
      date: "15 JUN 2025",
      headline: "DIEV Launches New Electric Scooter Series with Advanced Smart Features",
      description: "Revolutionary smart connectivity and IoT integration brings next-generation riding experience to Indian consumers.",
      image: "https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=400&h=250&fit=crop",
      category: "Product Launch"
    },
    {
      id: 2,
      date: "12 JUN 2025",
      headline: "Breakthrough in Battery Technology Extends Range to 150km on Single Charge",
      description: "New lithium-ion battery cells developed in-house provide 40% more efficiency than conventional alternatives.",
      image: "https://images.unsplash.com/photo-1593941707882-a5bac6861d75?w=400&h=250&fit=crop",
      category: "Innovation"
    },
    {
      id: 3,
      date: "08 JUN 2025",
      headline: "DIEV Partners with Major Charging Network to Install 500 Fast Charging Stations",
      description: "Strategic alliance ensures comprehensive charging infrastructure across 15 major Indian cities by end of 2025.",
      image: "https://images.unsplash.com/photo-1593941707445-24718e8c3f12?w=400&h=250&fit=crop",
      category: "Infrastructure"
    },
    {
      id: 4,
      date: "05 JUN 2025",
      headline: "Manufacturing Facility Achieves Carbon Neutral Status",
      description: "State-of-the-art manufacturing plant becomes first in India to achieve complete carbon neutrality in EV production.",
      image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=400&h=250&fit=crop",
      category: "Sustainability"
    }
  ];

  useEffect(() => {
    const observers = cardRefs.current.map((ref, index) => {
      if (!ref) return null;

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setVisibleCards((prev) => new Set([...prev, index]));
          }
        },
        { threshold: 0.3, rootMargin: "-20px" }
      );

      observer.observe(ref);
      return observer;
    });

    return () => {
      observers.forEach((observer) => {
        if (observer) {
          observer.disconnect();
        }
      });
    };
  }, []);

  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-12">
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-800 mb-2">
            Newsroom
          </h2>
        </div>

        {/* Newsletter Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {newsletterData.map((item, index) => (
            <div
              key={item.id}
              ref={(el) => {
                cardRefs.current[index] = el;
              }}
              className={`transform transition-all duration-700 ${
                visibleCards.has(index)
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-8"
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div className="bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow duration-300 p-6 cursor-pointer group">
                <div className="flex flex-col gap-4">
                  {/* Image Section */}
                  <div className="w-full">
                    <div className="relative overflow-hidden rounded-lg">
                      <img
                        src={item.image}
                        alt={item.headline}
                        className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute top-3 left-3">
                        <span className="bg-blue-600 text-white px-2 py-1 rounded text-xs font-medium">
                          {item.category}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Content Section */}
                  <div className="flex flex-col justify-between">
                    <div>
                      <div className="flex items-center space-x-2 mb-2">
                        <span className="text-sm text-gray-500 font-medium">{item.date.split(' ')[2]}</span>
                      </div>

                      <h3 className="text-xl font-bold text-gray-800 mb-2 group-hover:text-blue-600 transition-colors duration-300 line-clamp-2">
                        {item.headline}
                      </h3>

                      <p className="text-gray-600 text-sm leading-relaxed line-clamp-3 mb-4">
                        {item.description}
                      </p>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <Calendar className="w-4 h-4 text-gray-400" />
                        <span className="text-sm text-gray-500">{item.date}</span>
                      </div>
                      
                      <div className="flex items-center text-green-600 font-medium text-sm group-hover:text-green-700 transition-colors duration-300">
                        <span className="mr-2">Read More</span>
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Read More Button */}
        <div className="mt-12 text-left">
          <button className="inline-flex items-center text-green-600 font-medium hover:text-green-700 transition-colors duration-300">
            <span className="mr-2">Read More</span>
            <ArrowRight className="w-4 h-4 hover:translate-x-1 transition-transform duration-300" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default NewsletterComponent;
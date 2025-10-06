"use client";
import React, { useState, useEffect, useRef } from "react";
import { ChevronLeft, ChevronRight, Star, Quote, Pencil } from "lucide-react";
import Image from "next/image";
import mainLogo from "@/public/testimonial.png";
import Button from "@/component/ui/Button";

type TestimonialType = {
  name: string;
  role: string;
  image: string;
  rating: number;
  text: string;
};

const TestimonialSection = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [cardsToShow, setCardsToShow] = useState(3);
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const [dragOffset, setDragOffset] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [hasAnimated, setHasAnimated] = useState(false);

  const testimonials: TestimonialType[] = [
    {
      name: "Alex Chen",
      role: "Daily Commuter",
      image:
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
      rating: 5,
      text: "This scooter has completely transformed my daily commute. The battery life is incredible, and the smooth ride makes every journey enjoyable. Best investment I've made!",
    },
    {
      name: "Mike Rodriguez",
      role: "Tech Professional",
      image:
        "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
      rating: 5,
      text: "The smart features and app connectivity are game-changing. GPS tracking, remote diagnostics, and the ability to monitor my rides - it's like having a computer on wheels!",
    },
    {
      name: "Emily Watson",
      role: "Urban Explorer",
      image:
        "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
      rating: 4,
      text: "Perfect for city navigation! Lightweight, foldable, and the range is amazing. I can explore the entire city without worrying about battery life.",
    },
    {
      name: "David Kim",
      role: "Student",
      image:
        "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face",
      rating: 5,
      text: "As a college student, this has been a lifesaver. No more waiting for buses or expensive rideshares. Plus, it's fun to ride and gets me to class on time!",
    },
    {
      name: "Lisa Chang",
      role: "Business Owner",
      image:
        "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&h=150&fit=crop&crop=face",
      rating: 5,
      text: "Bought this for quick trips around town for my business. The build quality is exceptional and customer service is top-notch. Highly recommend!",
    },
    {
      name: "Sarah Johnson",
      role: "Fitness Enthusiast",
      image:
        "https://images.unsplash.com/photo-1494790108755-2616b667fcce?w=150&h=150&fit=crop&crop=face",
      rating: 5,
      text: "Great for my morning rides! The eco-friendly aspect aligns with my values, and the smooth acceleration makes every trip enjoyable.",
    },
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated) {
          setIsVisible(true);
          setHasAnimated(true);
        }
      },
      { threshold: 0.2 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => {
      if (sectionRef.current) observer.unobserve(sectionRef.current);
    };
  }, [hasAnimated]);

  // Responsive cards calculation
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 768) {
        setCardsToShow(1);
      } else if (window.innerWidth < 1024) {
        setCardsToShow(2);
      } else {
        setCardsToShow(3);
      }
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Reset currentIndex when cardsToShow changes to prevent out-of-bounds
  useEffect(() => {
    const maxIndex = testimonials.length - cardsToShow;
    if (currentIndex > maxIndex) {
      setCurrentIndex(Math.max(0, maxIndex));
    }
  }, [cardsToShow, currentIndex, testimonials.length]);

  // Drag handlers
  const handleDragStart = (e: React.MouseEvent | React.TouchEvent) => {
    setIsDragging(true);
    const clientX = "touches" in e ? e.touches[0].clientX : e.clientX;
    const clientY = "touches" in e ? e.touches[0].clientY : e.clientY;
    setDragStart({ x: clientX, y: clientY });
    setDragOffset(0);
  };

  const handleDragMove = (e: React.MouseEvent | React.TouchEvent) => {
    if (!isDragging) return;

    e.preventDefault();
    const clientX = "touches" in e ? e.touches[0].clientX : e.clientX;
    const deltaX = clientX - dragStart.x;
    setDragOffset(deltaX);
  };

  const handleDragEnd = () => {
    if (!isDragging) return;

    setIsDragging(false);
    const threshold = 100; // Minimum drag distance to trigger slide change

    if (Math.abs(dragOffset) > threshold) {
      if (dragOffset > 0) {
        // Dragged right - go to previous
        prevSlide();
      } else {
        // Dragged left - go to next
        nextSlide();
      }
    }

    setDragOffset(0);
  };

  // Add global event listeners for drag
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => handleDragMove(e as any);
    const handleMouseUp = () => handleDragEnd();
    const handleTouchMove = (e: TouchEvent) => handleDragMove(e as any);
    const handleTouchEnd = () => handleDragEnd();

    if (isDragging) {
      document.addEventListener("mousemove", handleMouseMove);
      document.addEventListener("mouseup", handleMouseUp);
      document.addEventListener("touchmove", handleTouchMove, {
        passive: false,
      });
      document.addEventListener("touchend", handleTouchEnd);
    }

    return () => {
      document.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseup", handleMouseUp);
      document.removeEventListener("touchmove", handleTouchMove);
      document.removeEventListener("touchend", handleTouchEnd);
    };
  }, [isDragging, dragStart, dragOffset]);

  // Calculate total number of slides (pages)
  const totalSlides = Math.max(1, testimonials.length - cardsToShow + 1);
  
  // Current slide number (0-based)
  const currentSlide = currentIndex;

  const nextSlide = () => {
    setCurrentIndex((prev) => {
      const maxIndex = testimonials.length - cardsToShow;
      return prev >= maxIndex ? 0 : prev + 1;
    });
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => {
      const maxIndex = testimonials.length - cardsToShow;
      return prev === 0 ? maxIndex : prev - 1;
    });
  };

  const goToSlide = (slideIndex: number) => {
    setCurrentIndex(slideIndex);
  };

  const getVisibleTestimonials = () => {
    const visible = [];
    for (let i = 0; i < cardsToShow; i++) {
      const index = (currentIndex + i) % testimonials.length;
      visible.push({ ...testimonials[index], displayIndex: index });
    }
    return visible;
  };

  return (
    <section className="py-8 bg-white" ref={sectionRef}>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div 
            className={`inline-flex items-center justify-center w-16 h-16 bg-white border border-black rounded-full mb-8 transition-all duration-700 ease-out ${
              isVisible 
                ? 'opacity-100 transform translate-y-0' 
                : 'opacity-0 transform translate-y-8'
            }`}
          >
            <Image
              src={mainLogo}
              alt="Main Logo"
              width={48}
              height={48}
              className="w-8 h-8"
            />
          </div>

          <h2 
            className={`text-4xl lg:text-5xl font-bold text-gray-900 mb-4 transition-all duration-700 ease-out delay-100 ${
              isVisible 
                ? 'opacity-100 transform translate-y-0' 
                : 'opacity-0 transform translate-y-8'
            }`}
          >
            What Our Riders Say
          </h2>

          <p 
            className={`text-lg text-gray-600 max-w-2xl mx-auto transition-all duration-700 ease-out delay-200 ${
              isVisible 
                ? 'opacity-100 transform translate-y-0' 
                : 'opacity-0 transform translate-y-8'
            }`}
          >
            Real experiences from real riders who've made the switch to electric
          </p>

          {/* Decorative line */}
          <div 
            className={`w-16 h-1 bg-blue-500 mx-auto mt-6 transition-all duration-700 ease-out delay-300 ${
              isVisible 
                ? 'opacity-100 transform scale-x-100' 
                : 'opacity-0 transform scale-x-0'
            }`}
          ></div>
        </div>

        {/* Testimonials Grid */}
        <div className="relative container mx-auto">
          <div
            ref={containerRef}
            className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 mb-12 transition-transform duration-300 ${
              isDragging ? "cursor-grabbing" : "cursor-grab"
            }`}
            style={{
              transform: `translateX(${dragOffset}px)`,
            }}
            onMouseDown={handleDragStart}
            onTouchStart={handleDragStart}
          >
            {getVisibleTestimonials().map((testimonial, index) => {
              const isCenter = cardsToShow === 3 && index === 1;
              
              // Different animation directions for each card
              const getAnimationClasses = () => {
                if (!isVisible) {
                  if (index === 0) return 'opacity-0 transform -translate-x-16 translate-y-8';
                  if (index === 1) return 'opacity-0 transform translate-y-16';
                  if (index === 2) return 'opacity-0 transform translate-x-16 translate-y-8';
                }
                return 'opacity-100 transform translate-x-0 translate-y-0';
              };

              const cardClasses = `
                relative rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-700 ease-out h-full select-none
                ${getAnimationClasses()}
                ${
                  isCenter
                    ? "bg-black text-white transform scale-105"
                    : "bg-white hover:transform hover:scale-105"
                }
                ${isDragging ? "pointer-events-none" : ""}
              `;

              return (
                <div
                  key={`${testimonial.displayIndex}-${index}`}
                  className={cardClasses}
                  style={{
                    transitionDelay: `${400 + (index * 150)}ms`
                  }}
                >
                  {/* Profile Section */}
                  <div className="flex items-center gap-4 mb-6">
                    <img
                      src={testimonial.image}
                      alt={testimonial.name}
                      className="w-12 h-12 rounded-full object-cover"
                      draggable={false}
                    />
                    <div>
                      <h4
                        className={`font-semibold text-lg ${
                          isCenter ? "text-white" : "text-gray-900"
                        }`}
                      >
                        {testimonial.name}
                      </h4>
                      <p
                        className={`text-sm ${
                          isCenter ? "text-gray-300" : "text-gray-600"
                        }`}
                      >
                        {testimonial.role}
                      </p>
                    </div>
                  </div>

                  {/* Rating */}
                  <div className="mb-6">
                    <div className="flex gap-1">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`w-4 h-4 ${
                            i < testimonial.rating
                              ? "fill-yellow-400 text-yellow-400"
                              : isCenter
                              ? "text-gray-600"
                              : "text-gray-300"
                          }`}
                        />
                      ))}
                    </div>
                  </div>

                  {/* Testimonial Text */}
                  <blockquote
                    className={`text-base leading-relaxed mb-6 ${
                      isCenter ? "text-white" : "text-gray-700"
                    }`}
                  >
                    "{testimonial.text}"
                  </blockquote>
                </div>
              );
            })}
          </div>

          {/* Navigation Controls */}
          <div 
            className={`flex items-center justify-center gap-6 transition-all duration-700 ease-out delay-700 ${
              isVisible 
                ? 'opacity-100 transform translate-y-0' 
                : 'opacity-0 transform translate-y-8'
            }`}
          >
            <button
              onClick={prevSlide}
              className="w-12 h-12 bg-white rounded-full shadow-lg hover:shadow-xl flex items-center justify-center transition-all duration-300 hover:scale-110 disabled:opacity-50 disabled:cursor-not-allowed border"
            >
              <ChevronLeft className="w-6 h-6 text-gray-700" />
            </button>

            {/* Fixed Dots Indicator */}
            <div className="flex gap-2">
              {Array.from({ length: totalSlides }).map((_, index) => {
                const isActive = currentSlide === index;
                return (
                  <button
                    key={index}
                    onClick={() => goToSlide(index)}
                    className={`h-3 rounded-full transition-all duration-300 ${
                      isActive
                        ? "bg-gray-900 w-8"
                        : "bg-gray-300 hover:bg-gray-400 w-3"
                    }`}
                    aria-label={`Go to slide ${index + 1}`}
                  />
                );
              })}
            </div>

            <button
              onClick={nextSlide}
              className="w-12 h-12 bg-white rounded-full shadow-lg hover:shadow-xl flex items-center justify-center transition-all duration-300 hover:scale-110 disabled:opacity-50 disabled:cursor-not-allowed border"
            >
              <ChevronRight className="w-6 h-6 text-gray-700" />
            </button>
          </div>

          {/* Optional: Current slide indicator text */}
          <div className="text-center mt-4">
            <span className="text-sm text-gray-500">
              {currentSlide + 1} of {totalSlides}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialSection;
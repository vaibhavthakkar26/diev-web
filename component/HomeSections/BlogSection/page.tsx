"use client";
import React, { useState, useEffect, useRef } from "react";
import { Calendar, ArrowUpRight, BookOpen, Clock, User } from "lucide-react";
import Image, { StaticImageData } from "next/image";
import BlogOne from "@/public/bikeride.png";
import BlogTwo from "@/public/buildingView.png";
import BlogThree from "@/public/showroomView.png";
import FeatureBlog from "@/public/demoHeroImg.png";
import Button from "@/component/ui/Button";
import Link from "next/link";

interface BlogItem {
  id: number;
  date: string;
  title: string;
  description: string;
  readTime: string;
  image: string | StaticImageData;
}

const BlogComponent: React.FC = () => {
  const [visibleCards, setVisibleCards] = useState<Set<number>>(new Set());
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  const blogData: BlogItem[] = [
    {
      id: 2,
      date: "8 JUN 2025",
      title:
        "Zero Emissions, Maximum Impact: The Environmental Benefits of Electric Scooters",
      description:
        "Learn how switching to electric scooters can significantly reduce your carbon footprint and contribute to cleaner air in urban areas.",
      readTime: "6 min read",
      image: FeatureBlog,
    },
    {
      id: 3,
      date: "5 JUN 2025",
      title: "DIEV Apex Review: Performance Meets Sustainability",
      description:
        "An in-depth review of the DIEV Apex electric scooter, exploring its advanced features, performance capabilities, and user experience.",
      readTime: "10 min read",
      image: BlogTwo,
    },
    {
      id: 4,
      date: "3 JUN 2025",
      title: "Smart Commuting: How Electric Scooters Save You Time and Money",
      description:
        "Discover the economic advantages of electric scooter commuting and how it can transform your daily travel routine.",
      readTime: "7 min read",
      image: BlogOne,
    },
    {
      id: 5,
      date: "30 MAY 2025",
      title: "Battery Technology Breakthrough: Longer Range, Faster Charging",
      description:
        "Explore the latest advancements in electric scooter battery technology and what it means for the future of e-mobility.",
      readTime: "9 min read",
      image: BlogThree,
    },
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

  const handleBlogClick = (blogId: number) => {
    // This would navigate to the blog page
    console.log(`Navigate to blog page for blog ID: ${blogId}`);
    // In a real app: router.push(`/blog/${blogId}`) or similar
  };

  return (
    <section className="py-16 bg-white overflow-x-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gray-100 rounded-full mb-6">
            <BookOpen className="w-8 h-8 text-gray-700" />
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold text-black mb-4">
            Our Blog
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Insights, thoughts, and expertise from our team of innovators and
            industry experts
          </p>
        </div>

        {/* Blog Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {blogData.map((item, index) => (
            <div
              key={item.id}
              ref={(el) => {
                cardRefs.current[index] = el;
              }}
              className={`transform transition-all duration-700 cursor-pointer group ${
                visibleCards.has(index)
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-8"
              }`}
              style={{ transitionDelay: `${index * 150}ms` }}
              onClick={() => handleBlogClick(item.id)}
            >
              <div className="bg-white rounded-2xl shadow-lg border border-gray-200 overflow-hidden hover:shadow-xl hover:border-gray-300 transition-all duration-300 h-full flex flex-col">
                {/* Image */}
                <div className="relative overflow-hidden">
                  <Image
                    src={item.image}
                    alt={item.title}
                    className="w-fit h-fit object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>

                {/* Content */}
                <div className="p-6 flex-1 flex flex-col">
                  <div className="flex items-center space-x-4 mb-4">
                    <div className="flex items-center space-x-2">
                      <Calendar className="w-4 h-4 text-gray-400" />
                      <span className="text-sm text-gray-500 font-medium">
                        {item.date}
                      </span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Clock className="w-4 h-4 text-gray-400" />
                      <span className="text-sm text-gray-500 font-medium">
                        {item.readTime}
                      </span>
                    </div>
                  </div>

                  <h3 className="text-xl font-bold text-black mb-3 group-hover:text-gray-700 transition-colors duration-300 line-clamp-2 flex-grow">
                    {item.title}
                  </h3>

                  <p className="text-gray-600 text-sm leading-relaxed mb-6 line-clamp-3 flex-grow">
                    {item.description}
                  </p>

                  <div className="mt-auto pt-4 border-t border-gray-100">
                    <div className="flex items-end justify-end">
                      <div className="flex items-center space-x-2 text-sm font-medium text-gray-900 group-hover:text-gray-700 transition-colors duration-300">
                        <span>Read Article</span>
                        <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center group-hover:bg-gray-200 transition-colors duration-300">
                          <ArrowUpRight className="w-4 h-4 text-gray-600" />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View All Blogs Button */}
        <div className="text-center mt-12">
          <Link href="/blog">
            <Button
              variant="outline"
              size="md"
              endIcon={<ArrowUpRight className="w-5 h-5" />}
            >
              View All Blogs
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default BlogComponent;

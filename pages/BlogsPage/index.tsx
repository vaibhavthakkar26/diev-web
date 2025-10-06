"use client";
import React, { useState, useEffect, useRef } from "react";
import {
  Calendar,
  User,
  Eye,
  ArrowRight,
  Search,
  ChevronRight,
  Clock,
  ArrowUpRight,
  SendHorizontal,
} from "lucide-react";
import Button from "@/component/ui/Button";
import Image from "next/image";
import BlogOne from "@/public/bikeride.png";
import BlogTwo from "@/public/buildingView.png";
import BlogThree from "@/public/showroomView.png";
import FeatureBlog from "@/public/demoHeroImg.png";
import Link from "next/link";
import BlogCTASection from "@/component/BlogCTASection";

const BlogPage = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [visibleCards, setVisibleCards] = useState<Set<number>>(new Set());
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  const featuredPost = {
    id: 1,
    title:
      "RIDE ELECTRIC",
    excerpt:
      "DIEV is more than just a vehicle—it’s a movement towards a sustainable and innovative future.",
    image: FeatureBlog,
    author: "Sarah Chen",
    date: "June 10, 2025",
    readTime: "8 min read",
    views: "2.1k",
    category: "Technology",
    featured: true,
  };

  const blogPosts = [
    {
      id: 2,
      title:
        "Zero Emissions, Maximum Impact: The Environmental Benefits of Electric Scooters",
      excerpt:
        "Learn how switching to electric scooters can significantly reduce your carbon footprint and contribute to cleaner air in urban areas.",
      image: BlogOne,
      author: "Mark Johnson",
      date: "June 8, 2025",
      readTime: "6 min read",
      views: "1.8k",
      category: "Sustainability",
      url: "blog/zero-emissions-environmental-benefits",
    },
    {
      id: 3,
      title: "DIEV Apex Review: Performance Meets Sustainability",
      excerpt:
        "An in-depth review of the DIEV Apex electric scooter, exploring its advanced features, performance capabilities, and user experience.",
      image: BlogTwo,
      author: "Emily Rodriguez",
      date: "June 5, 2025",
      readTime: "10 min read",
      views: "3.2k",
      category: "Reviews",
      url: "blog/diev-apex-review-performance-sustainability",
    },
    {
      id: 4,
      title: "Smart Commuting: How Electric Scooters Save You Time and Money",
      excerpt:
        "Discover the economic advantages of electric scooter commuting and how it can transform your daily travel routine.",
      image: BlogThree,
      author: "David Park",
      date: "June 3, 2025",
      readTime: "7 min read",
      views: "1.5k",
      category: "Lifestyle",
      url: "blog/diev-apex-review-performance-sustainability",
    },
    {
      id: 5,
      title: "Battery Technology Breakthrough: Longer Range, Faster Charging",
      excerpt:
        "Explore the latest advancements in electric scooter battery technology and what it means for the future of e-mobility.",
      image: BlogTwo,
      author: "Dr. Lisa Wang",
      date: "May 30, 2025",
      readTime: "9 min read",
      views: "2.7k",
      category: "Technology",
      url: "blog/diev-apex-review-performance-sustainability",
    },
    {
      id: 6,
      title:
        "Urban Planning and Electric Mobility: Building Sustainable Cities",
      excerpt:
        "How city planners are integrating electric scooters into urban infrastructure to create more sustainable and livable cities.",
      image: BlogThree,
      author: "Michael Brown",
      date: "May 28, 2025",
      readTime: "12 min read",
      views: "1.9k",
      category: "Sustainability",
      url: "blog/diev-apex-review-performance-sustainability",
    },
    {
      id: 7,
      title: "Safety First: Essential Tips for Electric Scooter Riders",
      excerpt:
        "Comprehensive safety guidelines and best practices for electric scooter riders to ensure safe and enjoyable rides.",
      image: BlogOne,
      author: "Anna Taylor",
      date: "May 25, 2025",
      readTime: "5 min read",
      views: "4.1k",
      category: "Lifestyle",
      url: "blog/diev-apex-review-performance-sustainability",
    },
  ];

  const filteredPosts = blogPosts.filter(
    (post) =>
      post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(searchTerm.toLowerCase())
  );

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
  }, [filteredPosts]);

  const handleBlogClick = (blogUrl: string) => {
    console.log(`Navigate to blog page: ${blogUrl}`);
    // In a real app: router.push(blogUrl) or similar
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="pt-32 pb-12 px-4 sm:px-6 lg:px-8">
        <div className="container mx-auto text-center mb-12">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 text-gray-900">
            EV Insights
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Discover the latest trends, technologies, and stories shaping the
            future of electric mobility
          </p>
        </div>
      </section>

      {/* Featured Post */}
      <section className="px-4 sm:px-6 lg:px-8 mb-20">
        <div className="container mx-auto">
          <div className="bg-white rounded-3xl overflow-hidden border border-gray-100 shadow-sm grid lg:grid-cols-2">
            <div className="p-8 lg:p-12 flex flex-col justify-center">
              
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
                {featuredPost.title}
              </h2>
              <p className="text-gray-600 text-lg mb-8">
                {featuredPost.excerpt}
              </p>
              <div className="flex items-center gap-6 text-sm text-gray-500 mb-8">
               
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4" />
                  <span>{featuredPost.date}</span>
                </div>
              </div>
              <Link href={"blog/ride-electric"}>
                <Button
                  variant="outline"
                  size="sm"
                  endIcon={<ArrowRight className="w-5 h-5" />}
                  className="w-fit"
                >
                  Read Article
                </Button>
              </Link>
            </div>
            <div>
              <Image
                src={featuredPost.image}
                alt={featuredPost.title}
                className="w-fit h-fit object-cover flex "
              />
            </div>
          </div>
        </div>
      </section>

      {/* Search Bar */}
      <div className="w-full container mx-auto px-4 sm:px-6 lg:px-8 mb-12">
        <div className="relative bg-white rounded-2xl shadow-lg border border-gray-200 flex items-center px-4 sm:px-6 py-4 sm:py-5">
          <Search className="w-5 h-5 text-gray-400 mr-3" />
          <input
            type="text"
            placeholder="Search articles, topics, or keywords..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="flex-1 text-gray-900 placeholder-gray-500 bg-transparent border-none outline-none focus:ring-0 text-sm sm:text-base"
          />
        </div>
      </div>

      {/* Blog Posts Grid */}
      <section className="px-4 sm:px-6 lg:px-8 mb-20">
        <div className="container mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 mb-12">
            Latest Articles
          </h2>
          {filteredPosts.length === 0 ? (
            <div className="text-center py-20 text-gray-500 text-lg">
              No articles found matching your search.
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8">
              {filteredPosts.map((post, index) => (
                <div
                  key={post.id}
                  ref={(el) => {
                    cardRefs.current[index] = el;
                  }}
                  className={`transform transition-all duration-700 cursor-pointer group ${
                    visibleCards.has(index)
                      ? "opacity-100 translate-y-0"
                      : "opacity-0 translate-y-8"
                  }`}
                  style={{ transitionDelay: `${index * 150}ms` }}
                >
                  <Link href={post.url}>
                    <div className="bg-white rounded-2xl shadow-lg border border-gray-200 overflow-hidden hover:shadow-xl hover:border-gray-300 transition-all duration-300 h-full flex flex-col">
                      {/* Image */}
                      <div className="relative overflow-hidden">
                        <Image
                          src={post.image}
                          alt={post.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      </div>

                      {/* Content */}
                      <div className="p-6 flex-1 flex flex-col">
                        <div className="flex items-center space-x-4 mb-4">
                          <div className="flex items-center space-x-2">
                            <Calendar className="w-4 h-4 text-gray-400" />
                            <span className="text-sm text-gray-500 font-medium">
                              {post.date}
                            </span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <Clock className="w-4 h-4 text-gray-400" />
                            <span className="text-sm text-gray-500 font-medium">
                              {post.readTime}
                            </span>
                          </div>
                        </div>

                        <h3 className="text-xl font-bold text-black mb-3 group-hover:text-gray-700 transition-colors duration-300 line-clamp-2 flex-grow">
                          {post.title}
                        </h3>

                        <p className="text-gray-600 text-sm leading-relaxed mb-6 line-clamp-3 flex-grow">
                          {post.excerpt}
                        </p>

                        <div className="mt-auto pt-4 border-t border-gray-100">
                          <div className="flex items-center justify-between">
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
                  </Link>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Newsletter Section */}
     <BlogCTASection />
    </div>
  );
};

export default BlogPage;

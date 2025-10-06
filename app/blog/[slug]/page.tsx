"use client";
import React from "react";
import {
  Calendar,
  User,
  Eye,
  ArrowLeft,
  Clock,
  Share2,
  BookmarkPlus,
  ChevronRight,
} from "lucide-react";
import Button from "@/component/ui/Button";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

// Import your images
import BlogOne from "@/public/bikeride.png";
import BlogTwo from "@/public/buildingView.png";
import BlogThree from "@/public/showroomView.png";
import FeatureBlog from "@/public/bike-charge.png";
import BlogCTASection from "@/component/BlogCTASection";

// Mock data - in a real app, this would come from your CMS or API
const blogPosts = {
  "ride-electric": {
    id: 1,
    title:
      "Ride Electric",
    content: `
      <p>DIEV is more than just a vehicle—it’s a movement towards a sustainable and innovative future. Our electric two-wheelers are designed to deliver unmatched efficiency, reliability, and environmental benefits. With the integration of advanced battery-swapping technology, we’ve redefined the electric riding experience by eliminating long charging times.</p>
      <p>Whether you’re commuting to work, exploring your city, or embarking on a long journey, DIEV ensures a smooth, hassle-free ride. Say goodbye to the inconvenience of waiting for your battery to charge and hello to seamless mobility. Our mission is to create a cleaner, greener future without compromising on performance, style, or comfort.</p>`,
    image: FeatureBlog,
    author: "Sarah Chen",
    date: "June 10, 2025",
    readTime: "8 min read",
    views: "2.1k",
    category: "Technology",
    tags: [
      "Electric Vehicles",
      "Urban Planning",
      "Sustainability",
      "Technology",
    ],
  },
  "zero-emissions-environmental-benefits": {
    id: 2,
    title:
      "Zero Emissions, Maximum Impact: The Environmental Benefits of Electric Scooters",
    content: `
      <p>In an era where environmental consciousness is at the forefront of global concerns, electric scooters represent a significant step toward sustainable urban transportation. These innovative vehicles offer a practical solution to reduce our carbon footprint while maintaining the convenience and flexibility modern life demands.</p>

      <h2>Understanding Carbon Footprint</h2>
      <p>Every transportation choice we make has an environmental impact. Traditional gasoline-powered vehicles contribute significantly to greenhouse gas emissions, air pollution, and noise pollution in urban areas. Electric scooters, by contrast, produce zero direct emissions and operate with minimal environmental impact.</p>

      <p>The lifecycle carbon footprint of an electric scooter, including manufacturing and energy consumption, is substantially lower than that of conventional vehicles. When charged with renewable energy, the environmental benefits become even more pronounced.</p>

      <h2>Air Quality Improvement</h2>
      <p>Urban air quality has become a critical health concern in cities worldwide. Electric scooters contribute to cleaner air by eliminating tailpipe emissions that are common with traditional vehicles. This improvement in air quality has direct health benefits for urban residents, particularly those with respiratory conditions.</p>

      <p>Studies have shown that cities with higher adoption rates of electric micro-mobility solutions experience measurable improvements in air quality indices, leading to better public health outcomes.</p>
    `,
    image: BlogOne,
    author: "Mark Johnson",
    date: "June 8, 2025",
    readTime: "6 min read",
    views: "1.8k",
    category: "Sustainability",
    tags: ["Environment", "Sustainability", "Clean Energy", "Health"],
  },
  "diev-apex-review-performance-sustainability": {
    id: 3,
    title: "DIEV Apex Review: Performance Meets Sustainability",
    content: `
      <p>The DIEV Apex represents the pinnacle of electric scooter engineering, combining high-performance capabilities with environmental responsibility. After extensive testing, we're excited to share our comprehensive review of this remarkable vehicle.</p>

      <h2>Design and Build Quality</h2>
      <p>The DIEV Apex immediately impresses with its sleek, modern design and premium build quality. The aluminum alloy frame provides excellent durability while keeping the weight manageable for daily use. Every component feels thoughtfully designed and built to last.</p>

      <h2>Performance Capabilities</h2>
      <p>With a top speed of 45 km/h and a range of up to 65 kilometers on a single charge, the DIEV Apex delivers exceptional performance for both urban commuting and leisure rides. The powerful motor provides smooth acceleration and reliable performance even on inclines.</p>
    `,
    image: BlogTwo,
    author: "Emily Rodriguez",
    date: "June 5, 2025",
    readTime: "10 min read",
    views: "3.2k",
    category: "Reviews",
    tags: ["Review", "DIEV", "Performance", "Electric Scooters"],
  },
};

// Related posts data
const relatedPosts = [
  {
    id: 4,
    title: "Smart Commuting: How Electric Scooters Save You Time and Money",
    excerpt:
      "Discover the economic advantages of electric scooter commuting and how it can transform your daily travel routine.",
    image: BlogThree,
    author: "David Park",
    date: "June 3, 2025",
    readTime: "7 min read",
    category: "Lifestyle",
    slug: "diev-apex-review-performance-sustainability",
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
    category: "Technology",
    slug: "zero-emissions-environmental-benefits",
  },
  {
    id: 6,
    title: "Safety First: Essential Tips for Electric Scooter Riders",
    excerpt:
      "Comprehensive safety guidelines and best practices for electric scooter riders to ensure safe and enjoyable rides.",
    image: BlogOne,
    author: "Anna Taylor",
    date: "May 25, 2025",
    readTime: "5 min read",
    category: "Lifestyle",
    slug: "zero-emissions-environmental-benefits",
  },
];

interface BlogDetailPageProps {
  params: {
    slug: string;
  };
}

const BlogDetailPage = async ({ params }: { params: Promise<{ slug: string }> }) => {
  const { slug } = await params;
  const post = blogPosts[slug as keyof typeof blogPosts];

  if (!post) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Back Button */}
      <div className="pt-24 pb-8 px-4 sm:px-6 lg:px-8">
        <div className="container mx-auto">
          <Link href="/blog">
            <Button
              variant="outline"
              size="sm"
              startIcon={<ArrowLeft className="w-4 h-4" />}
              className="mb-8"
            >
              Back to Blog
            </Button>
          </Link>
        </div>
      </div>

      {/* Article Header */}
      <section className="px-4 sm:px-6 lg:px-8 mb-12">
        <div className="container mx-auto max-w-4xl">
          <div className="text-center mb-12">
            <span className="bg-[#76a1bc] text-white px-4 py-2 rounded-full text-sm font-medium mb-6 inline-block">
              {post.category}
            </span>
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
              {post.title}
            </h1>

            {/* Article Meta */}
            <div className="flex items-center justify-center gap-6 text-sm text-gray-500 mb-8 flex-wrap">
              
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                <span>{post.date}</span>
              </div>
              {/* <div className="flex items-center gap-2">
                <Clock className="w-4 h-4" />
                <span>{post.readTime}</span>
              </div> */}
              <div className="flex items-center gap-2">
                <Eye className="w-4 h-4" />
                <span>{post.views}</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex items-center justify-center gap-4 mb-12">
              <Button
                variant="outline"
                size="sm"
                startIcon={<Share2 className="w-4 h-4" />}
                className="text-gray-600"
              >
                Share
              </Button>
              <Button
                variant="outline"
                size="sm"
                startIcon={<BookmarkPlus className="w-4 h-4" />}
                className="text-gray-600"
              >
                Save
              </Button>
            </div>
          </div>

          {/* Featured Image */}
          <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-3xl overflow-hidden mb-12 h-96 flex items-center justify-center">
            <Image
              src={post.image}
              alt={post.title}
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Article Content */}
      <section className="px-4 sm:px-6 lg:px-8 mb-16">
        <div className="container mx-auto max-w-4xl">
          <div className="prose prose-lg max-w-none">
            <div
              className="text-gray-700 leading-relaxed"
              dangerouslySetInnerHTML={{ __html: post.content }}
              style={{
                fontSize: "1.125rem",
                lineHeight: "1.8",
              }}
            />
          </div>
        </div>
      </section>

      {/* Tags */}
      {/* <section className="px-4 sm:px-6 lg:px-8 mb-16">
        <div className="container mx-auto max-w-4xl">
          <div className="border-t border-gray-200 pt-8">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Tags</h3>
            <div className="flex flex-wrap gap-3">
              {post.tags.map((tag, index) => (
                <span
                  key={index}
                  className="bg-gray-100 text-gray-700 px-4 py-2 rounded-full text-sm hover:bg-gray-200 transition-colors cursor-pointer"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section> */}

      {/* Author Section */}
      <section className="px-4 sm:px-6 lg:px-8 mb-16">
        <div className="container mx-auto max-w-4xl">
          <div className="bg-gray-50 rounded-2xl p-8">
            <div className="flex items-start gap-6">
              <div className="w-16 h-16 bg-gradient-to-br from-[#76a1bc] to-[#5a8da8] rounded-full flex items-center justify-center text-white font-bold text-xl">
                {post.author
                  .split(" ")
                  .map((n) => n[0])
                  .join("")}
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  {post.author}
                </h3>
                <p className="text-gray-600 mb-4">
                  Technology writer and electric mobility enthusiast with over 8
                  years of experience covering sustainable transportation
                  solutions.
                </p>
                <div className="flex gap-4 text-sm text-gray-500">
                  <span>15 Articles</span>
                  <span>•</span>
                  <span>2.3k Followers</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related Articles */}
      <section className="px-4 sm:px-6 lg:px-8 mb-20">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">
            Related Articles
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {relatedPosts.map((relatedPost) => (
              <Link key={relatedPost.id} href={`/blog/${relatedPost.slug}`}>
                <article className="bg-white rounded-2xl overflow-hidden border border-gray-100 hover:shadow-lg transition-all duration-300 hover:-translate-y-1 group">
                  <div className="bg-gradient-to-br from-gray-50 to-gray-100 h-48 flex items-center justify-center">
                    <Image
                      src={relatedPost.image}
                      alt={relatedPost.title}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div className="p-6">
                    <div className="flex items-center gap-3 mb-4">
                      <span className="text-[#76a1bc] text-sm font-semibold bg-blue-50 px-3 py-1 rounded-full">
                        {relatedPost.category}
                      </span>
                      {/* <span className="text-gray-400 text-sm">
                        {relatedPost.readTime}
                      </span> */}
                    </div>

                    <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-[#76a1bc] transition-colors">
                      {relatedPost.title}
                    </h3>

                    <p className="text-gray-600 mb-6 leading-relaxed line-clamp-3">
                      {relatedPost.excerpt}
                    </p>

                    <div className="flex items-center justify-between text-sm text-gray-500">
                      <div className="flex items-center gap-1">
                        <User className="w-4 h-4" />
                        <span>{relatedPost.author}</span>
                      </div>
                      <button className="text-gray-400 group-hover:text-blue-600 transition-colors">
                        <ChevronRight className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                </article>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
     <BlogCTASection />
    </div>
  );
};

export default BlogDetailPage;

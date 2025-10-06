"use client";
import Image from "next/image";
import React from "react";
import JobDetailsModal from "@/component/Modals/jobdetails";
import { useState } from "react";
import JobApply from "@/component/Modals/JobApply";
import teamImg from "@/public/careerImg.png";
import Innovation from "@/public/career_img/innovation.png";
import Balance from "@/public/career_img/balance.png";
import Health from "@/public/career_img/health.png";
import Learning from "@/public/career_img/learning.png";
import Team from "@/public/career_img/team.png";
import Salary from "@/public/career_img/salary.png";
import Button from "@/component/ui/Button";

function CarrerPage() {
  const [isDetailsOpen, setIsDetailsOpen] = useState(false);
  const [isApplyOpen, setIsApplyOpen] = useState(false);

  const benefits = [
    {
      icon: Innovation,
      title: "Innovation Culture",
      description:
        "Work on cutting-edge technology and shape the future of mobility",
    },
    {
      icon: Balance,
      title: "Work-Life Balance",
      description: "Flexible working hours and remote work options",
    },
    {
      icon: Learning,
      title: "Learning & Development",
      description:
        "Continuous learning opportunities and professional development support",
    },
    {
      icon: Team,
      title: "Team Environment",
      description: "Collaborative and inclusive workplace culture",
    },
    {
      icon: Salary,
      title: "Competitive Salary",
      description:
        "Industry-leading compensation packages with regular performance reviews",
    },
    {
      icon: Health,
      title: "Health & Wellness",
      description: "Comprehensive health insurance and wellness programs",
    },
  ];

  // Function to handle opening apply modal from job details modal
  const handleApplyFromDetails = () => {
    setIsDetailsOpen(false);
    setIsApplyOpen(true);
  };

  // Function to handle direct apply button click
  const handleDirectApply = () => {
    setIsApplyOpen(true);
  };

  // Function to handle view details button click
  const handleViewDetails = () => {
    setIsDetailsOpen(true);
  };

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="container mx-auto relative bg-white pt-20 lg:pt-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[600px]">
          
          <div className="flex flex-col justify-center px-6 sm:px-12 py-6 lg:py-24 z-10 relative">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-black leading-tight mb-6">
              Join DIEV and <br />
              Build Your Future
            </h1>
            <p className="text-base sm:text-lg text-black mb-8 leading-relaxed max-w-xl">
              At Denji International Electric Vehicle (DIEV), we believe that
              our people are the driving force behind our innovation and
              success. We are not just a workplace; we are a dynamic and
              inclusive community where every individual’s ideas are valued,
              creativity is nurtured, and innovation thrives. Our work culture
              fosters collaboration, professional growth, and a sense of
              purpose, empowering each team member to make a tangible impact in
              shaping the future of mobility.
            </p>
            <div>
              <Button variant="primary" size="md" onClick={handleDirectApply}>
                Apply Now
              </Button>
            </div>
          </div>

          {/* Right Image */}
          <div className="relative flex items-center justify-center p-6 lg:p-12">
            <Image
              src={teamImg}
              alt="Team at DIEV"
              className="w-full h-auto max-h-[500px] object-cover rounded-2xl"
              priority
            />
          </div>
        </div>
      </section>

      {/* About Section */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-12">
        <div className="container mx-auto">
          <div className="max-w-3xl">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-black mb-4 lg:mb-6">
              More Than a Job – Enjoy Work-Life Balance & Growth
            </h2>
            <p className="text-base sm:text-lg text-black leading-relaxed">
              When you join DIEV, you become part of a mission-driven
              organization that is committed to revolutionizing transportation
              in India and beyond. As a part of our team, you will work in an
              environment where challenges inspire innovation, and efforts are
              celebrated. Our employees are our biggest USP, and we pride
              ourselves on creating opportunities for growth, learning, and
              success.
            </p>
          </div>
        </div>
      </div>

      {/* Benefits Section with Sticky Scroll */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-12">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16">
            {/* Sticky Image Container */}
            <div className="relative order-2 lg:order-1">
              <div className="sticky top-20 h-[300px] sm:h-[400px] lg:h-[500px]">
                <Image
                  src="/images/join-company-1.jpg"
                  alt="DIEV Team"
                  fill
                  className="object-cover rounded-lg shadow-lg"
                />
              </div>
            </div>

            {/* Benefits List - This will scroll past the sticky image */}
            <div className="order-1 lg:order-2">
              <div className="space-y-6 lg:space-y-8">
                {benefits.map((benefit, index) => {
                  return (
                    <div
                      key={index}
                      className="bg-white p-6 lg:p-8 transition duration-300 shadow-lg border border-black rounded-2xl"
                    >
                      <div className="flex items-start sm:items-center gap-4 mb-4">
                        <Image
                          src={benefit.icon}
                          alt={benefit.title}
                          className="w-8 h-8 lg:w-10 lg:h-10 object-contain mt-1 sm:mt-0"
                          width={40}
                          height={40}
                        />
                        <h3 className="text-xl lg:text-2xl font-semibold text-black">
                          {benefit.title}
                        </h3>
                      </div>
                      <p className="text-black text-base lg:text-lg leading-relaxed">
                        {benefit.description}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white py-12 lg:py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="container mx-auto">
            <div className="text-center mb-12 lg:mb-16">
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-black mb-4 lg:mb-6">
                Ready to Make a Difference? Find Your Next Role Below.
              </h2>
              <p className="text-base sm:text-lg text-gray-700 max-w-5xl mx-auto leading-relaxed">
                If you’re passionate about sustainability, technology, and
                making a difference, we want to hear from you. Click on Apply
                now an Fill the form and take the first step toward a fulfilling
                career with DIEV. Let’s shape the future, together!
              </p>
            </div>

            {/* Job Posting - Updated styling */}
            <div className="bg-white border border-gray-200 p-6 lg:p-8 rounded-2xl shadow-lg">
              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 lg:gap-8">
                {/* Job Info */}
                <div className="flex-1">
                  <h3 className="text-xl sm:text-2xl lg:text-3xl font-bold text-black mb-6">
                    Project Manager
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 lg:gap-8">
                    <div>
                      <div className="text-gray-600 font-semibold text-sm mb-1">
                        Experience
                      </div>
                      <div className="text-black text-lg lg:text-xl font-semibold">
                        8-10 Years
                      </div>
                    </div>
                    <div>
                      <div className="text-gray-600 font-semibold text-sm mb-1">
                        Positions
                      </div>
                      <div className="text-black text-lg lg:text-xl font-semibold">
                        1
                      </div>
                    </div>
                    <div>
                      <div className="text-gray-600 font-semibold text-sm mb-1">
                        Job Type
                      </div>
                      <div className="text-black text-lg lg:text-xl font-semibold">
                        Full Time
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-4 lg:gap-6">
                  <Button
                    variant="outline"
                    size="md"
                    onClick={handleViewDetails}
                  >
                    View Details
                  </Button>
                  <Button
                    variant="primary"
                    size="md"
                    onClick={handleDirectApply}
                  >
                    Apply Now
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Modals */}
      <JobApply isOpen={isApplyOpen} onClose={() => setIsApplyOpen(false)} />
      <JobDetailsModal
        isOpen={isDetailsOpen}
        onClose={() => setIsDetailsOpen(false)}
        onApplyClick={handleApplyFromDetails}
      />
    </div>
  );
}

export default CarrerPage;

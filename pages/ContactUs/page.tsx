"use client";

import React, { useState, ChangeEvent, FormEvent } from "react";
import Image from "next/image";
import RiderImage from "@/public/rider.png";
import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaClock } from "react-icons/fa";
import Button from "@/component/ui/Button";

interface FormData {
  name: string;
  email: string;
  phone: string;
  interest: string;
  message: string;
}

const ContactUs = () => {
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    phone: "",
    interest: "",
    message: "",
  });

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const { name, email, phone, interest } = formData;

    if (!name || !email || !phone || !interest) {
      alert("Please fill in all required fields.");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      alert("Please enter a valid email address.");
      return;
    }

    const phoneRegex = /^[0-9+\-\s()]{10,}$/;
    if (!phoneRegex.test(phone)) {
      alert("Please enter a valid phone number.");
      return;
    }

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          firstName: name.split(" ")[0],
          lastName: name.split(" ").slice(1).join(" ") || "-",
          email,
          phone,
        }),
      });

      const data = await response.json();

      if (data.success) {
        alert("Thank you! Your message has been sent successfully.");
        setFormData({
          name: "",
          email: "",
          phone: "",
          interest: "",
          message: "",
        });
      } else {
        alert(data.message || "Something went wrong. Please try again.");
      }
    } catch (error) {
      console.error("Error submitting contact form:", error);
      alert("An error occurred. Please try again later.");
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Simple Hero Section */}
      <section className="pt-32 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="container mx-auto text-center">
          <div className="max-w-3xl mx-auto">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
              Get In Touch
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed">
              Connect with our EV experts for any questions about our electric
              vehicles, test drives, or charging solutions. We're here to help
              you go electric.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Details & Cards Section */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 bg-gray-50/50">
        <div className="container mx-auto">
          {/* Contact Info Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-6 max-w-4xl mx-auto mb-12">
            {/* Phone Card */}
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-all duration-300">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-black/5 rounded-xl flex items-center justify-center">
                  <FaPhone className="w-5 h-5 text-black" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-1">
                    Phone
                  </h3>
                  <p className="text-gray-600 text-sm">+91 88500 31113</p>
                  <p className="text-gray-500 text-xs">Mon-Fri: 9AM-6PM</p>
                </div>
              </div>
            </div>

            {/* Email Card */}
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-all duration-300">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-black/5 rounded-xl flex items-center justify-center">
                  <FaEnvelope className="w-5 h-5 text-black" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-1">
                    Email
                  </h3>
                  <p className="text-gray-600 text-sm">connect@diev.in​</p>
                  <p className="text-gray-500 text-xs">24/7 Support</p>
                </div>
              </div>
            </div>

            {/* Location Card */}
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-all duration-300">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-black/5 rounded-xl flex items-center justify-center">
                  <FaMapMarkerAlt className="w-5 h-5 text-black" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-1">
                    Location
                  </h3>
                  <p className="text-gray-600 text-sm">
                    DIEV unit, Near 3 ace cricket box, Behind CBD mall road,
                    Chandkheda
                  </p>
                  <p className="text-gray-500 text-xs">Ahmedabad.382424</p>
                </div>
              </div>
            </div>

            {/* Business Hours Card */}
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-all duration-300">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-black/5 rounded-xl flex items-center justify-center">
                  <FaClock className="w-5 h-5 text-black" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-1">
                    Business Hours
                  </h3>
                  <p className="text-gray-600 text-sm">Mon-Fri: 9AM-6PM</p>
                  <p className="text-gray-500 text-xs">Sat: 10AM-4PM</p>
                </div>
              </div>
            </div>
          </div>

          {/* Visit Our Showroom Card */}
          {/* <div className="max-w-2xl mx-auto">
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 text-center">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                Visit Our Showroom
              </h3>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Experience our latest EV models in person. Our showroom is open
                for walk-ins, but we recommend booking an appointment for a
                personalized tour.
              </p>
              <button className="w-full bg-black hover:bg-gray-800 text-white font-semibold py-3 px-6 rounded-xl transition-all duration-300 transform hover:scale-[1.02]">
                Book Showroom Visit
              </button>
            </div>
          </div> */}
        </div>
      </section>

      {/* Form Section with Image */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left - Rider Image */}
            <div className="order-2 lg:order-1">
              <div className="relative h-[500px] lg:h-[600px] w-full rounded-2xl overflow-hidden shadow-xl">
                <Image
                  src={RiderImage}
                  alt="Rider on Electric Scooter"
                  fill
                  className="object-cover"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>

                {/* Floating Badge */}
                {/* <div className="absolute bottom-6 left-6 bg-white/95 backdrop-blur-sm rounded-xl p-4 shadow-lg">
                  <div className="text-xs text-gray-600 uppercase tracking-wide mb-1">Experience</div>
                  <div className="text-lg font-bold text-black">Electric Freedom</div>
                </div> */}
              </div>
            </div>

            {/* Right - Contact Form */}
            <div className="order-1 lg:order-2">
              <div className="bg-gray-50/50 p-8 lg:p-10 rounded-2xl border border-gray-100">
                <div className="mb-8">
                  <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
                    Send Us a Message
                  </h2>
                  <p className="text-gray-600">
                    Fill out the form below and we'll get back to you as soon as
                    possible.
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Name */}
                  <div>
                    <label
                      htmlFor="name"
                      className="block text-sm font-semibold text-gray-700 mb-2"
                    >
                      Full Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full p-4 border-2 border-gray-200 rounded-xl text-black focus:border-black focus:ring-1 focus:ring-black transition-all duration-300 bg-white hover:border-gray-300"
                      placeholder="Enter your full name"
                      required
                    />
                  </div>

                  {/* Email */}
                  <div>
                    <label
                      htmlFor="email"
                      className="block text-sm font-semibold text-gray-700 mb-2"
                    >
                      Email Address <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full p-4 border-2 border-gray-200 rounded-xl text-black focus:border-black focus:ring-1 focus:ring-black transition-all duration-300 bg-white hover:border-gray-300"
                      placeholder="your.email@example.com"
                      required
                    />
                  </div>

                  {/* Phone */}
                  <div>
                    <label
                      htmlFor="phone"
                      className="block text-sm font-semibold text-gray-700 mb-2"
                    >
                      Phone Number <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full p-4 border-2 border-gray-200 rounded-xl text-black focus:border-black focus:ring-1 focus:ring-black transition-all duration-300 bg-white hover:border-gray-300"
                      placeholder="+91 XXXXX XXXXX"
                      required
                    />
                  </div>

                  {/* Interest */}
                  <div>
                    <label
                      htmlFor="interest"
                      className="block text-sm font-semibold text-gray-700 mb-2"
                    >
                      Interest <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <select
                        id="interest"
                        name="interest"
                        value={formData.interest}
                        onChange={handleChange}
                        className="w-full p-4 border-2 border-gray-200 rounded-xl text-black focus:border-black focus:ring-1 focus:ring-black transition-all duration-300 bg-white hover:border-gray-300 appearance-none cursor-pointer"
                        required
                      >
                        <option value="">Select your interest</option>
                        <option value="purchase">Purchase EV Vehicle</option>
                        <option value="test-drive">Book Test Drive</option>
                        <option value="charging">Charging Solutions</option>
                        <option value="service">Service & Maintenance</option>
                        <option value="financing">Financing Options</option>
                        <option value="dealership">Dealership Inquiry</option>
                        <option value="other">Other</option>
                      </select>
                      <div className="absolute inset-y-0 right-0 flex items-center pr-4 pointer-events-none">
                        <svg
                          className="w-5 h-5 text-gray-400"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M19 9l-7 7-7-7"
                          />
                        </svg>
                      </div>
                    </div>
                  </div>

                  {/* Message */}
                  <div>
                    <label
                      htmlFor="message"
                      className="block text-sm font-semibold text-gray-700 mb-2"
                    >
                      Message
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      rows={4}
                      className="w-full p-4 border-2 border-gray-200 rounded-xl text-black focus:border-black focus:ring-1 focus:ring-black transition-all duration-300 bg-white hover:border-gray-300 resize-vertical"
                      placeholder="Tell us how we can help you..."
                    />
                  </div>

                  {/* Submit */}
                  <div className="pt-4">
                    <Button variant="primary" size="lg" className="w-full" type="submit">
                      Send Message
                    </Button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gray-50/50">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Find Us
            </h2>
            <p className="text-xl text-gray-600">
              Visit our showroom and experience the future of mobility
            </p>
          </div>

          <div className="rounded-2xl overflow-hidden shadow-xl">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d235014.59450014606!2d72.41493265961633!3d23.020475485415456!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x395e848aba5bd449%3A0x4fcedd11614f6516!2sAhmedabad%2C%20Gujarat!5e0!3m2!1sen!2sin!4v1641234567890!5m2!1sen!2sin"
              width="100%"
              height="450"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              className="w-full"
            ></iframe>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ContactUs;
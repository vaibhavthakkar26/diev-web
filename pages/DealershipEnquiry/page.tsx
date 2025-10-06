"use client";
import React, { useState, useEffect, FormEvent } from "react";
import dealerShipImage from "../../public/showroomView.png";
import Button from "@/component/ui/Button";
import { State, City, IState, ICity } from "country-state-city";

function DealershipEnquiryPage() {
  const [selectedState, setSelectedState] = useState("");
  const [states, setStates] = useState<IState[]>([]);
  const [cities, setCities] = useState<ICity[]>([]);
  const [selectedStateCode, setSelectedStateCode] = useState("");
  const [selectedCity, setSelectedCity] = useState("");

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
  });

  useEffect(() => {
    const indianStates = State.getStatesOfCountry("IN");
    setStates(indianStates);
  }, []);

  useEffect(() => {
    if (selectedStateCode) {
      const stateCities = City.getCitiesOfState("IN", selectedStateCode);
      setCities(stateCities);
      setSelectedCity(""); 
    } else {
      setCities([]);
      setSelectedCity("");
    }
  }, [selectedStateCode]);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const { name, email, phone } = formData;

    if (!name || !email || !phone || !selectedState || !selectedCity) {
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
      const response = await fetch("/api/partnership", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          firstName: name.split(" ")[0],
          lastName: name.split(" ").slice(1).join(" ") || "-",
          email,
          phone,
          state: selectedState,
          city: selectedCity,
        }),
      });

      const data = await response.json();

      if (data.success) {
        alert("Thank you! Your partnership request has been submitted.");
        setFormData({ name: "", email: "", phone: "" });
        setSelectedState("");
        setSelectedCity("");
      } else {
        alert(data.message || "Something went wrong. Please try again.");
      }
    } catch (error) {
      console.error("Error submitting partnership form:", error);
      alert("An error occurred. Please try again later.");
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section with Enhanced Design */}
      <section className="relative overflow-hidden pt-32 px-4 sm:px-6 lg:px-8">
        <div className="container  mx-auto">
          <div className="text-center max-w-4xl mx-auto mb-12">
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-light text-gray-900 mb-6 tracking-tight leading-none">
              <span className="block font-bold text-black">
                Become a DIEV Partner
              </span>
            </h1>

            <div className="max-w-2xl mx-auto">
              <p className="text-xl text-gray-500 leading-relaxed font-light">
                Join the future of
                <span className="text-black font-medium">
                  {" "}
                  sustainable mobility{" "}
                </span>
                and build a
                <span className="text-black font-medium">
                  {" "}
                  profitable business{" "}
                </span>
                with India's premier electric vehicle brand.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Partner Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gray-50/30">
        <div className="container mx-auto">
          <div className="flex justify-center items-center gap-3 mb-12">
            <div className="w-12 h-[2px] bg-black"></div>
            <span className="text-sm font-medium tracking-[0.2em] text-gray-500 uppercase">
              Why Choose DIEV
            </span>
            <div className="w-12 h-[2px] bg-black"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "Growing Market",
                description:
                  "Tap into the rapidly expanding EV 2-wheeler market in India with untapped potential.",
              },
              {
                title: "Premium Products",
                description:
                  "Offer cutting-edge electric vehicles with advanced technology and superior design.",
              },
              {
                title: "Complete Support",
                description:
                  "Comprehensive training, marketing support, and ongoing business development assistance.",
              },
            ].map((benefit, index) => (
              <div
                key={index}
                className="relative bg-white rounded-3xl shadow-sm border border-gray-100 p-8 group cursor-pointer transition-all duration-500 ease-out hover:shadow-2xl hover:shadow-black/10 hover:-translate-y-2"
              >
                <div className="space-y-4">
                  <h3 className="text-2xl font-bold text-gray-900 group-hover:text-black transition-colors duration-300">
                    {benefit.title}
                  </h3>
                  <p className="text-gray-500 group-hover:text-gray-600 transition-colors duration-300 leading-relaxed">
                    {benefit.description}
                  </p>
                </div>

                {/* Subtle bottom accent line */}
                <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-black/20 to-transparent transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 delay-200"></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Form Section with Image Integration */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="container mx-auto">
          {/* Alternative Creative Layout */}
          <div className="relative">
            {/* Background Image Section */}
            <div className="relative mb-16">
              <div className="aspect-[21/9] sm:aspect-[16/6] overflow-hidden rounded-3xl shadow-2xl">
                <img
                  src={dealerShipImage.src}
                  alt="DIEV Showroom"
                  className="w-full h-full object-cover"
                />
                {/* <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-transparent"></div> */}

                {/* Floating Content on Image */}
                <div className="absolute inset-0 flex items-center">
                  <div className="max-w-2xl mx-auto px-8 text-white">
                    {/* <div className="flex items-center gap-3 mb-6">
                      <div className="w-12 h-[2px] bg-white"></div>
                      <span className="text-sm font-medium tracking-[0.2em] uppercase">
                        Premium Showroom Experience
                      </span>
                      <div className="w-12 h-[2px] bg-white"></div>
                    </div>

                    <h2 className="text-4xl sm:text-5xl font-light mb-4 tracking-tight leading-none">
                      Modern
                      <span className="block font-bold italic">
                        Retail Space
                      </span>
                    </h2> */}
                    {/* 
                    <p className="text-lg text-white/90 leading-relaxed font-light max-w-lg">
                      Create an exceptional customer experience with our
                      state-of-the-art showroom design and premium brand
                      presentation.
                    </p> */}
                  </div>
                </div>
              </div>
            </div>

            {/* Form Section */}
            <div className="max-w-4xl mx-auto">
              <div className="text-center mb-12">
                <div className="flex justify-center items-center gap-3 mb-6">
                  <div className="w-12 h-[2px] bg-black"></div>
                  <span className="text-sm font-medium tracking-[0.2em] text-gray-500 uppercase">
                    Get Started Today
                  </span>
                  <div className="w-12 h-[2px] bg-black"></div>
                </div>

                <h2 className="text-4xl sm:text-5xl font-light text-gray-900 mb-4 tracking-tight leading-none">
                  Partnership
                  <span className="block font-bold text-black">
                    Application
                  </span>
                </h2>
              </div>

              <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-8 sm:p-10">
                <form className="space-y-6" onSubmit={handleSubmit}>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label
                        htmlFor="name"
                        className="block text-gray-700 font-semibold mb-2 text-sm"
                      >
                        Full Name *
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        required
                        value={formData.name}
                        onChange={(e) =>
                          setFormData({ ...formData, name: e.target.value })
                        }
                        className="w-full px-4 py-3 border-2 border-gray-200 text-black rounded-xl focus:outline-none focus:border-black focus:ring-1 focus:ring-black transition-all duration-300 bg-white hover:border-gray-300"
                        placeholder="Enter your full name"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="phone"
                        className="block text-gray-700 font-semibold mb-2 text-sm"
                      >
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        required
                        value={formData.phone}
                        onChange={(e) =>
                          setFormData({ ...formData, phone: e.target.value })
                        }
                        className="w-full px-4 py-3 border-2 border-gray-200 text-black rounded-xl focus:outline-none focus:border-black focus:ring-1 focus:ring-black transition-all duration-300 bg-white hover:border-gray-300"
                        placeholder="+91 XXXXX XXXXX"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="email"
                      className="block text-gray-700 font-semibold mb-2 text-sm"
                    >
                      Email Address *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                      className="w-full px-4 py-3 border-2 border-gray-200 text-black rounded-xl focus:outline-none focus:border-black focus:ring-1 focus:ring-black transition-all duration-300 bg-white hover:border-gray-300"
                      placeholder="your.email@example.com"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label
                        htmlFor="state"
                        className="block text-gray-700 font-semibold mb-2 text-sm"
                      >
                        State *
                      </label>
                      <div className="relative">
                        <select
                          id="state"
                          name="state"
                          value={selectedStateCode}
                          onChange={(e) => setSelectedStateCode(e.target.value)}
                          required
                          className="w-full px-4 py-3 border-2 border-gray-200 text-black rounded-xl focus:outline-none focus:border-black focus:ring-1 focus:ring-black transition-all duration-300 bg-white hover:border-gray-300 appearance-none cursor-pointer"
                        >
                          <option value="">Select State</option>
                          {states.map((state) => (
                            <option key={state.isoCode} value={state.isoCode}>
                              {state.name}
                            </option>
                          ))}
                        </select>
                        <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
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
                    <div>
                      <label
                        htmlFor="city"
                        className="block text-gray-700 font-semibold mb-2 text-sm"
                      >
                        City *
                      </label>
                      <div className="relative">
                        <select
                          id="city"
                          name="city"
                          value={selectedCity}
                          onChange={(e) => setSelectedCity(e.target.value)}
                          required
                          disabled={!selectedStateCode || cities.length === 0}
                          className={`w-full px-4 py-3 border-2 rounded-xl appearance-none  ${
                            !selectedStateCode || cities.length === 0
                              ? "bg-gray-100 text-black cursor-not-allowed"
                              : "text-black"
                          }`}
                        >
                          <option value="">Select City</option>
                          {cities.map((city) => (
                            <option key={city.name} value={city.name} >
                              {city.name}
                            </option>
                          ))}
                        </select>
                        <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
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
                  </div>

                  <div className="pt-4">
                    <Button
                      type="submit"
                      variant="primary"
                      size="lg"
                      className="w-full"
                      // className="w-full bg-black text-white py-4 px-8 rounded-xl font-semibold transition-all duration-300 hover:bg-gray-800 hover:shadow-lg transform hover:scale-[1.01] active:scale-[0.99]"
                    >
                      Submit Application
                    </Button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default DealershipEnquiryPage;

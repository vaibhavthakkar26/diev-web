"use client";
import React from "react";
import Image from "next/image";
import { MapPin, Mail, Phone } from "lucide-react";
import logo from "@/public/bg-remove.png";
import RequestCallBack from "../Modals/RequestCallBack";
import StickyCallbackButton from "./StickyCallbackButton";

const Footer = () => {
  const [isOpen, setIsOpen] = React.useState(false);
  const handleClose = () => setIsOpen(false);

  const requestCallBackHandler = () => {
    setIsOpen(true);
  };

  return (
    <footer className="bg-gray-900 text-white py-12 px-4 md:px-8">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-12">
          {/* Company Info Section */}
          <div className="lg:col-span-1">
            <div className="flex items-center mb-6">
              <Image
                src={logo}
                alt="Diev Logo"
                width={120}
                height={120}
                className="mr-3"
              />
            </div>
            <p className="text-gray-300 text-sm leading-relaxed">
              Diev is leading the charge towards a more sustainable future,
              offering a thrilling blend of cutting-edge technology, zero
              emissions, and unparalleled efficiency. Our journey towards a
              cleaner, greener world with innovative solutions leading the way.
            </p>
          </div>

          {/* Company Links */}
          <div>
            <h3 className="text-lg font-semibold mb-6">Company</h3>
            <ul className="space-y-4">
              <li>
                <a
                  href="/about"
                  className="text-gray-300 hover:text-[#4d97bc] transition-colors duration-200 text-sm"
                >
                  About Us
                </a>
              </li>
              <li>
                <a
                  href="/blog"
                  className="text-gray-300 hover:text-[#4d97bc] transition-colors duration-200 text-sm"
                >
                  Blogs
                </a>
              </li>

              <li>
                <a
                  href="/career"
                  className="text-gray-300 hover:text-[#4d97bc] transition-colors duration-200 text-sm"
                >
                  Careers
                </a>
              </li>
              <li>
                <a
                  href="/contact"
                  className="text-gray-300 hover:text-[#4d97bc] transition-colors duration-200 text-sm"
                >
                  Contact
                </a>
              </li>
              <li>
                <a
                  href="/dealership-enquiry"
                  className="text-gray-300 hover:text-whitetransition-colors duration-200 text-sm"
                >
                  Dealership
                </a>
              </li>
            </ul>
          </div>

          {/* Products Links */}
          <div>
            <h3 className="text-lg font-semibold mb-6">Our Products</h3>
            <ul className="space-y-4">
              <li>
                <a
                  href="/vehicles/appro"
                  className="text-gray-300 hover:text-[#4d97bc] transition-colors duration-200 text-sm"
                >
                  Appro
                </a>
              </li>
              <li>
                <a
                  href="/vehicles/appro"
                  className="text-gray-300 hover:text-[#4d97bc] transition-colors duration-200 text-sm"
                >
                  Cado
                </a>
              </li>
              <li>
                <a
                  href="/vehicles/appro"
                  className="text-gray-300 hover:text-[#4d97bc] transition-colors duration-200 text-sm"
                >
                  Grace
                </a>
              </li>
              <li>
                <a
                  href="/vehicles"
                  className="text-gray-300 hover:text-[#4d97bc] transition-colors duration-200 text-sm"
                >
                  All Products
                </a>
              </li>
              <li>
                <a
                  href="/accessoryStore"
                  className="text-gray-300 hover:text-[#4d97bc] transition-colors duration-200 text-sm"
                >
                  All Accesories
                </a>
              </li>
            </ul>
          </div>

          {/* Policies Links */}
          <div>
            <h3 className="text-lg font-semibold mb-6">Our Policies</h3>
            <ul className="space-y-4">
              <li>
                <a
                  href="/terms"
                  className="text-gray-300 hover:text-[#4d97bc] transition-colors duration-200 text-sm"
                >
                  Terms
                </a>
              </li>
              <li>
                <a
                  href="/warranty"
                  className="text-gray-300 hover:text-[#4d97bc] transition-colors duration-200 text-sm"
                >
                  Warranty
                </a>
              </li>
              <li>
                <a
                  href="/privacy-policy"
                  className="text-gray-300 hover:text-[#4d97bc] transition-colors duration-200 text-sm"
                >
                  Privacy Policy
                </a>
              </li>
              <li>
                <a
                  href="shipping-policy"
                  className="text-gray-300 hover:text-[#4d97bc] transition-colors duration-200 text-sm"
                >
                  Shipping Policy
                </a>
              </li>
              <li>
                <a
                  href="/cancellation-refund"
                  className="text-gray-300 hover:text-[#4d97bc] transition-colors duration-200 text-sm"
                >
                  Cancellation / Refund
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Information */}
          <div>
            <div className="mb-6">
              <div className="flex items-start mb-4">
                <MapPin className="w-5 h-5 text-[#4d97bc] mr-3 mt-1 flex-shrink-0" />
                <div>
                  <h4 className="text-sm font-semibold mb-1">
                    Showroom Location
                  </h4>
                  <a
                    href="https://www.google.com/maps?q=DIEV+unit,+Near+3+ace+Cricket+Box,+b/h+CBD+Mall+Road,+Chandkheda,+Ahmedabad+-+382424"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-300 hover:text-[#4d97bc] transition-colors duration-200 text-sm"
                  >
                    DIEV unit, Near 3 ace Cricket Box, b/h CBD Mall Road,
                    <br />
                    Chandkheda, Ahmedabad - 382424
                  </a>
                </div>
              </div>
            </div>

            <div className="mb-6">
              <div className="flex items-start mb-4">
                <Mail className="w-5 h-5 text-[#4d97bc] mr-3 mt-1 flex-shrink-0" />
                <div>
                  <h4 className="text-sm font-semibold mb-1">Send a Message</h4>
                  <a
                    href="mailto:contact@diev.com"
                    className="text-gray-300 hover:text-[#4d97bc] transition-colors duration-200 text-sm"
                  >
                    connect@diev.in
                  </a>
                </div>
              </div>
            </div>

            <div>
              <div className="flex items-start">
                <Phone className="w-5 h-5 text-[#4d97bc] mr-3 mt-1 flex-shrink-0" />
                <div>
                  <h4 className="text-sm font-semibold mb-1">
                    Make a Phone Call
                  </h4>
                  <div className="text-gray-300 text-sm">
                    <a
                      href="tel:+989841581"
                      className="hover:text-[#4d97bc] transition-colors duration-200"
                    >
                      989841581
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Social Media Links */}
        <div className="mt-12 pt-8 border-t border-gray-800">
          <div className="flex flex-col sm:flex-row justify-between items-center">
            <div className="flex items-center space-x-4 mb-4 sm:mb-0">
              <span className="text-sm text-gray-400">Follow us on:</span>
              <div className="flex space-x-3">
                {/* Facebook */}
                <a
                  href="https://www.facebook.com/dievdenji"
                  className="text-gray-400 hover:text-[#4d97bc] transition-colors duration-200"
                >
                  <svg
                    className="w-5 h-5"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M22.675 0h-21.35C.6 0 0 .6 0 1.337v21.326C0 23.4.6 24 1.325 24H12.82v-9.294H9.692v-3.622h3.128V8.413c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.097 2.795.142v3.24l-1.918.001c-1.504 0-1.796.715-1.796 1.763v2.31h3.587l-.467 3.622h-3.12V24h6.116c.725 0 1.325-.6 1.325-1.337V1.337C24 .6 23.4 0 22.675 0z" />
                  </svg>
                </a>

                {/* Instagram */}
                <a
                  href="https://www.instagram.com/diev_denji/"
                  className="text-gray-400 hover:text-[#4d97bc] transition-colors duration-200"
                >
                  <svg
                    className="w-5 h-5"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M7.75 2h8.5A5.76 5.76 0 0 1 22 7.75v8.5A5.76 5.76 0 0 1 16.25 22h-8.5A5.76 5.76 0 0 1 2 16.25v-8.5A5.76 5.76 0 0 1 7.75 2zm0 1.5A4.26 4.26 0 0 0 3.5 7.75v8.5A4.26 4.26 0 0 0 7.75 20.5h8.5a4.26 4.26 0 0 0 4.25-4.25v-8.5A4.26 4.26 0 0 0 16.25 3.5h-8.5zM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10zm0 1.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7zm5.5-2.75a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5z" />
                  </svg>
                </a>
              </div>
            </div>

            <div className="text-sm text-gray-400">
              © 2025 DIEV. All rights reserved.
            </div>
          </div>
        </div>

        <StickyCallbackButton requestCallBack={requestCallBackHandler} />
      </div>
      <RequestCallBack isOpen={isOpen} onClose={handleClose} />
    </footer>
  );
};

export default Footer;

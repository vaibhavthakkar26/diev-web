"use client";
import React, { useState, useEffect } from "react";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { AlignCenter, Eye, X } from "lucide-react";
import logo from "@/public/bg-remove.png";
import Link from "next/link";
import Button from "../ui/Button";
import BookDrive from "../Modals/BookTestDrive";

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [isBookDriveOpen, setIsBookDriveOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      setIsScrolled(currentScrollY > 150);

      if (currentScrollY < 50) {
        setIsVisible(true);
      } else if (currentScrollY > lastScrollY && currentScrollY > 100) {
        setIsVisible(false);
      } else if (currentScrollY < lastScrollY) {
        setIsVisible(true);
      }

      setLastScrollY(currentScrollY);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  const navLinks = [
    { label: "About Us", href: "/about" },
    { label: "Vehicles", href: "/vehicles" },
    { label: "Blogs", href: "/blog" },
    { label: "Dealers", href: "/dealership-enquiry" },
    { label: "Accessory", href: "/accessoryStore" },
    { label: "Contact", href: "/contact" },
  ];

  const isActive = (href: string) => pathname === href;

  // Handle opening the Book Drive modal
  const handleBookDriveClick = (e: React.MouseEvent) => {
    e.preventDefault();
    setIsBookDriveOpen(true);
    setIsMobileMenuOpen(false);
  };

  // Handle closing the Book Drive modal
  const handleCloseBookDrive = () => {
    setIsBookDriveOpen(false);
  };

  return (
    <>
      <header
        className={`fixed w-full top-0 z-50 p-4 md:p-6 transition-transform duration-300 ease-in-out ${
          isVisible ? "translate-y-0" : "-translate-y-full"
        }`}
      >
        <div
          className={`transition-all duration-300 rounded-2xl md:rounded-3xl ${
            isScrolled
              ? "bg-black/95 backdrop-blur-md shadow-2xl border border-white/10"
              : "bg-black/95 backdrop-blur-sm border border-white/20"
          } text-white`}
        >
          <div className="container mx-auto px-4 md:px-6">
            <div className="flex items-center justify-between h-14 md:h-16">
              {/* Logo */}
              <Link href="/" className="flex items-center">
                <Image
                  src={logo}
                  alt="AutoEV Logo"
                  width={120}
                  height={40}
                  className="h-7 md:h-9 w-auto object-contain"
                />
              </Link>

              {/* Desktop Navigation */}
              <nav className="hidden lg:flex items-center justify-center flex-1">
                <div className="flex items-center space-x-8">
                  {navLinks.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      className={`font-semibold transition-colors relative ${
                        isActive(link.href)
                          ? "text-[#4d97bc]"
                          : "text-white hover:text-[#76a1bc]"
                      }`}
                    >
                      {link.label}
                    </Link>
                  ))}
                </div>
              </nav>

              {/* CTA Button - Desktop */}
              <div className="hidden lg:block">
                <div onClick={handleBookDriveClick}>
                  <Button variant="secondary" size="md">
                    Book Your Ride
                  </Button>
                </div>
              </div>

              {/* Mobile Menu Toggle */}
              <button
                className="lg:hidden p-2 rounded-lg hover:bg-white/10 transition-colors"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              >
                {isMobileMenuOpen ? (
                  <X className="w-5 h-5" />
                ) : (
                  <AlignCenter className="w-5 h-5" />
                )}
              </button>
            </div>

            {/* Mobile Navigation */}
            {isMobileMenuOpen && (
              <div className="lg:hidden border-t border-white/20 mt-3 pt-4">
                <nav className="space-y-3 pb-4">
                  {navLinks.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      className={`block font-semibold py-2 px-2 rounded-lg transition-colors ${
                        isActive(link.href)
                          ? "text-[#4d97bc]"
                          : "text-white hover:bg-white/10"
                      }`}
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      {link.label}
                    </Link>
                  ))}

                  {/* CTA Button - Mobile */}
                  <div className="pt-2">
                    <div onClick={handleBookDriveClick} className="w-full">
                      <Button
                        variant="secondary"
                        size="md"
                        startIcon={<Eye className="w-5 h-5" />}
                      >
                        Book Your Ride
                      </Button>
                    </div>
                  </div>
                </nav>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Book Drive Modal */}
      <BookDrive isOpen={isBookDriveOpen} onClose={handleCloseBookDrive} />
      {/* <RequestCallBack/> */}
    </>
  );
};

export default Header;
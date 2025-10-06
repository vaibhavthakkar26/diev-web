'use client'
import React, { useState } from "react";
import { ArrowRight } from "lucide-react";
import Button from "@/component/ui/Button";
import BookDrive from "@/component/Modals/BookTestDrive";

const TestDriveCTA = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isBookDriveOpen, setIsBookDriveOpen] = useState(false);

  const handleBookDriveClick = (e: React.MouseEvent) => {
    e.preventDefault();
    setIsBookDriveOpen(true);
    setIsMobileMenuOpen(false);
  };

  const handleCloseBookDrive = () => {
    setIsBookDriveOpen(false);
  };

  return (
    <>
      <div className="w-full bg-white py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
            Love What You See?
            <br />
            Take It for a Drive!
          </h2>

          <p className="text-xl text-gray-600 mb-12 max-w-2xl mx-auto">
            Experience this vehicle yourself. <br /> Schedule your test drive
            and discover why it's perfect for you.
          </p>

          <div onClick={handleBookDriveClick}>
            <Button
              variant="primary"
              endIcon={
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              }
            >
              Book Your Test Drive
            </Button>
          </div>
        </div>
      </div>
      <BookDrive isOpen={isBookDriveOpen} onClose={handleCloseBookDrive} />
    </>
  );
};

export default TestDriveCTA;

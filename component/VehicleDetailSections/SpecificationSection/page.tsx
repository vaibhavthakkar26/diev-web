"use client";
import React from "react";
import Image from "next/image";

interface SpecificationSectionProps {
  specificationImages: string[];
}

const SpecificationSection: React.FC<SpecificationSectionProps> = ({ specificationImages }) => {
  // const images = vehicle.specificationImages;
  return (
    <div className="w-full px-4 py-10 bg-white">
      {/* Desktop View */}
      <div className="hidden md:block container mx-auto">
        <div className="grid grid-cols-3 gap-12">
          {specificationImages?.map((img, index) => (
            <div
              key={index}
              className="rounded-2xl overflow-hidden shadow-lg bg-white"
            >
              <div className="relative w-full">
                <Image
                  src={img}
                  alt={`spec-img-${index}`}
                  width={400}
                  height={400}
                  className="object-contain w-full h-auto"
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Mobile View */}
      <div className="md:hidden">
        <div className="space-y-6">
          {specificationImages?.map((img, index) => (
            <div
              key={index}
              className="rounded-2xl overflow-hidden shadow-lg bg-white mx-2"
            >
              <div className="relative w-full aspect-square">
                <Image
                  src={img}
                  alt={`spec-img-${index}`}
                  fill
                  className="object-contain"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SpecificationSection;

"use client";
import React from "react";
import Image from "next/image";
import { accessoryDetails } from "@/component/lib/accessoryData";
import Link from "next/link";

const TopUpVehicle = () => {
  const topAccessories = accessoryDetails.slice(0, 3);

  return (
    <section className="bg-white py-16">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Heading */}
        <div className="mb-12 text-center">
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-light text-gray-800 leading-tight">
            <span className="block font-bold text-black">
              Power Up Your Ride
            </span>
          </h2>
          <div className="mt-4 flex justify-center space-x-4 items-center">
            <div className="w-12 h-[2px] bg-black"></div>
            <span className="text-sm font-medium tracking-[0.2em] text-gray-500 uppercase">
              Our Accessory
            </span>
            <div className="w-12 h-[2px] bg-black"></div>
          </div>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {topAccessories.map((product) => (
            <Link
              key={product.id}
              href={`/accessoryStore/${product.slug}`}
              className="group"
            >
              <div className="bg-white rounded-2xl overflow-hidden border border-gray-100 transition-all duration-300 hover:border-black hover:shadow-xl hover:scale-[1.02]">
                {/* Image Section */}
                <div className="relative aspect-square bg-gray-100">
                  <Image
                    src={product.productImages[0]}
                    alt={product.name}
                    className="w-full h-full object-contain transition-opacity duration-300 group-hover:opacity-0"
                    width={400}
                    height={400}
                  />
                  <Image
                    src={
                      product.productImages[1]
                        ? product.productImages[1]
                        : product.productImages[0]
                    }
                    alt={`${product.name} hover`}
                    className="absolute inset-0 w-full h-full object-contain opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    width={400}
                    height={400}
                  />
                </div>

                {/* Product Info */}
                <div className="p-4 text-center">
                  <h3 className="text-lg font-semibold text-gray-900">
                    {product.name}
                  </h3>
                  <p className="text-gray-800 font-bold mt-1">
                    ₹{product.price}
                  </p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TopUpVehicle;

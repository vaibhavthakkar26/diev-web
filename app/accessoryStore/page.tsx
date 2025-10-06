"use client";

import React from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import Link from "next/link";
import { AccessoryDetail, accessoryDetails, AccessoryStatus } from "@/component/lib/accessoryData";

// Reuse styles for status badge
  const getStatusStyles = (status: AccessoryStatus) => {
    switch (status) {
      case "Most Selling":
        return "border border-yellow-500 bg-yellow-100 text-yellow-700";
      case "Coming Soon":
        return "border border-green-500 bg-green-100 text-green-700";
      case "Out of Stock":
        return "border border-red-500 bg-red-100 text-red-700";
      default:
        return "";
    }
  };

const AccessoryCard = ({ accessory }: { accessory: AccessoryDetail }) => (
  <Link href={`/accessoryStore/${accessory.slug}`}>
    <motion.div
      className="w-full m-1 overflow-hidden cursor-pointer"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      whileHover={{ scale: 1.03 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      viewport={{ once: true }}
    >
      <div className="relative w-full h-96 rounded-4xl overflow-hidden">
        <Image
          src={accessory.productImages[0]}
          alt={accessory.name}
          fill
          className="object-cover"
        />
        <span
          className={`absolute top-4 left-4 px-3 py-1 rounded-full text-xs font-medium ${getStatusStyles(
            accessory.status 
          )}`}
        >
          {accessory.status}
        </span>
      </div>

      <div className="flex justify-between items-center px-4 py-3">
        <div>
          <h3 className="text-xl font-bold text-gray-800">
            {accessory.name}
          </h3>
          <p className="text-md text-black mt-1">₹{accessory.price} /-</p>
        </div>
        <motion.div
          className="w-10 h-10 bg-black rounded-full flex items-center justify-center"
          transition={{ type: "spring", stiffness: 300 }}
        >
          <ArrowRight size={18} color="white" />
        </motion.div>
      </div>
    </motion.div>
  </Link>
);

function AccessoryStore() {
  return (
    <div className="bg-white min-h-screen">
      <div className="container mx-auto px-4 py-32">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Accessorize Your Ride
          </h1>
          <p className="text-lg text-gray-600">
            Customize your scooter with our exclusive range of accessories.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {accessoryDetails.map((accessory) => (
            <div key={accessory.id} className="w-full">
              <AccessoryCard accessory={accessory} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default AccessoryStore;

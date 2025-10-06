"use client";

import React from "react";
import Link from "next/link";
import Button from "@/component/ui/Button";

const CallToAction = () => {
  return (
    <section className="bg-white text-black py-16 px-6 md:px-20">
      <div className="max-w-5xl mx-auto text-center shadow-2xl border border-gray-500 rounded-2xl p-12">
        <h2 className="text-3xl md:text-4xl font-semibold mb-4">
          Ready to Experience the Future?
        </h2>
        <p className="text-lg md:text-xl text-gray-600 mb-8">
          Step into the future with intelligent and sustainable transport.
        </p>

        <div className="flex flex-col md:flex-row justify-center gap-4">
          {/* <Link href="/career">
            <Button variant="custom" size="md">
              Career
            </Button>
          </Link>

          <Link href="/ride">
            <Button variant="outline" size="md">
              Book Your Ride
            </Button>
          </Link> */}

          <Link href="/contact">
            <Button variant="primary" size="md">
              Contact Us
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default CallToAction;

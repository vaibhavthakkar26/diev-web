import React from 'react';
import Image from 'next/image';

const VariantSection = () => {
  const modelName = "Pro";
  
  const variants = [
    {
      id: 1,
      name: "S1 Pro+ 3rd Gen",
      image: "/variant_model.png",
      specs: {
        battery: "5.2/4kWh",
        range: "320km",
        topSpeed: "130kmph",
        power: "13kW",
        acceleration: "2.1sec"
      },
      price: "1,52,999",
      popular: true
    },
    {
      id: 2,
      name: "S1 Pro 3rd Gen",
      image: "/images/silver-scooter.jpg",
      specs: {
        battery: "4/3kWh",
        range: "242km",
        topSpeed: "125kmph",
        power: "11kW",
        acceleration: "2.7sec"
      },
      price: "1,22,999",
      popular: false
    },
    {
      id: 3,
      name: "S1 Air 3rd Gen",
      image: "/images/blue-scooter.jpg",
      specs: {
        battery: "3kWh",
        range: "151km",
        topSpeed: "90kmph",
        power: "7kW",
        acceleration: "3.3sec"
      },
      price: "99,999",
      popular: false
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-16">
          <h1 className="text-5xl md:text-6xl font-light text-gray-900 mb-3">
            Choose your <span className="font-semibold">{modelName}</span>
          </h1>
          <div className="w-24 h-1 bg-black"></div>
        </div>

        {/* Variant Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {variants.map((variant) => (
            <div
              key={variant.id}
              className="bg-white border border-gray-200 hover:border-black transition-all duration-300 group"
            >
              {/* Image Section */}
              <div className="relative bg-gray-100 aspect-[4/3] overflow-hidden">
                <Image
                  src={variant.image}
                  alt={variant.name}
                  fill
                  className="object-contain group-hover:scale-105 transition-transform duration-300"
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
                {variant.popular && (
                  <div className="absolute top-4 left-4 bg-black text-white px-4 py-1 text-xs font-medium tracking-wider z-10">
                    POPULAR
                  </div>
                )}
              </div>

              {/* Content Section */}
              <div className="p-8">
                {/* Variant Name */}
                <h3 className="text-2xl font-light text-gray-900 mb-8 tracking-tight">
                  {variant.name}
                </h3>

                {/* Specifications */}
                <div className="space-y-4 mb-8">
                  <div className="flex justify-between items-center py-3 border-b border-gray-100">
                    <span className="text-sm text-gray-600 uppercase tracking-wide">Battery</span>
                    <span className="text-base font-medium text-gray-900">{variant.specs.battery}</span>
                  </div>
                  <div className="flex justify-between items-center py-3 border-b border-gray-100">
                    <span className="text-sm text-gray-600 uppercase tracking-wide">Range</span>
                    <span className="text-base font-medium text-gray-900">{variant.specs.range}</span>
                  </div>
                  <div className="flex justify-between items-center py-3 border-b border-gray-100">
                    <span className="text-sm text-gray-600 uppercase tracking-wide">Top Speed</span>
                    <span className="text-base font-medium text-gray-900">{variant.specs.topSpeed}</span>
                  </div>
                  <div className="flex justify-between items-center py-3 border-b border-gray-100">
                    <span className="text-sm text-gray-600 uppercase tracking-wide">Peak Power</span>
                    <span className="text-base font-medium text-gray-900">{variant.specs.power}</span>
                  </div>
                  <div className="flex justify-between items-center py-3">
                    <span className="text-sm text-gray-600 uppercase tracking-wide">0-40km</span>
                    <span className="text-base font-medium text-gray-900">{variant.specs.acceleration}</span>
                  </div>
                </div>

                {/* Price */}
                <div className="mb-6 pt-6 border-t border-gray-200">
                  <p className="text-sm text-gray-600 mb-1 uppercase tracking-wide">Starting from</p>
                  <p className="text-3xl font-light text-gray-900">
                    ₹{variant.price}
                    <span className="text-base text-gray-500">*</span>
                  </p>
                </div>

                {/* CTA Button */}
                <button className="w-full bg-black text-white py-4 hover:bg-gray-800 transition-colors duration-200 uppercase tracking-wider text-sm font-medium">
                  Configure & Order
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Footer Note */}
        <div className="mt-12 text-center">
          <p className="text-sm text-gray-500">
            * Prices are ex-showroom and subject to change. Visit your nearest showroom for detailed information.
          </p>
        </div>
      </div>
    </div>
  );
};

export default VariantSection;
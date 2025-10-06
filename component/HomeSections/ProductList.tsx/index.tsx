"use client";
import React, { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Eye } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import ApproImg from "@/public/appro/appro-black/front-right.png";
import CadoImg from "@/public/cado/cado-black/front-right.png";
import GraceImg from "@/public/grace/grace-grey/front-right.png";
import Image, { StaticImageData } from "next/image";
import { renderAnimatedText } from "@/component/utils/renderAnimatedtext";
import Button from "@/component/ui/Button";
import Link from "next/link";

const MotionImage = motion(Image);

type ProductType = {
  id: number;
  name: string;
  price: string;
  image: StaticImageData;
  range: string;
  power: string;
  slug: string;
  sideSpecs: {
    left: string;
    right: string;
  };
};

const ProductList = () => {
  const sectionRef = useRef(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const titleLines = ["Advanced Tech for", "Everyday Commutes."];

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { threshold: 0.2 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => {
      if (sectionRef.current) observer.unobserve(sectionRef.current);
    };
  }, []);

  const products: ProductType[] = [
    {
      id: 1,
      name: "Appro",
      price: "49,999 /-",
      image: ApproImg,
      range: "130 KM",
      power: "3500 Watt",
      slug: 'appro',
      sideSpecs: {
        left: "3000 Watt",
        right: "150 KM",
      },
    },
    {
      id: 2,
      name: "Cado",
      price: "49,999 /-",
      image: CadoImg,
      range: "120 KM",
      power: "3000 Watt",
      slug: 'cado',
      sideSpecs: {
        left: "2500 Watt",
        right: "120 KM",
      },
    },
    {
      id: 3,
      name: "Grace",
      price: "49,999 /-",
      image: GraceImg,
      range: "100 KM",
      power: "2500 Watt",
      slug: 'grace',
      sideSpecs: {
        left: "2000 Watt",
        right: "100 KM",
      },
    },
  ];

  const nextSlide = () => {
    setDirection(1);
    setCurrentIndex((prev) => (prev + 1) % products.length);
  };

  const prevSlide = () => {
    setDirection(-1);
    setCurrentIndex((prev) => (prev - 1 + products.length) % products.length);
  };

  const currentProduct = products[currentIndex];
  const prevProduct =
    products[(currentIndex - 1 + products.length) % products.length];
  const nextProduct = products[(currentIndex + 1) % products.length];

  const slideVariants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 300 : -300,
      opacity: 0,
      scale: 0.8,
    }),
    center: {
      x: 0,
      opacity: 1,
      scale: 1,
      zIndex: 1,
    },
    exit: (direction: number) => ({
      x: direction < 0 ? 300 : -300,
      opacity: 0,
      scale: 0.8,
      zIndex: 0,
    }),
  };

  const sideImageVariants = {
    hidden: { opacity: 0, scale: 0.6 },
    visible: { opacity: 0.4, scale: 0.7 },
  };

  return (
    <div className="bg-white overflow-hidden">
      <div className="text-center py-8 px-4" ref={sectionRef}>
        <h2 className="text-xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 leading-tight text-center">
          {titleLines.map((line, idx) => (
            <div key={idx} className="block">
              {renderAnimatedText(line, isVisible)}
            </div>
          ))}
        </h2>
      </div>

      <div className="relative container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Carousel Container */}
        <div className="relative flex items-center justify-center">
          {/* Left Side Image */}
          <motion.div
            className="absolute left-0 top-1/2 transform -translate-y-1/2 hidden xl:block z-0"
            variants={sideImageVariants}
            initial="hidden"
            animate="visible"
            key={`left-${currentIndex}`}
          >
            <MotionImage
              src={prevProduct.image}
              alt="Previous"
              className="w-40 2xl:w-56 h-32 2xl:h-40 object-contain grayscale opacity-40"
            />
            <div className="mt-2 text-center">
              <div className="text-gray-600 text-sm">
                {currentProduct.sideSpecs.left}
              </div>
              <div className="text-gray-400 text-xs">Motor Power</div>
            </div>
          </motion.div>

          {/* Prev Button */}
          <motion.button
            onClick={prevSlide}
            className="absolute left-2 xl:left-12 top-1/2 transform -translate-y-1/2 z-20 bg-black bg-opacity-30 hover:bg-opacity-60 rounded-full p-3 shadow-lg"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            <ChevronLeft className="w-6 h-6 text-white" />
          </motion.button>

          {/* Main Product */}
          <div className="flex flex-col items-center z-10 w-full max-w-xl">
            <div className="relative w-full h-64 sm:h-72 md:h-80 lg:h-96">
              <AnimatePresence initial={false} custom={direction} mode="wait">
                <motion.div
                  key={currentProduct.id}
                  custom={direction}
                  variants={slideVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{
                    x: { type: "spring", stiffness: 300, damping: 30 },
                    opacity: { duration: 0.3 },
                    scale: { duration: 0.3 },
                  }}
                  className="absolute inset-0"
                >
                  <Image
                    src={currentProduct.image}
                    alt={currentProduct.name}
                    className="object-contain"
                    fill
                    priority
                  />
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Right Side Image */}
          <motion.div
            className="absolute right-0 top-1/2 transform -translate-y-1/2 hidden xl:block z-0"
            variants={sideImageVariants}
            initial="hidden"
            animate="visible"
            key={`right-${currentIndex}`}
          >
            <MotionImage
              src={nextProduct.image}
              alt="Next"
              className="w-40 2xl:w-56 h-32 2xl:h-40 object-contain grayscale opacity-40"
            />
            <div className="mt-2 text-center">
              <div className="text-gray-600 text-sm">
                {currentProduct.sideSpecs.right}
              </div>
              <div className="text-gray-400 text-xs">Range</div>
            </div>
          </motion.div>

          {/* Next Button */}
          <motion.button
            onClick={nextSlide}
            className="absolute right-2 xl:right-12 top-1/2 transform -translate-y-1/2 z-20 bg-black bg-opacity-30 hover:bg-opacity-60 rounded-full p-3 shadow-lg"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            <ChevronRight className="w-6 h-6 text-white" />
          </motion.button>
        </div>

        {/* Specifications */}
        <motion.div
          className="mt-8 flex justify-center gap-8"
          key={`specs-${currentIndex}`}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <div className="text-center">
            <div className="text-xl font-bold text-gray-900">
              {currentProduct.range}
            </div>
            <div className="text-gray-500 text-sm mt-1">Range</div>
          </div>
          <div className="text-center">
            <div className="text-xl font-bold text-gray-900">
              {currentProduct.power}
            </div>
            <div className="text-gray-500 text-sm mt-1">Motor Power</div>
          </div>
        </motion.div>

        {/* Name and Price */}
        <motion.div
          className="text-center my-6"
          key={`info-${currentIndex}`}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <h2 className="text-2xl font-bold text-gray-900 mb-1">
            {currentProduct.name}
          </h2>
          <div className="text-3xl font-bold text-[#4d97bc]">
            ₹{currentProduct.price}
          </div>
          <div className="my-4">
            <Link href={`/vehicles/${currentProduct.slug}`}>
              <Button
                variant="outline"
                size="md"
                startIcon={<Eye className="w-5 h-5" />}
              >
                See Full Specs
              </Button>
            </Link>
          </div>
        </motion.div>
        {/* Dots */}
        {/* <div className="flex justify-center gap-2 mt-4 xl:hidden">
          {products.map((_, index) => (
            <button
              key={index}
              onClick={() => {
                setDirection(index > currentIndex ? 1 : -1);
                setCurrentIndex(index);
              }}
              className={`w-3 h-3 rounded-full ${
                index === currentIndex
                  ? "bg-[#4d97bc] scale-110"
                  : "bg-gray-300 hover:bg-gray-400"
              } transition-all`}
            />
          ))}
        </div> */}
      </div>
    </div>
  );
};

export default ProductList;

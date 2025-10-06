"use client";

import { useState, useEffect, useRef } from "react";

const text = "Denji International Electric Vehicle (DIEV) is dedicated to transforming mobility with high-quality, reliable, and affordable electric vehicles. With over 3 years of experience, we blend innovation and precision to support a sustainable future. Our mission is to deliver eco-friendly transport solutions that inspire change. Join us in driving toward a greener tomorrow.";

const AboutPara = () => {
  const [visibleWords, setVisibleWords] = useState(new Set());
const wordsRef = useRef<(HTMLSpanElement | null)[]>([]);
  const words = text.split(" ");

  useEffect(() => {
    const handleScroll = () => {
      wordsRef.current.forEach((wordEl, index) => {
        if (wordEl) {
          const rect = wordEl.getBoundingClientRect();
          const isVisible = rect.top < window.innerHeight * 0.8 && rect.bottom > window.innerHeight * 0.2;
          
          setVisibleWords(prev => {
            const newSet = new Set(prev);
            if (isVisible) {
              newSet.add(index);
            } else {
              newSet.delete(index);
            }
            return newSet;
          });
        }
      });
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Check initial state

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="bg-white py-12 px-6">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-2xl md:text-4xl leading-relaxed font-medium">
          {words.map((word, index) => (
            <span
              key={index}
              ref={el => {wordsRef.current[index] = el}}
              className={`inline-block mr-2 transition-colors duration-500 ${
                visibleWords.has(index) ? 'text-black' : 'text-gray-400'
              }`}
            >
              {word}
            </span>
          ))}
        </h2>
      </div>
    </div>
  );
};

export default AboutPara;
import React from "react";
import HeroSection from "./HeroSection";
import AdvanceFeatureSection from "./AdvancedFeatureSection";
import ProductList from "./ProductList.tsx";
import TestimonialSection from "./TestimonialSection";
import FAQadnNumberSection from "./FAQadnNumberSection";
import WhyUsSection from "./WhyUsSection";
import EvMarquee from "./EvMarqueeSection";
import BlogComponent from "./BlogSection/page";

const HomeSections = () => {
  return (
    <div className="scroll-smooth overflow-x-hidden">
      <HeroSection />
      <AdvanceFeatureSection />
      <ProductList />
      {/* <EvMarquee /> */}
      <WhyUsSection />
      <TestimonialSection />
      <BlogComponent />
      <FAQadnNumberSection />
    </div>
  );
};

export default HomeSections;

"use client";
import React, { useState } from "react";
import { motion } from "framer-motion";
import { Play } from "lucide-react";

const VehicleCTASection = ({ youtubeUrl = "" }) => {
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);

  // Extract video ID from YouTube URL
  const getYouTubeVideoId = (url: string) => {
    const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
    const match = url.match(regExp);
    return match && match[2].length === 11 ? match[2] : null;
  };

  const videoId = getYouTubeVideoId(youtubeUrl);
  const thumbnailUrl = videoId ? `https://img.youtube.com/vi/${videoId}/maxresdefault.jpg` : "";
  const embedUrl = videoId ? `https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0` : "";

  const handlePlayVideo = () => {
    if (videoId) {
      setIsVideoPlaying(true);
    }
  };

  return (
    <section className="w-full bg-white py-12 md:py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: true }}
          className="text-center mb-8 md:mb-12"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 font-serif">
            Our Community Drives Us
          </h2>
        </motion.div>

        {/* Video Section */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
          viewport={{ once: true }}
          className="relative w-full max-w-5xl mx-auto"
        >
          <div className="relative w-full h-64 md:h-96 lg:h-[500px] rounded-2xl overflow-hidden shadow-2xl bg-gray-100">
            {!isVideoPlaying && videoId ? (
              <>
                {/* Video Thumbnail */}
                <div 
                  className="absolute inset-0 bg-cover bg-center bg-no-repeat cursor-pointer group"
                  style={{
                    backgroundImage: `url(${thumbnailUrl})`,
                  }}
                  onClick={handlePlayVideo}
                >
                  {/* Dark overlay */}
                  <div className="absolute inset-0 bg-black bg-opacity-30 group-hover:bg-opacity-20 transition-all duration-300"></div>
                  
                  {/* Play button */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-16 h-16 md:w-20 md:h-20 lg:w-24 lg:h-24 bg-white bg-opacity-90 rounded-full flex items-center justify-center group-hover:bg-opacity-100 group-hover:scale-110 transition-all duration-300 shadow-lg">
                      <Play className="w-6 h-6 md:w-8 md:h-8 lg:w-10 lg:h-10 text-gray-800 ml-1" fill="currentColor" />
                    </div>
                  </div>
                </div>
              </>
            ) : isVideoPlaying && embedUrl ? (
              /* YouTube Embed */
              <iframe
                src={embedUrl}
                title="YouTube video player"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="w-full h-full"
              ></iframe>
            ) : (
              /* Placeholder when no video URL */
              <div className="absolute inset-0 flex items-center justify-center bg-gray-200">
                <div className="text-center text-gray-500">
                  <div className="w-16 h-16 md:w-20 md:h-20 bg-gray-300 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Play className="w-8 h-8 md:w-10 md:h-10 text-gray-400" />
                  </div>
                  <p className="text-sm md:text-base">Video will appear here</p>
                </div>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default VehicleCTASection;
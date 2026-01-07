
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

interface CinematicStoryEntranceProps {
  title: string;
  subtitle: string;
  coverImage: string;
  onDiveIn: () => void;
}

export const CinematicStoryEntrance: React.FC<CinematicStoryEntranceProps> = ({ 
  title, 
  subtitle, 
  coverImage,
  onDiveIn 
}) => {
  const [isNavigating, setIsNavigating] = useState(false);
  const [isImageLoaded, setIsImageLoaded] = useState(false);
  
  const [currentImgSrc, setCurrentImgSrc] = useState(coverImage);

  // Update internal state if prop changes
  useEffect(() => {
    setCurrentImgSrc(coverImage);
  }, [coverImage]);

  const handleImageError = () => {
    console.log("Primary image failed, switching to fallback.");
    setCurrentImgSrc("https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?q=80&w=2574&auto=format&fit=crop");
  };

  const handleClick = () => {
    setIsNavigating(true);
    setTimeout(() => {
      onDiveIn();
    }, 1500);
  };

  // Fallback timer to ensure screen doesn't stay black if onload fails
  useEffect(() => {
    const timer = setTimeout(() => {
        if (!isImageLoaded) setIsImageLoaded(true);
    }, 1500);
    return () => clearTimeout(timer);
  }, [isImageLoaded]);

  return (
    <div className="relative w-full h-screen overflow-hidden bg-[#1a1a1a]">
      
      {/* Background with Zoom Effect */}
      <motion.div 
        className="absolute inset-0 z-0"
        animate={isNavigating ? { scale: 1.6 } : { scale: 1 }}
        transition={{ duration: 2, ease: "easeInOut" }}
      >
         {/* 
            VISUAL UPDATE: "Cinematic Noir"
            - Base: Dark Black/Green Gradient. 
            - Top: Darker to read subtitle/menu (if any).
            - Middle: Clearer to show the photo.
            - Bottom: Deep Green/Black fade to ground the title and button.
         */}
         <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-[#0d1f1a]/90 z-10" />
         <div className="absolute inset-0 bg-black/20 z-10 mix-blend-multiply" /> {/* Extra moody layer */}
         
         <img 
           src={currentImgSrc}
           onError={handleImageError}
           onLoad={() => setIsImageLoaded(true)}
           className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ${isImageLoaded ? 'opacity-100' : 'opacity-0'}`}
           alt="Story Cover"
         />
      </motion.div>

      {/* Mist Transition Layer (Fades to solid Cream for the next page) */}
      <motion.div 
         className="absolute inset-0 z-40 bg-[#f7f4e9] pointer-events-none"
         initial={{ opacity: 0 }}
         animate={isNavigating ? { opacity: 1 } : { opacity: 0 }}
         transition={{ duration: 1.5, ease: "easeIn" }}
      />

      {/* Content */}
      <motion.div 
        className="relative z-30 text-center px-4 w-full h-full flex flex-col items-center justify-end pb-32"
        animate={isNavigating ? { opacity: 0, y: -50 } : { opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
        >
            <h2 className="text-[#e6dec8] font-sans text-xs md:text-sm tracking-[0.4em] uppercase mb-6 opacity-90 font-bold drop-shadow-md">
            {subtitle}
            </h2>
            
            {/* 
            TYPOGRAPHY UPDATE:
            - Color: Warm Cream/White (#f7f4e9) to pop against dark bg.
            - Font: Serif, Medium weight.
            */}
            <h1 className="text-[#f7f4e9] font-serif font-medium text-5xl md:text-7xl lg:text-[6rem] tracking-tight mb-12 whitespace-nowrap overflow-visible drop-shadow-2xl">
            {title}
            </h1>

            <button
            onClick={handleClick}
            className="group relative inline-flex items-center gap-4 px-8 py-4 bg-white/10 backdrop-blur-md border border-white/20 text-[#f7f4e9] rounded-full font-sans text-sm font-bold tracking-widest uppercase hover:bg-white/20 hover:border-white/40 transition-all duration-500 shadow-2xl cursor-pointer"
            >
            <span>Dive Into the Story</span>
            <span className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center text-[#f7f4e9] group-hover:rotate-90 transition-transform duration-300">
                <ArrowRight size={14} strokeWidth={3} />
            </span>
            </button>
        </motion.div>
      </motion.div>
    </div>
  );
};

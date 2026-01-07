
import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

interface CinematicIntroProps {
  title: string;
  subtitle: string;
  onScrollDown?: () => void;
}

export const CinematicIntro: React.FC<CinematicIntroProps> = ({ title, subtitle, onScrollDown }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isVideoLoaded, setIsVideoLoaded] = useState(false);

  useEffect(() => {
    // Robust autoplay handling
    if (videoRef.current) {
      const video = videoRef.current;
      video.defaultMuted = true;
      video.muted = true;
      
      const handlePlay = () => {
          video.play().catch(e => console.error("Autoplay prevented by browser:", e));
      };

      // Try playing immediately
      handlePlay();

      // Also try playing on 'canplay' if not already playing
      video.addEventListener('canplay', handlePlay);
      
      return () => {
          video.removeEventListener('canplay', handlePlay);
      }
    }
  }, []);

  return (
    <div className="relative w-full h-screen overflow-hidden flex items-center justify-center bg-[#24201a]">
      
      {/* 1. Background Layer */}
      <div className="absolute inset-0 z-0">
        
        {/* A. Fallback Image (Poster) - Visible until video covers it */}
        {/* We use opacity-0 when video is loaded to smoothly reveal the video behind/on top */}
        <div className={`absolute inset-0 z-0 transition-opacity duration-1000 ${isVideoLoaded ? 'opacity-0' : 'opacity-100'}`}>
             <img 
                src="https://images.unsplash.com/photo-1509042239860-f550ce710b93?q=80&w=2574&auto=format&fit=crop" 
                alt="Atmosphere"
                className="w-full h-full object-cover"
             />
        </div>

        {/* B. Video Layer */}
        <div className={`absolute inset-0 z-10 transition-opacity duration-1000 ${isVideoLoaded ? 'opacity-100' : 'opacity-0'}`}>
            <video
              ref={videoRef}
              autoPlay
              loop
              muted
              playsInline
              // Multiple event listeners to catch any 'ready' state
              onCanPlay={() => setIsVideoLoaded(true)}
              onLoadedData={() => setIsVideoLoaded(true)}
              onPlaying={() => setIsVideoLoaded(true)}
              className="w-full h-full object-cover"
            >
              {/* Try root path */}
              <source src="/intro.mp4" type="video/mp4" />
              {/* Try relative path */}
              <source src="intro.mp4" type="video/mp4" />
            </video>
        </div>

        {/* C. Subtle Gradient Overlay */}
        <div className="absolute inset-0 z-20 bg-gradient-to-b from-black/30 via-transparent to-black/60 pointer-events-none" />
      </div>

      {/* 2. Content */}
      <div className="relative z-30 text-center px-6 w-full max-w-5xl mx-auto mt-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="flex flex-col items-center"
        >
          {/* Subtitle */}
          <h2 className="text-[#e6dec8] font-sans text-xs md:text-sm tracking-[0.4em] uppercase mb-8 opacity-90 shadow-sm">
            {subtitle}
          </h2>

          {/* Title */}
          <h1 className="text-[#f7f4e9] font-sans font-light text-6xl md:text-8xl lg:text-9xl tracking-[0.05em] uppercase mb-12 drop-shadow-2xl leading-none mix-blend-overlay opacity-90">
            {title}
          </h1>

          {/* Minimal Line */}
          <motion.div 
            initial={{ height: 0 }}
            whileInView={{ height: 60 }}
            transition={{ delay: 0.8, duration: 1 }}
            className="w-[1px] bg-[#f7f4e9] opacity-50" 
          />
        </motion.div>
      </div>

      {/* 3. Scroll Indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-12 left-1/2 -translate-x-1/2 z-30 cursor-pointer"
        onClick={onScrollDown}
      >
        <ChevronDown className="text-[#f7f4e9] w-6 h-6 animate-pulse opacity-60" />
      </motion.div>
    </div>
  );
};

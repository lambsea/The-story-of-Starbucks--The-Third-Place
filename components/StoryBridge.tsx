
import React from 'react';
import { motion } from 'framer-motion';

export const StoryBridge: React.FC = () => {
  return (
    <section className="relative w-full py-48 md:py-64 overflow-hidden bg-gradient-to-b from-[#0b1210] to-[#1a1a1a]">
      
      {/* Background Ambience */}
      <div className="absolute inset-0 opacity-20 pointer-events-none">
         <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,_#1e3932_0%,_transparent_70%)] opacity-30" />
         {/* Noise texture */}
         <div className="absolute inset-0 opacity-30" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` }} />
      </div>

      {/* Decorative vertical line extending from top - Static */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 h-32 w-px bg-gradient-to-b from-[#d4af37] to-transparent opacity-50" />
      
      <div className="max-w-5xl mx-auto px-6 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 1.5, ease: "easeOut" }}
        >
          {/* Label */}
          <div className="flex items-center justify-center gap-6 mb-12">
            <div className="h-px w-16 bg-[#d4af37]/50" />
            <span className="text-[#d4af37] font-sans text-sm font-bold tracking-[0.4em] uppercase glow-text">
              The Anthology
            </span>
            <div className="h-px w-16 bg-[#d4af37]/50" />
          </div>

          {/* Main Statement */}
          <h2 className="text-5xl md:text-7xl font-serif text-[#f7f4e9] mb-12 leading-[1.1] drop-shadow-2xl">
            Three Moments.<br />
            <span className="italic text-[#d4af37] text-4xl md:text-6xl block mt-4 opacity-90">One Shared Philosophy.</span>
          </h2>

          <p className="text-[#a3a3a3] text-xl md:text-2xl font-serif leading-relaxed max-w-3xl mx-auto mb-20 border-l-2 border-[#d4af37]/30 pl-8 text-left md:text-center md:border-l-0 md:pl-0">
            "We invite you to step into three distinct narratives. From a quiet morning in Pittsburgh to a snowy evening in Chicago, and finally, to the internal world of the creator."
          </p>

          {/* Scroll Indicator - Fixed Layout Thrashing */}
          <div className="flex flex-col items-center gap-4 opacity-60">
             <span className="text-[10px] uppercase tracking-widest text-[#f7f4e9] mb-2">Begin the Journey</span>
             {/* Using Opacity animation instead of Height to prevent shaking/reflow */}
             <motion.div 
               className="w-px h-24 bg-gradient-to-b from-[#d4af37] to-transparent"
               animate={{ opacity: [0.3, 1, 0.3] }}
               transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
             />
          </div>
        </motion.div>
      </div>
      
    </section>
  );
};

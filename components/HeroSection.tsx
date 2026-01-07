
import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDown } from 'lucide-react';
import { SITE_CONTENT } from '../constants';

export const HeroSection: React.FC = () => {
  return (
    <div className="min-h-screen relative flex items-end justify-start overflow-hidden bg-[#0d1f1a]">
      
      {/* 1. Background Image */}
      <div className="absolute inset-0 z-0">
         <img 
            src="https://lh3.googleusercontent.com/d/1hbbQt4feIAg_cMN3E5Wdcu4ZbDxUkO2h" 
            alt="The Third Place" 
            className="w-full h-full object-cover opacity-90"
         />
         {/* Cinematic Overlay - Gradient from bottom for text readability */}
         <div className="absolute inset-0 bg-gradient-to-t from-[#0d1f1a] via-[#0d1f1a]/50 to-transparent opacity-90" />
         <div className="absolute inset-0 bg-gradient-to-r from-[#0d1f1a]/80 via-transparent to-transparent opacity-80" />
         
         {/* Subtle noise texture */}
         <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` }} />
      </div>

      {/* 2. Top Navigation */}
      <motion.div 
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.8, duration: 0.8 }}
        className="absolute top-0 left-0 right-0 p-8 md:p-12 flex justify-between items-start z-20 text-[#e6dec8]"
      >
        <div className="flex flex-col">
            <span className="font-bold text-xs tracking-[0.2em] uppercase mb-1 text-[#d4af37]">Portfolio</span>
            <span className="font-serif text-lg italic">Jiayang Wang</span>
        </div>
        <div className="hidden md:block text-right opacity-60">
            <span className="block text-[10px] uppercase tracking-widest mb-1">Course</span>
            <span className="font-sans text-xs">Intro to Storytelling · AS.480.615</span>
        </div>
      </motion.div>

      {/* 3. Main Content - Cinematic Bottom Left Layout */}
      <div className="relative z-20 w-full max-w-[1400px] mx-auto px-6 md:px-12 pb-24 md:pb-32 grid grid-cols-1 lg:grid-cols-12 gap-12 items-end">
        
        <div className="col-span-1 lg:col-span-8">
          <motion.div
             initial={{ opacity: 0, y: 50 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ duration: 1, ease: "easeOut" }}
          >
             {/* Decorative Element */}
             <div className="flex items-center gap-4 mb-8">
                <div className="h-[1px] w-12 bg-[#d4af37]" />
                <span className="text-[#d4af37] font-sans text-xs font-bold tracking-[0.3em] uppercase">
                    Transmedia Storytelling
                </span>
             </div>

             {/* Main Title */}
             <h1 className="text-5xl md:text-7xl lg:text-[7rem] leading-[0.9] font-serif font-medium text-[#f7f4e9] mb-8 drop-shadow-2xl">
               Stories in the <br/>
               <span className="italic text-[#d4af37]">Third Place</span>
             </h1>

             {/* Intro Paragraph */}
             <p className="text-[#a3a3a3] text-lg md:text-xl font-serif leading-relaxed max-w-2xl mb-12 border-l border-white/20 pl-6">
               {SITE_CONTENT.hero.intro}
             </p>

             {/* CTA Button */}
             <motion.button 
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => document.getElementById('context')?.scrollIntoView({ behavior: 'smooth' })}
                className="group flex items-center gap-4 px-8 py-4 bg-[#f7f4e9] text-[#1e3932] rounded-full font-bold uppercase text-xs tracking-widest shadow-[0_0_30px_rgba(247,244,233,0.1)] hover:shadow-[0_0_40px_rgba(247,244,233,0.3)] transition-all duration-500"
             >
                <span>Enter the Space</span>
                <ArrowDown size={16} className="group-hover:translate-y-1 transition-transform" />
             </motion.button>
          </motion.div>
        </div>

        {/* Right side - Visual decoration */}
        <div className="col-span-1 lg:col-span-4 hidden lg:flex flex-col items-end justify-end opacity-60">
            <div className="flex flex-col gap-10 text-right text-[#e6dec8]">
                <div className="group cursor-default">
                    <span className="block text-3xl font-serif italic mb-1 group-hover:text-[#d4af37] transition-colors">03</span>
                    <span className="text-[10px] uppercase tracking-widest border-t border-white/20 pt-2 block w-20 ml-auto">Stories</span>
                </div>
                <div className="group cursor-default">
                    <span className="block text-3xl font-serif italic mb-1 group-hover:text-[#d4af37] transition-colors">01</span>
                    <span className="text-[10px] uppercase tracking-widest border-t border-white/20 pt-2 block w-20 ml-auto">Mission</span>
                </div>
            </div>
        </div>

      </div>
    </div>
  );
};

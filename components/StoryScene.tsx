
import React from 'react';
import { motion } from 'framer-motion';
import { ClayCard } from './ClayCard';
import { StoryScene as StorySceneType } from '../types';
import { Coffee, Music, PenTool } from 'lucide-react';

interface StorySceneProps {
  scene: StorySceneType;
  index: number;
  theme?: 'warm' | 'night' | 'personal';
}

export const StoryScene: React.FC<StorySceneProps> = ({ scene, index, theme = 'warm' }) => {
  const isEven = index % 2 === 0;

  // Theming Logic - Updated with larger text/more premium colors
  const styles = {
    warm: {
      bgNumber: 'text-[#E8E4D3]', // Very subtle beige watermark
      subtext: 'text-[#C59D5F]', // Caramel Gold
      title: 'text-[#1A3C34]', // Deep Forest Green (Sharper)
      body: 'text-[#3A4D45]', // Softer Green/Grey for reading
      dropCap: 'text-[#C59D5F]', // Caramel Gold
      cardBg: 'bg-[#F2EFE9]', // "Latte Foam" card background
      icon: <Coffee size={56} className="mb-6 text-[#C59D5F]" />
    },
    night: {
      bgNumber: 'text-[#F9D2E4]', // Rose Pink
      subtext: 'text-[#F9D2E4]', 
      title: 'text-[#F9D2E4]',
      body: 'text-[#ccfbf1]',
      dropCap: 'text-[#F9D2E4]',
      cardBg: 'bg-[#016e6a]',
      icon: <Music size={56} className="mb-6 text-[#F9D2E4]" />
    },
    personal: {
      bgNumber: 'text-[#e5e7eb]',
      subtext: 'text-[#be185d]',
      title: 'text-[#111827]',
      body: 'text-[#374151]',
      dropCap: 'text-[#be185d]',
      cardBg: 'bg-[#f3f4f6]',
      icon: <PenTool size={56} className="mb-6 text-[#be185d]" />
    }
  };

  const currentStyle = styles[theme];
  
  // Normalize text to array
  const textParagraphs = Array.isArray(scene.text) ? scene.text : [scene.text];

  return (
    // min-h-screen ensures full viewport focus. Increased padding for breathing room.
    <div className="min-h-screen flex items-center justify-center relative py-32 md:py-48 border-b border-current/5 last:border-none">
      
      {/* Huge Background Number - Watermark */}
      <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[25rem] md:text-[40rem] leading-none opacity-[0.05] font-serif font-bold pointer-events-none select-none ${currentStyle.bgNumber}`}>
        {index + 1}
      </div>

      {/* 
         LAYOUT UPDATE:
         - Changed max-w-7xl to max-w-[1800px] to use more screen real estate.
         - Increased gap from gap-16 to gap-24/40 for better separation.
      */}
      <div className={`flex flex-col md:flex-row items-center gap-24 md:gap-32 lg:gap-40 w-full max-w-[1800px] mx-auto px-8 md:px-16 lg:px-24 ${isEven ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
        
        {/* Visual Side (Clay Card) - Takes up 40-45% of width on large screens */}
        <div className="w-full md:w-[45%] lg:w-[40%] flex-shrink-0">
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 30 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true, margin: "-15%" }}
            transition={{ duration: 1, ease: "easeOut" }}
          >
            <ClayCard className="aspect-[4/3] md:aspect-[3/4] lg:aspect-[4/3] relative overflow-hidden group shadow-[0_30px_60px_-15px_rgba(0,0,0,0.3)] rounded-[2rem]">
               {/* 
                 CONDITIONAL RENDERING: 
                 If 'scene.image' exists, render the Image. 
                 Otherwise, render the original Placeholder Visual with Icon.
               */}
               {scene.image ? (
                 <div className="w-full h-full relative overflow-hidden bg-black/5">
                    <img 
                      src={scene.image} 
                      alt={scene.title} 
                      className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                    />
                    {/* Subtle inner shadow overlay for depth */}
                    <div className="absolute inset-0 shadow-[inset_0_0_40px_rgba(0,0,0,0.2)] pointer-events-none" />
                 </div>
               ) : (
                 <div className={`w-full h-full flex items-center justify-center p-12 text-center ${currentStyle.cardBg} transition-colors duration-500`}>
                   <div className="flex flex-col items-center justify-center h-full">
                     <div className="transform group-hover:scale-110 transition-transform duration-700 ease-in-out">
                       {currentStyle.icon}
                     </div>
                     <p className={`font-serif italic text-xl md:text-2xl leading-relaxed opacity-80 ${theme === 'night' ? 'text-[#ccfbf1]' : 'text-[#5c4d46]'}`}>
                       {scene.visual}
                     </p>
                   </div>
                 </div>
               )}
               
               {/* Premium Shine Overlay */}
               <div className="absolute inset-0 bg-gradient-to-tr from-white/20 via-transparent to-black/5 opacity-0 group-hover:opacity-100 transition-opacity duration-1000 pointer-events-none" />
            </ClayCard>
          </motion.div>
        </div>

        {/* Text Side - Takes remaining width */}
        <div className="w-full md:w-[55%] lg:w-[60%] relative z-10">
          <motion.div
            initial={{ opacity: 0, x: isEven ? 50 : -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-15%" }}
            transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
            className="p-4 md:p-8 lg:p-12"
          >
            <div className="flex flex-col md:items-start items-center text-center md:text-left">
                {/* Chapter Label */}
                <span className={`inline-block font-bold text-sm md:text-base uppercase tracking-[0.4em] mb-10 font-sans border-b border-current/30 pb-3 ${currentStyle.subtext}`}>
                  Chapter 0{index + 1}
                </span>
                
                {/* Title */}
                <h3 className={`text-4xl md:text-5xl lg:text-7xl font-serif mb-16 leading-[1.1] ${currentStyle.title} drop-shadow-sm max-w-4xl`}>
                  {scene.title}
                </h3>
                
                {/* Body Text 
                    Updates:
                    - Render paragraphs map
                    - leading-[2.3] for open line spacing
                    - tracking-wide for breath
                    - text-2xl base size
                */}
                <div className={`text-xl md:text-2xl lg:text-[1.7rem] leading-[2.3] font-serif ${currentStyle.body} opacity-95 max-w-2xl tracking-wide`}>
                    {textParagraphs.map((paragraph, i) => (
                      <p key={i} className="mb-8 last:mb-0">
                        {/* Only add Drop Cap to the very first paragraph of the first item if needed, 
                            but typically Drop Cap is for the start of the text block. */}
                        {i === 0 && (
                          <span className={`float-left text-7xl md:text-8xl lg:text-9xl font-bold mr-6 mt-[-18px] md:mt-[-24px] leading-none ${currentStyle.dropCap}`}>
                            {paragraph.charAt(0)}
                          </span>
                        )}
                        {i === 0 ? paragraph.slice(1) : paragraph}
                      </p>
                    ))}
                </div>
            </div>
          </motion.div>
        </div>

      </div>
    </div>
  );
};

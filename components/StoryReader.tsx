
import React from 'react';
import { motion } from 'framer-motion';
import { StoryScene } from './StoryScene';
import { ClayCard } from './ClayCard';
import { Coffee, Music, PenTool, ArrowUp } from 'lucide-react';
import { DetailedStoryContent } from '../types';

interface StoryReaderProps {
  content: DetailedStoryContent;
  onBack: () => void;
}

// --- Thematic Background Decorations ---
const StoryAtmosphere: React.FC<{ theme: string }> = ({ theme }) => {
  if (theme === 'night') {
    return (
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Mars Green Base is in parent */}
        
        {/* Streetlights with Soft Halos (Warm Amber) */}
        <div className="absolute top-[-10%] left-[20%] w-[500px] h-[500px] bg-[#fbbf24] rounded-full mix-blend-soft-light filter blur-[150px] opacity-25" />
        <div className="absolute bottom-[10%] right-[-10%] w-[600px] h-[600px] bg-[#fbbf24] rounded-full mix-blend-soft-light filter blur-[180px] opacity-20" />

        {/* Rose Pink & Teal Bokeh (City Lights) */}
        <div className="absolute top-20 left-10 w-96 h-96 bg-[#F9D2E4] rounded-full mix-blend-overlay filter blur-[120px] opacity-15" />
        <div className="absolute bottom-40 right-10 w-80 h-80 bg-[#016e6a] rounded-full mix-blend-screen filter blur-[100px] opacity-30" />
        <div className="absolute top-1/2 left-1/2 w-full h-full max-w-[800px] max-h-[800px] -translate-x-1/2 -translate-y-1/2 bg-[#F9D2E4] rounded-full mix-blend-soft-light filter blur-[150px] opacity-10" />
        
        {/* Sound/Rain Lines */}
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'linear-gradient(rgba(249, 210, 228, 0.3) 1px, transparent 1px)', backgroundSize: '100% 40px' }}></div>
      </div>
    );
  }

  if (theme === 'personal') {
    return (
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Paper Texture Noise */}
        <div className="absolute inset-0 opacity-40 mix-blend-multiply" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` }} />
        
        {/* Ink Blots / Shadow Shapes */}
        <div className="absolute top-0 right-0 w-[50vw] h-[50vw] bg-gradient-to-b from-[#e5e7eb] to-transparent rounded-full filter blur-[100px] opacity-50" />
        <div className="absolute bottom-0 left-0 w-[40vw] h-[40vw] bg-[#f3f4f6] rounded-full filter blur-[80px] opacity-60" />
      </div>
    );
  }

  // Warm / Default (Story 1) - Optimized for "Morning Light & Coffee"
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* 1. Abstract Coffee Rings (Subtle borders) */}
      <div className="absolute top-[10%] -left-[10%] w-[600px] h-[600px] border-[40px] border-[#E6DCC3] rounded-full opacity-30 filter blur-[20px] mix-blend-multiply" />
      <div className="absolute bottom-[20%] -right-[5%] w-[400px] h-[400px] border-[20px] border-[#D4C5A5] rounded-full opacity-20 filter blur-[10px] mix-blend-multiply" />
      
      {/* 2. Morning Sunlight Beams (Angular Gradients) */}
      <div className="absolute top-0 right-0 w-[80vw] h-[100vh] bg-gradient-to-bl from-[#fffef0] via-transparent to-transparent opacity-60 mix-blend-soft-light" />
      
      {/* 3. Golden Dust Motes (Simulated with distinct small orbs) */}
      <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-[#C59D5F] rounded-full opacity-40 blur-[1px]" />
      <div className="absolute top-1/2 right-1/3 w-3 h-3 bg-[#C59D5F] rounded-full opacity-30 blur-[2px]" />
      <div className="absolute bottom-1/3 left-1/2 w-1 h-1 bg-[#C59D5F] rounded-full opacity-50 blur-[0px]" />
      
      {/* 4. Warm Halo Center */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-[1000px] h-full max-h-[1000px] bg-[#FFFBF0] rounded-full filter blur-[120px] opacity-50 -z-10" />
    </div>
  );
};

export const StoryReader: React.FC<StoryReaderProps> = ({ content, onBack }) => {
  const theme = content.theme;

  // Dynamic Styles based on theme
  let pageBg, mistColor, textColor, accentColor, dividerColor, endingIcon, endingCardBg;

  switch (theme) {
    case 'night':
      pageBg = 'bg-[#01847F]'; // Mars Green
      mistColor = '#01847F';
      textColor = 'text-[#ccfbf1]'; // Soft Mint/White
      accentColor = 'text-[#F9D2E4]'; // Rose Pink
      dividerColor = 'border-[#F9D2E4]';
      endingIcon = <Music size={64} className="mx-auto text-[#F9D2E4] mb-8 opacity-80" />;
      endingCardBg = 'bg-[#015f5b]';
      break;
    case 'personal':
      pageBg = 'bg-[#f9f7f2]'; // Warm white paper
      mistColor = '#f9f7f2';
      textColor = 'text-[#1f2937]'; // Graphite
      accentColor = 'text-[#be185d]'; // Rose
      dividerColor = 'border-[#be185d]';
      endingIcon = <PenTool size={64} className="mx-auto text-[#374151] mb-8 opacity-70" />;
      endingCardBg = 'bg-[#ffffff]';
      break;
    case 'warm':
    default:
      pageBg = 'bg-[#F9F8F4]'; // Alabaster Paper (Cleaner, Premium)
      mistColor = '#F9F8F4';
      textColor = 'text-[#1A3C34]'; // Deep Forest Green (Sharper)
      accentColor = 'text-[#C59D5F]'; // Caramel Gold
      dividerColor = 'border-[#C59D5F]';
      endingIcon = <Coffee size={64} className="mx-auto text-[#C59D5F] mb-8 opacity-90" />;
      endingCardBg = 'bg-[#FFFFFF]';
      break;
  }

  return (
    <div className={`relative min-h-screen ${pageBg} transition-colors duration-1000 overflow-hidden`}>
      
      {/* Background Decorations */}
      <StoryAtmosphere theme={theme} />

      {/* "Mist Clearing" Entrance Overlay */}
      <motion.div 
        className="fixed inset-0 z-[60] pointer-events-none"
        style={{ backgroundColor: mistColor }}
        initial={{ opacity: 1 }}
        animate={{ opacity: 0 }}
        transition={{ duration: 2.5, ease: "easeOut", delay: 0.2 }}
      />

      <div className="relative z-10 max-w-[1600px] mx-auto pt-16 md:pt-24">
        
        {/* Intro Text Block */}
        <div className="max-w-4xl mx-auto mb-40 px-8 text-center">
           <motion.div 
             initial={{ opacity: 0, y: 30 }}
             whileInView={{ opacity: 1, y: 0 }}
             transition={{ duration: 1, delay: 0.5 }}
           >
             <div className="mb-16">
                <span className={`${accentColor} font-sans font-bold text-sm md:text-base tracking-[0.5em] uppercase border-b-2 border-current pb-4 inline-block`}>
                    {content.title}
                </span>
             </div>
             
             {/* Large Intro Typography - Increased line height */}
             <p className={`text-2xl md:text-4xl lg:text-5xl font-serif ${textColor} leading-loose mb-20 font-medium drop-shadow-sm`}>
                {content.intro.text}
             </p>
             
             <div className={`border-t border-b ${dividerColor} py-12 inline-block px-8 md:px-24 bg-white/5 backdrop-blur-sm rounded-xl`}>
                <p className={`${accentColor} italic font-serif text-xl md:text-3xl leading-loose`}>
                  {content.intro.microcopy}
                </p>
             </div>
           </motion.div>
         </div>

        {/* Vertical Guide Line */}
        <div className={`absolute top-[15%] bottom-0 left-1/2 w-px opacity-20 -z-10 hidden md:block ${theme === 'night' ? 'bg-[#F9D2E4]' : theme === 'warm' ? 'bg-[#C59D5F]' : 'bg-black'}`} />

        {/* Story Scenes */}
        <div className="space-y-0">
          {content.scenes.map((scene, index) => (
             <StoryScene 
                key={scene.id} 
                scene={scene} 
                index={index} 
                theme={content.theme} 
             />
          ))}
        </div>

         {/* Story Ending */}
         <div className="min-h-[70vh] flex flex-col justify-center items-center text-center max-w-4xl mx-auto mt-32 px-8 pb-40">
            <div className="mb-16 w-full">
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1 }}
                className="relative"
              >
                {/* Decorative glow behind icon */}
                <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 rounded-full filter blur-[40px] opacity-40 ${theme === 'night' ? 'bg-[#F9D2E4]' : theme === 'warm' ? 'bg-[#E6DCC3]' : 'bg-current'}`} />
                {endingIcon}
                
                <p className={`text-3xl md:text-5xl lg:text-6xl font-serif italic ${theme === 'night' ? 'text-[#F9D2E4]' : textColor} mb-16 leading-relaxed`}>
                   "{content.ending.text}"
                </p>
              </motion.div>
            </div>
            
            <ClayCard className={`p-0 overflow-hidden ${endingCardBg} w-full max-w-md mx-auto opacity-95 mb-32 shadow-2xl border border-white/20 transform rotate-1`}>
               {content.ending.image ? (
                  <div className="relative w-full aspect-[4/3] bg-black/5">
                      <img 
                        src={content.ending.image} 
                        alt="Ending Scene" 
                        className="w-full h-full object-cover"
                      />
                      {/* Inner shadow for depth */}
                      <div className="absolute inset-0 shadow-[inset_0_0_20px_rgba(0,0,0,0.1)] pointer-events-none" />
                  </div>
               ) : (
                  <div className="p-10 flex flex-col items-center gap-4">
                    <div className={`w-8 h-1 ${theme === 'night' ? 'bg-[#F9D2E4]' : theme === 'warm' ? 'bg-[#C59D5F]' : 'bg-[#d4af37]'} rounded-full opacity-50`} />
                    <p className={`text-sm ${accentColor} font-sans uppercase tracking-[0.2em] font-bold text-center leading-loose`}>
                      {content.ending.visual}
                    </p>
                  </div>
               )}
            </ClayCard>

            {/* Return To Home Button */}
            <motion.button 
              onClick={onBack}
              whileHover={{ y: -5, scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`flex flex-col items-center gap-6 ${textColor} opacity-70 hover:opacity-100 transition-all duration-500 cursor-pointer group`}
            >
               <div className={`w-20 h-20 rounded-full border-2 border-current flex items-center justify-center ${theme === 'night' ? 'bg-black/20 group-hover:bg-[#F9D2E4] group-hover:text-[#01847F] group-hover:border-[#F9D2E4]' : theme === 'warm' ? 'bg-[#fff]/60 group-hover:bg-[#1A3C34] group-hover:text-[#F9F8F4] group-hover:border-[#1A3C34]' : 'bg-white/50 group-hover:bg-[#1e3932] group-hover:text-white group-hover:border-[#1e3932]'} backdrop-blur-sm transition-colors duration-300 shadow-lg`}>
                  <ArrowUp size={32} strokeWidth={2.5} />
               </div>
               <span className="text-sm font-bold uppercase tracking-[0.3em] font-sans">Return to Home</span>
            </motion.button>
         </div>
      </div>
    </div>
  );
};

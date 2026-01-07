
import React from 'react';

interface FlipCardProps {
  image: string;
  title: string;
  description: string;
  subtitle?: string; // Small tag on the front
}

export const FlipCard: React.FC<FlipCardProps> = ({ image, title, description, subtitle }) => {
  return (
    <div className="group h-full w-full perspective-1000 cursor-pointer min-h-[400px]">
      <div className="relative w-full h-full transition-all duration-700 [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)] shadow-2xl rounded-2xl">
        
        {/* === FRONT SIDE (Image) === */}
        <div className="absolute inset-0 w-full h-full [backface-visibility:hidden] rounded-2xl overflow-hidden bg-[#0d1f1a]">
          <img 
            src={image} 
            alt={title} 
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-90 group-hover:opacity-100" 
          />
          {/* Front Overlay - slightly darker for text readability */}
          <div className="absolute inset-0 bg-black/30 group-hover:bg-black/50 transition-colors duration-500" />
          
          {/* Front Title */}
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-6">
             <div className="w-12 h-12 md:w-16 md:h-16 rounded-full border border-white/60 flex items-center justify-center mb-4 md:mb-6 backdrop-blur-sm bg-white/10 text-white shadow-[0_0_15px_rgba(255,255,255,0.2)]">
               <span className="text-xl md:text-2xl font-serif italic">i</span>
             </div>
             {subtitle && (
                <span className="text-[#d4af37] text-[10px] md:text-xs font-bold tracking-[0.2em] uppercase mb-2 font-sans">{subtitle}</span>
             )}
             <h3 className="text-[#f7f4e9] text-2xl md:text-3xl font-serif italic drop-shadow-lg">{title}</h3>
          </div>
        </div>

        {/* === BACK SIDE (Content) === */}
        <div className="absolute inset-0 w-full h-full [backface-visibility:hidden] [transform:rotateY(180deg)] rounded-2xl overflow-hidden bg-[#1e3932] text-[#f7f4e9] p-2 border border-[#d4af37]/40 shadow-[0_0_30px_rgba(0,0,0,0.5)]">
          
          {/* Inner Border Frame for Elegant Look */}
          <div className="w-full h-full border border-[#d4af37]/20 rounded-xl p-6 md:p-8 flex flex-col relative bg-gradient-to-br from-[#1e3932] to-[#142823]">
              
              {/* Decorative Corner */}
              <div className="absolute top-4 left-4 w-6 h-6 border-t-2 border-l-2 border-[#d4af37]/60 rounded-tl-sm" />
              <div className="absolute bottom-4 right-4 w-6 h-6 border-b-2 border-r-2 border-[#d4af37]/60 rounded-br-sm" />

              {/* Title Section - Fixed at top */}
              <div className="flex-shrink-0 mb-4 md:mb-6">
                  <h3 className="text-xl md:text-2xl lg:text-3xl font-serif font-bold text-[#d4af37] leading-tight border-b border-[#d4af37]/20 pb-3 md:pb-4">
                      {title}
                  </h3>
              </div>

              {/* Content Section - Adjusted scrolling and centering */}
              {/* 'my-auto' ensures vertical centering when content fits, and safe scrolling when it overflows */}
              <div className="flex-grow overflow-y-auto pr-2 scrollbar-thin flex flex-col">
                  <p className="font-serif text-base md:text-lg lg:text-xl leading-relaxed text-[#f7f4e9] text-left opacity-95 my-auto">
                    {description}
                  </p>
              </div>

              {/* Footer Section - Fixed at bottom */}
              <div className="flex-shrink-0 mt-4 md:mt-6 pt-3 md:pt-4 border-t border-[#f7f4e9]/10 flex justify-between items-center">
                 <span className="text-[10px] md:text-xs uppercase tracking-widest opacity-60 font-sans text-[#d4af37]">Starbucks Context</span>
                 <span className="text-[10px] md:text-xs uppercase tracking-widest opacity-60 font-sans">Flip Back</span>
              </div>
          </div>
        </div>

      </div>
    </div>
  );
};

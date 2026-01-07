
import React from 'react';
import { motion } from 'framer-motion';
import { SectionProps } from '../types';

interface ExtendedSectionProps extends SectionProps {
  index: string; // e.g. "01", "02"
  fullWidth?: boolean;
  hideSidebar?: boolean;
  theme?: 'light' | 'dark';
}

export const Section: React.FC<ExtendedSectionProps> = ({ 
  id, 
  index, 
  title, 
  subtitle, 
  children, 
  className = "", 
  fullWidth = false,
  hideSidebar = false,
  theme = 'light'
}) => {
  // Theme Styles
  const isDark = theme === 'dark';
  const bgColor = isDark ? 'bg-[#0b1210]' : 'bg-[#f7f4e9]'; // Almost black green vs Cream
  const indexColor = isDark ? 'text-[#d4af37]' : 'text-[#8c6b5d]';
  const titleColor = isDark ? 'text-[#f7f4e9]' : 'text-[#2d5a42]';
  const subtitleColor = isDark ? 'text-[#a3a3a3]' : 'text-[#5c4d46]';
  const borderColor = isDark ? 'border-[#d4af37]' : 'border-[#d1cbb8]';

  return (
    // Removed h-full constraints to allow natural growth
    <section id={id} className={`min-h-screen ${hideSidebar ? 'py-12 md:py-20' : 'py-16 md:py-32'} ${bgColor} transition-colors duration-1000 ${className}`}>
      <div className={`${fullWidth ? 'w-full px-2 md:px-4' : 'max-w-[1400px] mx-auto px-6 md:px-12'} grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 relative`}>
        
        {/* Left Column: Sticky Title - Conditionally Rendered */}
        {!hideSidebar && (
          <div className="col-span-1 md:col-span-3 lg:col-span-2 relative z-20">
            {/* Sticky styling: sticky top-32 means it sticks 32px from top while parent is in view */}
            <div className="md:sticky md:top-32 self-start">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <span className={`block text-sm font-bold tracking-[0.2em] mb-4 font-sans ${indexColor}`}>
                  {index}
                </span>
                <h2 className={`text-3xl md:text-4xl lg:text-5xl font-serif leading-[1.1] mb-6 break-words ${titleColor}`}>
                  {title}
                </h2>
                {subtitle && (
                  <p className={`font-sans text-xs md:text-sm leading-relaxed opacity-80 border-l-2 pl-4 ${subtitleColor} ${borderColor}`}>
                    {subtitle}
                  </p>
                )}
              </motion.div>
            </div>
          </div>
        )}

        {/* Right Column: Scrolling Content */}
        {/* If hideSidebar is true, this spans all 12 columns */}
        <div className={`col-span-1 ${hideSidebar ? 'md:col-span-12' : 'md:col-span-9 lg:col-span-10'}`}>
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-5% 0px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            {children}
          </motion.div>
        </div>

      </div>
    </section>
  );
};

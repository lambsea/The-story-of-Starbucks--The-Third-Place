import React from 'react';
import { ClayCardProps } from '../types';

export const ClayCard: React.FC<ClayCardProps> = ({ children, className = "", onClick }) => {
  return (
    <div 
      onClick={onClick}
      className={`clay-card relative overflow-hidden ${className} ${onClick ? 'cursor-pointer active:scale-[0.98]' : ''}`}
    >
      {/* Subtle shine effect - made softer for gallery feel */}
      <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-white/30 to-transparent pointer-events-none opacity-40" />
      
      {/* Content wrapper to ensure z-index above shine */}
      <div className="relative z-10 h-full">
        {children}
      </div>
    </div>
  );
};
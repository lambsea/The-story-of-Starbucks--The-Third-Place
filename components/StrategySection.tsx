
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ClayCard } from './ClayCard';
import { SITE_CONTENT } from '../constants';
import { Smartphone, MapPin, Coffee, ArrowDown, Music, Heart, Share2, Speaker, MessageSquare, Check, Sparkles, ChevronRight, Tag, FileText, User, Mic } from 'lucide-react';

// === VISUAL COMPONENT: VIDEO (Channel 1) ===
const VideoContent = ({ data }: { data: any }) => (
  <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-stretch">
    <div className="order-2 lg:order-1 h-full">
      <ClayCard className="bg-white relative overflow-hidden h-full flex flex-col border-none p-0">
        <div className="bg-[#1e3932] p-8 md:p-10 relative overflow-hidden flex-shrink-0">
           <div className="absolute -right-4 -bottom-12 text-[10rem] font-serif font-bold text-[#d4af37] opacity-10 leading-none select-none">
             01
           </div>
           <div className="relative z-10">
             <div className="flex items-center gap-3 mb-4">
                <span className="bg-[#d4af37] text-[#1e3932] text-xs font-bold px-3 py-1 rounded-full uppercase tracking-widest">Channel 01</span>
             </div>
             <h3 className="text-3xl md:text-4xl font-serif text-white leading-tight mb-2">{data.title}</h3>
             <p className="text-[#f7f4e9]/80 italic font-serif text-lg">{data.subtitle}</p>
           </div>
        </div>
        <div className="p-8 md:p-10 flex-grow">
           <p className="text-[#4a403a] text-lg leading-loose opacity-90">{data.description}</p>
        </div>
        <div className="bg-[#f2efe9] p-8 md:p-10 border-t border-[#d1cbb8]/30">
          <h4 className="flex items-center gap-2 font-bold text-[#1e3932] uppercase text-xs tracking-[0.2em] mb-6">
            <Sparkles size={14} className="text-[#d4af37]" />
            Why This Channel Works
          </h4>
          <ul className="space-y-4">
              {data.whyItWorks?.map((item: string, i: number) => (
                <li key={i} className="flex items-start gap-4 text-[#5c4d46] text-sm group">
                    <div className="w-6 h-6 rounded-full bg-white border border-[#d1cbb8] flex items-center justify-center flex-shrink-0 group-hover:border-[#d4af37] group-hover:bg-[#d4af37] transition-all duration-300">
                        <Check size={12} className="text-[#1e3932] group-hover:text-white" />
                    </div>
                    <span className="leading-relaxed pt-0.5 font-medium">{item}</span>
                </li>
              ))}
          </ul>
        </div>
      </ClayCard>
    </div>
    <div className="order-1 lg:order-2 flex justify-center items-center">
      <motion.div 
        initial={{ y: 30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="w-[320px] h-[640px] bg-[#1e3932] rounded-[3.5rem] p-4 shadow-[30px_30px_60px_rgba(0,0,0,0.15)] border-4 border-[#2d4a40] relative z-10"
      >
          <div className="w-full h-full bg-[#2d2d2d] rounded-[2.8rem] overflow-hidden relative isolate ring-1 ring-black">
            <motion.div 
                className="absolute inset-0 bg-cover bg-center"
                style={{ backgroundImage: "url('https://images.unsplash.com/photo-1616091216791-a5360b5fc78a?q=80&w=1895&auto=format&fit=crop')" }}
                animate={{ scale: [1, 1.15] }}
                transition={{ duration: 15, repeat: Infinity, repeatType: "reverse", ease: "linear" }}
            />
            <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/80" />
            <div className="absolute bottom-32 right-12 w-10 h-40 pointer-events-none flex flex-col-reverse items-center z-10">
                {[...Array(4)].map((_, i) => (
                    <motion.div
                        key={i}
                        initial={{ y: 0, opacity: 0, scale: 0.5, x: 0 }}
                        animate={{ 
                            y: -150, 
                            opacity: [0, 1, 0], 
                            scale: [0.5, 1, 0.8],
                            x: Math.sin(i) * 20 
                        }}
                        transition={{ 
                            duration: 2.5, 
                            repeat: Infinity, 
                            delay: i * 0.6, 
                            ease: "easeOut" 
                        }}
                        className="absolute bottom-0"
                    >
                        <Heart size={20} className="fill-[#d4af37] text-[#d4af37]" />
                    </motion.div>
                ))}
            </div>
            <div className="absolute right-4 bottom-28 flex flex-col gap-6 items-center z-20">
                <div className="flex flex-col items-center gap-1">
                    <div className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center cursor-pointer hover:bg-white/20 transition-all active:scale-95">
                        <Heart size={24} className="text-white fill-white/10" />
                    </div>
                    <span className="text-white text-[10px] font-bold drop-shadow-md">4.2k</span>
                </div>
                <div className="flex flex-col items-center gap-1">
                    <div className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center cursor-pointer hover:bg-white/20 transition-all active:scale-95">
                        <MessageSquare size={24} className="text-white" />
                    </div>
                    <span className="text-white text-[10px] font-bold drop-shadow-md">328</span>
                </div>
                <div className="flex flex-col items-center gap-1">
                    <div className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center cursor-pointer hover:bg-white/20 transition-all active:scale-95">
                        <Share2 size={24} className="text-white" />
                    </div>
                    <span className="text-white text-[10px] font-bold drop-shadow-md">Share</span>
                </div>
            </div>
            <div className="absolute bottom-0 inset-x-0 p-6 flex flex-col justify-end z-20">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-full border-2 border-white overflow-hidden shadow-sm">
                      <img src="https://images.unsplash.com/photo-1542181961-9590d0c79dab?q=80&w=1470&auto=format&fit=crop" className="w-full h-full object-cover" alt="Profile" />
                  </div>
                  <div className="flex flex-col">
                      <span className="text-white font-bold text-sm drop-shadow-md">@StarbucksStories</span>
                      <span className="text-white/80 text-[10px] uppercase tracking-wider">Official</span>
                  </div>
                  <button className="ml-auto bg-[#d4af37] text-[#1e3932] text-[10px] font-bold px-4 py-1.5 rounded-full border border-white/20 hover:bg-[#b5952f] transition-colors">
                      Follow
                  </button>
                </div>
                <p className="text-white/95 text-sm leading-relaxed mb-4 font-medium drop-shadow-md pr-12">
                    "Even a wrong name can be a memory." <br/>
                    <span className="text-[#d4af37] font-bold">#TheWrongName #ThirdPlace</span>
                </p>
                <div className="flex items-center gap-3 mb-4">
                   <div className="w-6 h-6 rounded-full bg-[#1e3932] flex items-center justify-center border border-white/30">
                      <Music size={12} className="text-white animate-spin" style={{ animationDuration: '3s' }} />
                   </div>
                   <div className="overflow-hidden w-40 mask-linear-fade">
                      <p className="text-white text-xs whitespace-nowrap">
                         Original Sound - The Wrong Name • Starbucks Stories
                      </p>
                   </div>
                </div>
                <div className="h-1 w-full bg-white/20 rounded-full overflow-hidden">
                    <motion.div 
                        className="h-full bg-white"
                        animate={{ width: ["0%", "100%"] }}
                        transition={{ duration: 8, ease: "linear", repeat: Infinity }}
                    />
                </div>
            </div>
          </div>
      </motion.div>
    </div>
  </div>
);

// === VISUAL COMPONENT: IN-STORE (Channel 2) ===
const InStoreContent = ({ data }: { data: any }) => {
  const [activeFeature, setActiveFeature] = useState(0);

  // Helper visuals for the left panel
  const renderVisual = () => {
    switch(activeFeature) {
      case 0: // Listen Here Tables
        return (
          <motion.div 
            key="tables"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.5 }}
            className="w-full h-full flex flex-col items-center justify-center relative p-6"
          >
             {/* Abstract Floor */}
             <div className="absolute inset-4 bg-[#e3e0d6] rounded-[2rem] opacity-30 shadow-inner" />
             
             {/* Scene Container */}
             <div className="relative z-10 flex flex-col items-center justify-center">
                
                {/* TABLE TOP */}
                <div className="w-60 h-60 rounded-full shadow-[0_20px_40px_rgba(0,0,0,0.2)] relative flex items-center justify-center mb-8 border-4 border-[#a08060] bg-[#c2a382]">
                   {/* Wood Grain Texture radial gradient */}
                   <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_center,_#c2a382_0%,_#a08060_90%)]" />
                   <div className="absolute inset-2 rounded-full border border-[#8c6b5d]/30 opacity-50" />
                   
                   {/* COFFEE CUP */}
                   <div className="absolute top-10 right-10 w-20 h-20 bg-white rounded-full shadow-lg flex items-center justify-center z-20 transform rotate-12">
                      {/* Coffee liquid */}
                      <div className="w-16 h-16 bg-[#3f2e24] rounded-full border-4 border-[#f0f0f0] shadow-inner flex items-center justify-center">
                          {/* Latte Art Heart */}
                          <div className="w-8 h-8 bg-[#d4a574] rounded-full opacity-80 blur-[1px] relative">
                             <div className="absolute top-0 left-1/2 -translate-x-1/2 w-4 h-4 bg-[#f0f0f0] rounded-full blur-[2px]" />
                          </div>
                      </div>
                      {/* Handle */}
                      <div className="absolute -right-3 w-4 h-10 bg-white rounded-r-xl border-4 border-l-0 border-gray-100 -z-10" />
                   </div>

                   {/* SPEAKER */}
                   <div className="absolute bottom-10 left-10 bg-[#1e3932] w-28 h-28 rounded-2xl shadow-[5px_5px_15px_rgba(0,0,0,0.2)] flex flex-col items-center justify-center text-white/90 border border-white/10 z-30">
                      {/* Mesh */}
                      <div className="absolute inset-2 bg-black/20 rounded-xl" />
                      {/* Controls */}
                      <div className="relative z-10 flex flex-col items-center">
                        <Music size={28} className="mb-2 text-[#d4af37]" />
                        {/* Audio Visualizer */}
                        <div className="flex gap-1 items-end h-6">
                            {[...Array(4)].map((_, i) => (
                                <motion.div 
                                    key={i}
                                    animate={{ height: [6, 16, 8] }} 
                                    transition={{ repeat: Infinity, duration: 0.6 + (i * 0.1), repeatType: "mirror" }} 
                                    className="w-1.5 bg-[#d4af37] rounded-full" 
                                />
                            ))}
                        </div>
                      </div>
                      {/* Power Light */}
                      <div className="w-1.5 h-1.5 rounded-full bg-green-400 absolute top-3 right-3 shadow-[0_0_8px_rgba(74,222,128,0.8)]" />
                   </div>

                   {/* Sound Waves Animation */}
                   <div className="absolute bottom-20 left-20 pointer-events-none z-0">
                       <motion.div 
                           className="absolute -top-10 -left-10 w-48 h-48 border border-[#1e3932]/10 rounded-full"
                           animate={{ scale: [0.8, 1.4], opacity: [0.6, 0] }}
                           transition={{ duration: 2.5, repeat: Infinity, ease: "easeOut" }}
                       />
                       <motion.div 
                           className="absolute -top-10 -left-10 w-48 h-48 border border-[#1e3932]/10 rounded-full"
                           animate={{ scale: [0.8, 1.4], opacity: [0.6, 0] }}
                           transition={{ duration: 2.5, repeat: Infinity, delay: 0.8, ease: "easeOut" }}
                       />
                   </div>
                </div>

                {/* Badge Label - Positioned safely */}
                <div className="bg-white/95 backdrop-blur-sm px-5 py-2.5 rounded-xl shadow-lg border border-[#1e3932]/10 flex items-center gap-2 transform hover:scale-105 transition-transform">
                    <div className="w-2 h-2 rounded-full bg-[#d4af37] animate-pulse" />
                    <span className="text-[#1e3932] text-xs font-bold uppercase tracking-widest">Local Artist Spotlight</span>
                </div>
             </div>
          </motion.div>
        );
      case 1: // Names That Matter Wall
        return (
          <motion.div 
            key="names"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.5 }}
            className="w-full h-full flex flex-col items-center justify-center relative p-6"
          >
             {/* Wall Background */}
             <div className="absolute inset-4 bg-[#f4f1ea] rounded-[2rem] opacity-60 shadow-inner border border-white" />

             {/* Shelves Container */}
             <div className="relative z-10 w-full max-w-[320px] flex flex-col gap-8 mb-6">
                
                {/* Shelf 1 */}
                <div className="relative">
                    <div className="absolute bottom-0 w-full h-3 bg-[#cbbca8] rounded-full shadow-md z-0" />
                    <div className="flex justify-around items-end px-4 relative z-10 pb-1">
                        <div className="w-14 h-16 bg-white rounded-md shadow-sm border border-gray-100 transform -rotate-3" />
                        <div className="w-14 h-16 bg-white rounded-md shadow-sm border border-gray-100 transform rotate-2" />
                        <div className="w-14 h-16 bg-white rounded-md shadow-sm border border-gray-100 transform scale-95" />
                    </div>
                </div>

                {/* Shelf 2 (Featured) */}
                <div className="relative">
                    <div className="absolute bottom-0 w-full h-3 bg-[#cbbca8] rounded-full shadow-md z-0" />
                    <div className="flex justify-around items-end px-4 relative z-10 pb-1">
                        <div className="w-14 h-16 bg-white rounded-md shadow-sm border border-gray-100 opacity-60" />
                        
                        {/* HERO CUP */}
                        <motion.div 
                            initial={{ scale: 0.8 }}
                            animate={{ scale: 1.15 }}
                            transition={{ type: "spring", stiffness: 200, damping: 12 }}
                            className="w-16 h-20 bg-white rounded-lg shadow-xl border-2 border-[#1e3932] relative flex items-center justify-center transform -translate-y-2 z-20"
                        >
                             <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rotate-[-8deg] flex flex-col items-center">
                                <span className="font-serif italic text-[#1e3932] text-lg font-bold">Anna</span>
                                <div className="h-0.5 w-8 bg-[#1e3932]/30 mt-1 rounded-full" />
                             </div>
                             {/* Sticker */}
                             <div className="absolute -top-2 -right-2 bg-[#d4af37] text-[#1e3932] rounded-full p-1.5 shadow-md">
                                <Heart size={10} fill="#1e3932" />
                             </div>
                        </motion.div>

                        <div className="w-14 h-16 bg-white rounded-md shadow-sm border border-gray-100 opacity-60" />
                    </div>
                </div>
             </div>
             
             {/* Badge Label */}
             <div className="bg-white/95 backdrop-blur-sm px-5 py-2.5 rounded-xl shadow-lg border border-[#1e3932]/10 flex items-center gap-2 transform hover:scale-105 transition-transform z-20">
                <Tag size={12} className="text-[#1e3932]" />
                <span className="text-[#1e3932] text-xs font-bold uppercase tracking-widest">Community Wall</span>
             </div>
          </motion.div>
        );
      case 2: // Story Fragments
        return (
          <motion.div 
            key="fragments"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.5 }}
            className="w-full h-full flex flex-col items-center justify-center relative p-6"
          >
             {/* Table Surface */}
             <div className="absolute inset-4 bg-[#3a2e26]/5 rounded-[2rem]" />
             
             <div className="relative z-10 mb-8">
                 {/* The Fragment Item (Kraft Paper Sleeve Style) */}
                 <motion.div 
                    animate={{ rotate: [1, -1, 1], y: [0, -5, 0] }}
                    transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                    className="bg-[#cba889] w-72 h-48 rounded-lg shadow-[10px_15px_30px_rgba(0,0,0,0.15)] relative flex flex-col items-center justify-center p-6 transform rotate-1"
                 >
                    {/* Texture overlay */}
                    <div className="absolute inset-0 opacity-10 rounded-lg" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` }} />
                    
                    {/* Inner content */}
                    <div className="w-full h-full border-2 border-dashed border-[#3e2b22]/20 rounded flex flex-col items-center justify-center p-4 relative bg-[#d6b598]/20">
                        <div className="absolute -top-3 bg-[#cba889] px-2 text-[10px] font-bold uppercase tracking-widest text-[#3e2b22]/70">
                            Story Fragment #42
                        </div>
                        
                        <p className="font-serif text-[#3e2b22] text-base leading-relaxed italic text-center mb-4">
                            "Some songs are written in noise — <br/>others, in silence."
                        </p>
                        
                        <div className="flex items-center gap-2 opacity-60">
                            <div className="w-1 h-1 rounded-full bg-[#3e2b22]" />
                            <div className="w-1 h-1 rounded-full bg-[#3e2b22]" />
                            <div className="w-1 h-1 rounded-full bg-[#3e2b22]" />
                        </div>
                    </div>

                    {/* Corner fold */}
                    <div className="absolute bottom-0 right-0 w-8 h-8 bg-[#b89678] rounded-tl-lg shadow-sm" style={{ clipPath: 'polygon(100% 0, 0 100%, 100% 100%)' }} />
                 </motion.div>
                 
                 {/* Floating 3D Elements */}
                 <motion.div 
                    className="absolute -top-6 -right-6 bg-white p-3 rounded-xl shadow-lg transform rotate-12 border border-gray-100"
                    animate={{ y: [0, -8, 0] }}
                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                 >
                    <FileText className="text-[#d4af37]" size={24} />
                 </motion.div>

                 <motion.div 
                    className="absolute -bottom-4 -left-6 bg-[#1e3932] p-3 rounded-full shadow-lg transform -rotate-12 border border-white/20"
                    animate={{ y: [0, -8, 0] }}
                    transition={{ duration: 5, repeat: Infinity, delay: 1, ease: "easeInOut" }}
                 >
                    <Mic className="text-white" size={20} />
                 </motion.div>
             </div>
             
             {/* Badge Label */}
             <div className="bg-white/95 backdrop-blur-sm px-5 py-2.5 rounded-xl shadow-lg border border-[#1e3932]/10 flex items-center gap-2 transform hover:scale-105 transition-transform z-20">
                <Sparkles size={12} className="text-[#1e3932]" />
                <span className="text-[#1e3932] text-xs font-bold uppercase tracking-widest">Poetry on the Go</span>
             </div>
          </motion.div>
        );
      default: return null;
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-stretch">
      
      {/* Left Panel: Dynamic Visual Stage */}
      <div className="order-2 lg:order-1 flex justify-center items-center h-full min-h-[550px]">
         <ClayCard className="w-full h-full max-w-[550px] bg-[#f0ebe0] p-0 shadow-xl relative border-none overflow-hidden flex flex-col">
            {/* Header / Top Bar */}
            <div className="h-12 bg-[#e6dec8] w-full flex items-center px-4 gap-2 flex-shrink-0 relative z-20 shadow-sm">
                <div className="w-3 h-3 rounded-full bg-[#d4af37]" />
                <div className="w-3 h-3 rounded-full bg-[#1e3932]" />
                <div className="w-3 h-3 rounded-full bg-[#8c6b5d]" />
            </div>

            {/* Stage Area */}
            <div className="flex-grow relative bg-gradient-to-b from-[#f7f4e9] to-[#ece9dd] overflow-hidden">
               <AnimatePresence mode="wait">
                  {renderVisual()}
               </AnimatePresence>
            </div>
         </ClayCard>
      </div>

      {/* Right Panel: Content & Interactive List */}
      <div className="order-1 lg:order-2 h-full">
        <ClayCard className="bg-white relative overflow-hidden h-full flex flex-col border-none p-0">
          
          {/* Header */}
          <div className="bg-[#e6dec8] p-8 md:p-10 relative overflow-hidden flex-shrink-0">
             <div className="absolute -right-6 -bottom-10 text-[10rem] font-serif font-bold text-[#1e3932] opacity-10 leading-none select-none">
               02
             </div>
             <div className="relative z-10">
               <div className="flex items-center gap-3 mb-4">
                  <span className="bg-[#1e3932] text-[#fff] text-xs font-bold px-3 py-1 rounded-full uppercase tracking-widest">Channel 02</span>
               </div>
               <h3 className="text-3xl md:text-4xl font-serif text-[#1e3932] leading-tight mb-2">{data.title}</h3>
               <p className="text-[#5c4d46] italic font-serif text-lg">{data.subtitle}</p>
             </div>
          </div>

          {/* Description */}
          <div className="p-8 md:p-10 flex-grow bg-white">
             <p className="text-[#4a403a] text-lg leading-loose opacity-90">{data.description}</p>
          </div>
          
          {/* Interactive Modules List */}
          <div className="bg-[#1e3932]/5 p-8 md:p-10 border-t border-[#d1cbb8]/30">
              <h4 className="flex items-center gap-2 font-bold text-[#1e3932] uppercase text-xs tracking-[0.2em] mb-6">
                  <Sparkles size={14} className="text-[#d4af37]" />
                  Experience Modules
              </h4>
              <div className="grid grid-cols-1 gap-3">
                  {data.modules?.map((mod: any, i: number) => {
                    const isActive = activeFeature === i;
                    return (
                      <button 
                        key={i} 
                        onClick={() => setActiveFeature(i)}
                        className={`flex gap-4 p-4 rounded-lg border text-left transition-all duration-300 shadow-sm relative overflow-hidden group ${
                            isActive 
                            ? 'bg-white border-[#1e3932] shadow-md transform scale-[1.02]' 
                            : 'bg-white/60 border-[#e6dec8] hover:bg-white hover:border-[#8c6b5d]'
                        }`}
                      >
                          {/* Active Indicator Strip */}
                          {isActive && <div className="absolute left-0 top-0 bottom-0 w-1 bg-[#1e3932]" />}

                          <div className={`mt-1 p-2 rounded-full h-min flex-shrink-0 transition-colors ${isActive ? 'bg-[#1e3932] text-white' : 'bg-[#f7f4e9] text-[#1e3932]'}`}>
                              {i === 0 && <Speaker size={16} />}
                              {i === 1 && <Tag size={16} />}
                              {i === 2 && <FileText size={16} />}
                          </div>
                          <div>
                              <h5 className={`font-bold text-base mb-0.5 font-serif transition-colors ${isActive ? 'text-[#1e3932]' : 'text-[#5c4d46]'}`}>{mod.title}</h5>
                              <p className="text-xs text-[#5c4d46] leading-relaxed opacity-90">{mod.description}</p>
                          </div>
                          
                          <ChevronRight 
                            size={16} 
                            className={`absolute right-4 top-1/2 -translate-y-1/2 transition-all duration-300 ${isActive ? 'opacity-100 text-[#d4af37] translate-x-0' : 'opacity-0 -translate-x-2'}`} 
                          />
                      </button>
                    );
                  })}
              </div>
          </div>
        </ClayCard>
      </div>
    </div>
  );
};

// === VISUAL COMPONENT: APP (Channel 3) ===
const AppContent = ({ data }: { data: any }) => (
  <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-stretch">
    <div className="order-2 lg:order-1 h-full">
      <ClayCard className="bg-white relative overflow-hidden h-full flex flex-col border-none p-0">
        <div className="bg-[#1e3932] p-8 md:p-10 relative overflow-hidden flex-shrink-0">
           <div className="absolute -right-4 -bottom-12 text-[10rem] font-serif font-bold text-[#d4af37] opacity-10 leading-none select-none">
             03
           </div>
           <div className="relative z-10">
             <div className="flex items-center gap-3 mb-4">
                <span className="bg-[#d4af37] text-[#1e3932] text-xs font-bold px-3 py-1 rounded-full uppercase tracking-widest">Channel 03</span>
             </div>
             <h3 className="text-3xl md:text-4xl font-serif text-white leading-tight mb-2">{data.title}</h3>
             <p className="text-[#f7f4e9]/80 italic font-serif text-lg">{data.subtitle}</p>
           </div>
        </div>
        <div className="p-8 md:p-10 flex-grow bg-white">
           <p className="text-[#4a403a] text-lg leading-loose opacity-90">{data.description}</p>
        </div>
        <div className="bg-[#f2efe9] p-8 md:p-10 border-t border-[#d1cbb8]/30">
            <h4 className="flex items-center gap-2 font-bold text-[#1e3932] uppercase text-xs tracking-[0.2em] mb-6">
                <Sparkles size={14} className="text-[#d4af37]" />
                Key Features
            </h4>
            <div className="space-y-3">
                {data.modules?.map((mod: any, i: number) => (
                    <div key={i} className="group cursor-pointer border border-white bg-white rounded-xl p-5 hover:shadow-md hover:-translate-y-1 transition-all duration-300">
                        <div className="flex justify-between items-center mb-1">
                            <h5 className="font-bold text-[#1e3932] text-base group-hover:text-[#d4af37] transition-colors font-serif">{mod.title}</h5>
                            <ChevronRight size={16} className="text-[#d4af37] opacity-0 group-hover:opacity-100 transition-opacity transform group-hover:translate-x-1" />
                        </div>
                        <p className="text-[#5c4d46] text-xs leading-relaxed">{mod.description}</p>
                    </div>
                ))}
            </div>
        </div>
      </ClayCard>
    </div>
    <div className="order-1 lg:order-2 flex justify-center items-center">
       <div className="relative w-[320px] h-[450px]">
          <motion.div 
            className="absolute top-0 left-0 w-full h-full bg-[#1e3932] rounded-3xl shadow-xl flex items-center justify-center border-2 border-[#fff]"
            style={{ rotate: -6, zIndex: 1 }}
          >
            <Coffee size={40} className="text-[#f7f4e9] opacity-50" />
          </motion.div>
          <motion.div 
            className="absolute top-4 left-2 w-full h-full bg-[#d4af37] rounded-3xl shadow-xl flex items-center justify-center border-2 border-[#fff]"
            style={{ rotate: 3, zIndex: 2 }}
          >
            <Share2 size={40} className="text-[#1e3932] opacity-50" />
          </motion.div>
          <motion.div 
            className="absolute top-8 left-4 w-full h-full bg-[#fff] rounded-3xl shadow-2xl flex flex-col items-center justify-between border-2 border-[#1e3932]/10 p-8"
            style={{ rotate: 0, zIndex: 3 }}
            whileHover={{ y: -10 }}
          >
            <div className="w-full flex justify-between items-center text-[#1e3932]">
                <span className="text-xs font-bold uppercase tracking-widest">Prompt</span>
                <div className="w-2 h-2 bg-[#d4af37] rounded-full" />
            </div>
            <div className="text-center my-auto">
                <Heart size={48} className="mx-auto mb-6 text-[#d4af37] fill-current" />
                <h4 className="font-serif text-2xl mb-4 text-[#1e3932]">Your Third Place</h4>
                <p className="text-sm text-[#5c4d46] italic bg-[#f7f4e9] p-4 rounded-lg">"Describe a moment in a Starbucks café that stayed with you."</p>
            </div>
            <button className="w-full py-3 bg-[#1e3932] text-[#fff] rounded-full text-xs font-bold uppercase tracking-widest hover:bg-[#d4af37] transition-colors">Write Response</button>
          </motion.div>
       </div>
    </div>
  </div>
);

export const StrategySection: React.FC = () => {
  const { strategy } = SITE_CONTENT;
  const [activeTab, setActiveTab] = useState<'video' | 'instore' | 'app'>('video');

  const tabs = [
    { id: 'video', label: 'Short-Form Video', icon: Smartphone },
    { id: 'instore', label: 'In-Store', icon: MapPin },
    { id: 'app', label: 'The App', icon: Coffee },
  ];

  return (
    <div className="min-h-screen py-32 bg-[#F9F8F4] border-t border-[#d1cbb8]/30 relative overflow-hidden" id="strategy">
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-[#1e3932] rounded-full mix-blend-multiply filter blur-[150px] opacity-[0.03] pointer-events-none" />
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-4xl mx-auto mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-4xl md:text-5xl lg:text-6xl font-serif text-[#1e3932] mb-6 leading-tight"
          >
            {strategy.title}
          </motion.h2>
          <p className="text-lg md:text-xl text-[#8c6b5d] font-serif italic mb-8">
            {strategy.subtitle}
          </p>
          <p className="text-[#4a403a] text-lg leading-loose max-w-3xl mx-auto">
            {strategy.intro}
          </p>
        </div>

        {/* Switcher */}
        <div className="flex justify-center mb-24">
           <div className="inline-flex bg-[#EBE9DE] p-2 rounded-full shadow-inner gap-2">
              {tabs.map((tab) => {
                const isActive = activeTab === tab.id;
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id as any)}
                    className={`relative px-8 py-4 rounded-full flex items-center gap-3 transition-all duration-500 ease-out ${
                      isActive ? 'text-[#fff]' : 'text-[#5c4d46] hover:text-[#1e3932]'
                    }`}
                  >
                    {isActive && (
                      <motion.div
                        layoutId="activeTab"
                        className="absolute inset-0 bg-[#1e3932] rounded-full shadow-md"
                        transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                      />
                    )}
                    <span className="relative z-10 flex items-center gap-2 font-bold text-sm tracking-widest uppercase">
                       <Icon size={16} />
                       {tab.label}
                    </span>
                  </button>
                );
              })}
           </div>
        </div>

        {/* Content Area */}
        <div className="min-h-[700px]">
           <AnimatePresence mode="wait">
              {activeTab === 'video' && (
                <motion.div 
                  key="video"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.4 }}
                >
                   <VideoContent data={strategy.channels.video} />
                </motion.div>
              )}
              {activeTab === 'instore' && (
                <motion.div 
                  key="instore"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.4 }}
                >
                   <InStoreContent data={strategy.channels.instore} />
                </motion.div>
              )}
              {activeTab === 'app' && (
                <motion.div 
                  key="app"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.4 }}
                >
                   <AppContent data={strategy.channels.app} />
                </motion.div>
              )}
           </AnimatePresence>
        </div>

        {/* Ending Summary */}
        <div className="max-w-5xl mx-auto mt-32 text-center border-t border-[#d1cbb8]/30 pt-20">
           <p className="text-2xl md:text-3xl lg:text-4xl font-serif text-[#1e3932] leading-relaxed italic mb-12">
              {strategy.ending.text}
           </p>
           <div className="flex justify-center gap-4 opacity-60">
              <div className="w-3 h-3 rounded-full bg-[#1e3932]" />
              <div className="w-3 h-3 rounded-full bg-[#d4af37]" />
              <div className="w-3 h-3 rounded-full bg-[#8c6b5d]" />
           </div>
        </div>

      </div>
    </div>
  );
};

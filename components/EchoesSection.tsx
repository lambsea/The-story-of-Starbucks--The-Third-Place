
import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Pause, Send, Sparkles, Music, Mic2, Info, X } from 'lucide-react';

// --- STYLES ---
// Common styles for the "Design Concept" text to ensure consistency
const CONCEPT_TEXT_STYLE = "font-serif font-light tracking-wide opacity-80 text-sm leading-relaxed";
const GLASS_PANEL = "bg-white/5 backdrop-blur-md border border-white/10 shadow-lg";

// --- SUB-COMPONENTS ---

// 1. Floating Bokeh Lights (Background Animation)
const BokehBackground = () => {
  const orbs = Array.from({ length: 6 }).map((_, i) => ({
    id: i,
    size: Math.random() * 150 + 100, // 100px to 250px
    x: Math.random() * 100,
    y: Math.random() * 100,
    duration: Math.random() * 10 + 15,
  }));

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      {orbs.map((orb) => (
        <motion.div
          key={orb.id}
          className="absolute rounded-full mix-blend-screen opacity-10 will-change-transform"
          style={{
            width: orb.size,
            height: orb.size,
            left: `${orb.x}%`,
            top: `${orb.y}%`,
            background: orb.id % 2 === 0 ? '#d4af37' : '#8c6b5d',
            filter: 'blur(40px)',
          }}
          animate={{
            y: [0, -50, 0],
            x: [0, 30, -30, 0],
            opacity: [0.1, 0.2, 0.1],
          }}
          transition={{
            duration: orb.duration,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
      <div className="absolute inset-0 bg-[#0b1c15]/90 backdrop-blur-[1px]" />
    </div>
  );
};

// 2. Interactive Cups (Lynn's Story)
const InteractiveCup = ({ label, name, delay }: { label: string, name: string, delay: number }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay }}
      className="relative group cursor-pointer flex flex-col items-center"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Halo Effect */}
      <div className={`absolute -top-10 left-1/2 -translate-x-1/2 w-32 h-32 bg-[#d4af37] rounded-full filter blur-2xl transition-opacity duration-700 -z-10 ${isHovered ? 'opacity-20' : 'opacity-0'}`} />

      {/* Steam Animation */}
      <AnimatePresence>
        {isHovered && (
          <div className="absolute -top-12 left-1/2 -translate-x-1/2 w-10 h-12 pointer-events-none">
             {[1, 2, 3].map((i) => (
                <motion.div
                   key={i}
                   initial={{ opacity: 0, y: 10, x: 0 }}
                   animate={{ opacity: [0, 0.4, 0], y: -30, x: Math.sin(i) * 10 }}
                   transition={{ duration: 2, repeat: Infinity, delay: i * 0.3, ease: "easeOut" }}
                   className="absolute bottom-0 left-1/2 w-2 h-2 bg-white rounded-full filter blur-[2px]"
                />
             ))}
          </div>
        )}
      </AnimatePresence>

      {/* The Cup (CSS Shape) */}
      <div className="relative transition-transform duration-500 ease-out group-hover:-translate-y-4 group-hover:rotate-2">
         {/* Lid */}
         <div className="w-28 h-6 bg-white rounded-md relative z-20 shadow-sm border-b border-gray-100" />
         
         {/* Cup Body */}
         <div className="w-24 h-32 bg-[#f7f4e9] mx-auto relative z-10 shadow-lg flex flex-col items-center overflow-hidden" 
              style={{ clipPath: 'polygon(0 0, 100% 0, 85% 100%, 15% 100%)' }}>
            
            {/* Shadow overlay for roundness */}
            <div className="absolute inset-0 bg-gradient-to-r from-black/5 via-transparent to-black/5 pointer-events-none" />
            
            {/* Sleeve */}
            <div className="absolute top-6 w-full h-12 bg-[#cbbca8] shadow-inner flex items-center justify-center">
                 <div className="w-8 h-8 rounded-full border border-[#0b1c15] flex items-center justify-center opacity-80">
                     <div className="w-6 h-6 rounded-full border border-[#0b1c15]" />
                 </div>
            </div>

            {/* Handwritten Name */}
            <div className="absolute top-20 rotate-[-5deg]">
                 <span className="font-serif italic text-[#0b1c15] text-sm font-bold opacity-90">{name}</span>
            </div>
         </div>
      </div>
      
      {/* Label under cup */}
      <div className="text-center mt-6">
        <p className="font-serif italic text-[#e6dec8] text-sm mb-1">{label}</p>
        <div className={`h-0.5 bg-[#d4af37] mx-auto transition-all duration-500 ${isHovered ? 'w-full opacity-100' : 'w-0 opacity-0'}`} />
      </div>
    </motion.div>
  );
};

// 3. Music Player UI (Ethan's Story)
const NeonPlayer = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  // Update to local file path
  // Assumes the file is located at project_root/item/4.mp3
  const AUDIO_URL = "/item/4.mp3"; 

  const togglePlay = async () => {
    if (!audioRef.current) return;
    
    try {
        if (isPlaying) {
          audioRef.current.pause();
        } else {
          const playPromise = audioRef.current.play();
          if (playPromise !== undefined) {
              await playPromise;
          }
        }
        setIsPlaying(!isPlaying);
    } catch (error) {
        console.error("Audio playback error:", error);
    }
  };

  const handleEnded = () => {
    setIsPlaying(false);
  };

  return (
    <div className={`w-full max-w-md mx-auto rounded-2xl p-6 relative overflow-hidden group transition-all duration-500 ${isPlaying ? 'bg-black/60 border border-[#d4af37]/30' : 'bg-black/40 border border-[#ffffff]/10'}`}>
        <audio 
            ref={audioRef} 
            src={AUDIO_URL} 
            onEnded={handleEnded} 
            loop={false}
            preload="auto" 
        />

        {/* Neon Glow effect */}
        <div className={`absolute -inset-1 bg-gradient-to-r from-blue-500/20 to-purple-500/20 blur-xl transition-opacity duration-1000 pointer-events-none ${isPlaying ? 'opacity-100' : 'opacity-0 group-hover:opacity-50'}`} />
        
        <div className="relative z-10 flex items-center gap-6">
            <div className="w-16 h-16 bg-[#1a1a1a] rounded-lg flex items-center justify-center shadow-inner border border-white/5 relative overflow-hidden">
                <Music size={24} className={`text-blue-400 relative z-10 transition-transform duration-700 ${isPlaying ? 'scale-110' : 'scale-100'}`} />
                {isPlaying && <div className="absolute inset-0 bg-blue-500/20 animate-pulse" />}
            </div>
            <div className="flex-grow">
                <h4 className="text-white font-sans text-sm font-bold tracking-wide mb-1">Untitled Track 04</h4>
                <p className="text-white/50 text-xs uppercase tracking-widest">Ethan's Demo</p>
            </div>
            <button 
                onClick={togglePlay}
                className="w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-all active:scale-95 border border-white/5"
            >
                 {isPlaying ? (
                    <Pause size={20} className="text-white fill-white" />
                 ) : (
                    <Play size={20} className="text-white fill-white ml-1" />
                 )}
            </button>
        </div>

        {/* Dynamic Waveform */}
        <div className="mt-6 flex items-center justify-between gap-1 h-12 opacity-80">
            {Array.from({ length: 30 }).map((_, i) => (
                <motion.div
                    key={i}
                    className="w-1.5 bg-gradient-to-t from-blue-500 to-purple-500 rounded-full"
                    animate={isPlaying ? { height: ["20%", `${Math.random() * 80 + 20}%`, "20%"] } : { height: "20%" }}
                    transition={isPlaying ? {
                        duration: 0.6,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: i * 0.05,
                    } : { duration: 0.5 }}
                />
            ))}
        </div>
    </div>
  );
};

// 4. Digital Mosaic (Interactive Wall)
const MosaicWall = () => {
    const [input, setInput] = useState('');
    const [notes, setNotes] = useState<{id: number, text: string, x: number, y: number}[]>([
        { id: 1, text: "I met my wife here.", x: 20, y: 30 },
        { id: 2, text: "A quiet place to cry.", x: 70, y: 15 },
        { id: 3, text: "Wrote my thesis at table 4.", x: 40, y: 60 },
        { id: 4, text: "The barista knows my name.", x: 80, y: 70 },
    ]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!input.trim()) return;

        const newNote = {
            id: Date.now(),
            text: input,
            x: Math.random() * 80 + 10,
            y: Math.random() * 80 + 10,
        };

        setNotes(prev => [...prev, newNote]);
        setInput('');
    };

    return (
        <div className="relative w-full h-[600px] bg-[#0d1f1a] rounded-[3rem] border border-[#d4af37]/20 overflow-hidden shadow-2xl group">
            {/* Background Texture */}
            <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(#d4af37 1px, transparent 1px)', backgroundSize: '30px 30px' }}></div>

            {/* Scattered Notes */}
            <AnimatePresence>
                {notes.map((note) => (
                    <motion.div
                        key={note.id}
                        initial={{ opacity: 0, scale: 0 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="absolute max-w-[200px]"
                        style={{ left: `${note.x}%`, top: `${note.y}%` }}
                    >
                        <div className="bg-white/10 backdrop-blur-md border border-white/20 p-4 rounded-xl text-[#f7f4e9] text-xs font-serif italic shadow-[0_0_20px_rgba(212,175,55,0.2)] hover:scale-110 transition-transform cursor-default">
                            "{note.text}"
                        </div>
                    </motion.div>
                ))}
            </AnimatePresence>

            {/* Input Interface (Center) */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="w-full max-w-lg bg-[#0b1c15]/80 backdrop-blur-xl border border-[#d4af37]/30 p-10 rounded-3xl shadow-2xl pointer-events-auto transform transition-all">
                    <div className="text-center mb-8">
                        <Sparkles className="w-8 h-8 text-[#d4af37] mx-auto mb-3" />
                        <h4 className="text-[#f7f4e9] font-serif text-3xl mb-2">Your Third Place Moment</h4>
                        <p className="text-[#8c6b5d] text-sm">Add your memory to the digital tapestry.</p>
                    </div>
                    <form onSubmit={handleSubmit} className="flex gap-2 mb-6">
                        <input
                            type="text"
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            placeholder="Type a short memory..."
                            className="flex-grow bg-white/5 border border-white/10 rounded-full px-6 py-4 text-[#f7f4e9] placeholder-white/30 focus:outline-none focus:border-[#d4af37] transition-colors font-serif italic"
                        />
                        <button 
                            type="submit"
                            className="w-14 h-14 bg-[#d4af37] rounded-full flex items-center justify-center text-[#0b1c15] hover:bg-[#fff] transition-colors shadow-[0_0_15px_rgba(212,175,55,0.4)] flex-shrink-0"
                        >
                            <Send size={20} />
                        </button>
                    </form>
                    
                    {/* Footnote Interaction Prompt */}
                    <div className="border-t border-white/10 pt-4 text-center">
                        <p className={`text-gray-400 ${CONCEPT_TEXT_STYLE} text-xs`}>
                            Your notes dissolve into a digital mosaic, merging hundreds of contributions into one evolving artwork that refreshes monthly.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};


// === MAIN SECTION COMPONENT ===
export const EchoesSection: React.FC = () => {
  const [showModal, setShowModal] = useState(false);

  return (
    <section id="echoes" className="relative bg-[#0b1c15] min-h-screen text-[#f7f4e9] overflow-hidden py-32">
        {/* Global Atmosphere */}
        <BokehBackground />

        {/* 1. HERO SECTION (CONCEPT MODAL TRIGGER) */}
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 relative z-10">
            
            {/* Top Right Project Concept Button */}
            <div className="absolute top-0 right-6 md:right-12 z-50">
                <button 
                    onClick={() => setShowModal(true)}
                    className={`${GLASS_PANEL} px-4 py-2 rounded-full flex items-center gap-2 text-xs uppercase tracking-widest text-[#d4af37] hover:bg-white/10 transition-colors`}
                >
                    <Info size={14} />
                    Project Concept
                </button>
            </div>

            {/* Concept Modal */}
            <AnimatePresence>
                {showModal && (
                    <div className="fixed inset-0 z-[100] flex items-center justify-center px-4">
                        {/* Backdrop */}
                        <motion.div 
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setShowModal(false)}
                            className="absolute inset-0 bg-black/80 backdrop-blur-md cursor-pointer"
                        />
                        
                        {/* Modal Content */}
                        <motion.div 
                            initial={{ opacity: 0, scale: 0.9, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.9, y: 20 }}
                            className={`${GLASS_PANEL} p-10 md:p-14 rounded-2xl max-w-2xl w-full relative z-10`}
                        >
                            <button 
                                onClick={() => setShowModal(false)}
                                className="absolute top-6 right-6 text-white/50 hover:text-white transition-colors"
                            >
                                <X size={24} />
                            </button>
                            
                            <h2 className="text-3xl md:text-4xl font-serif text-[#d4af37] mb-8">Echoes of the Third Place</h2>
                            <p className={`${CONCEPT_TEXT_STYLE} text-gray-200 text-lg`}>
                                "To extend the emotional resonance of the stories and deepen Starbucks’ identity as a 'third place,' this immersive installation brings the narrative world of Lynn, Ethan, and Lena into physical space. It transforms the café into an environment where stories are felt, not just told—reinforcing that a third place is built from shared humanity."
                            </p>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>

            <div className="text-center mb-40 mt-12">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1 }}
                >
                    <span className="text-[#d4af37] text-xs font-bold tracking-[0.4em] uppercase mb-6 block">Starbucks Reserve Installation</span>
                    <h2 className="text-5xl md:text-7xl font-serif mb-8 text-transparent bg-clip-text bg-gradient-to-b from-[#f7f4e9] to-[#8c6b5d]">
                        Echoes of the Third Place
                    </h2>
                    <p className="text-[#a8a29e] text-lg font-serif italic max-w-2xl mx-auto leading-loose mb-12">
                        Walk through the invisible stories that linger at every table. An immersive journey turning memory into space.
                    </p>
                    <button onClick={() => setShowModal(true)} className="px-10 py-4 border border-[#d4af37] rounded-full text-[#d4af37] text-sm uppercase tracking-widest font-bold hover:bg-[#d4af37] hover:text-[#0b1c15] transition-all duration-500 shadow-[0_0_20px_rgba(212,175,55,0.1)] hover:shadow-[0_0_40px_rgba(212,175,55,0.4)]">
                        Enter the Story
                    </button>
                </motion.div>
            </div>

            {/* STAGE 1: THE COUNTER (LYNN) */}
            <div className="mb-48">
                <div className="flex flex-col items-center mb-16">
                     <span className="w-px h-20 bg-gradient-to-b from-transparent to-[#d4af37] mb-6" />
                     <h3 className="text-3xl font-serif text-[#e6dec8]">01. The Counter</h3>
                     <p className="text-white/40 text-sm mt-2">Hover to hear the unspoken words.</p>
                </div>
                
                <div className="flex flex-col items-center">
                    <div className="flex flex-wrap justify-center gap-12 md:gap-24 mb-16">
                        <InteractiveCup label="The Wrong Name" name="Anna" delay={0.2} />
                        <InteractiveCup label="The Corrected Cup" name="Sunny" delay={0.4} />
                        <InteractiveCup label="The Empty Seat" name="..." delay={0.6} />
                    </div>

                    {/* Museum Gallery Label */}
                    <motion.div 
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className={`${GLASS_PANEL} max-w-lg p-6 rounded-xl relative`}
                    >
                         <div className="absolute left-0 top-0 bottom-0 w-1 bg-[#d4af37] rounded-l-xl" />
                         <h4 className="text-[10px] uppercase tracking-widest text-[#d4af37] mb-2 font-bold">Installation Detail</h4>
                         <p className={`${CONCEPT_TEXT_STYLE} text-gray-400 text-xs`}>
                            "A physical replica of Lynn’s handwritten cups. A motion trigger plays recorded vignettes—Lynn’s apology or Mr. Thompson’s murmur—bridging the gap between the digital story and physical touch."
                         </p>
                    </motion.div>
                </div>
            </div>

            {/* STAGE 2: THE HALLWAY (ETHAN) */}
            <div className="mb-48 relative">
                 {/* Neon Glow Background */}
                 <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[500px] bg-gradient-to-r from-blue-900/20 via-purple-900/20 to-blue-900/20 blur-[80px] -z-10" />

                 <div className="flex flex-col items-center mb-16">
                     <span className="w-px h-20 bg-gradient-to-b from-transparent to-blue-400 mb-6" />
                     <h3 className="text-3xl font-serif text-[#e6dec8]">02. The Hallway</h3>
                     <p className="text-white/40 text-sm mt-2">Where noise becomes melody.</p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center max-w-6xl mx-auto">
                    {/* Left: Scrollytelling Text */}
                    <div className="lg:col-span-3 order-2 lg:order-1">
                        <motion.div 
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className={`${GLASS_PANEL} p-6 rounded-xl`}
                        >
                             <h4 className="text-[#e6dec8] font-serif italic text-lg mb-3">The Walkway</h4>
                             <p className={`${CONCEPT_TEXT_STYLE} text-gray-400 text-xs`}>
                                "Resembling a Chicago café at dusk. Projections reveal scenes of Ethan and Lena’s encounters—moments of courage and uncertainty unfolding in a looping visual narrative."
                             </p>
                        </motion.div>
                    </div>

                    {/* Center: Music Player */}
                    <div className="lg:col-span-6 order-1 lg:order-2 relative min-h-[400px] flex items-center justify-center">
                         {/* Tilted Notes */}
                        <motion.div 
                            whileInView={{ rotate: -6, x: -50, opacity: 1 }}
                            initial={{ opacity: 0, x: -100 }}
                            className="absolute left-0 top-0 w-48 p-4 bg-[#f7f4e9] text-[#0b1c15] font-serif italic text-sm shadow-xl transform -rotate-6 rounded-sm z-0"
                        >
                            "Do they pay you rent for this seat?"
                        </motion.div>
                        <motion.div 
                            whileInView={{ rotate: 3, x: 50, opacity: 1 }}
                            initial={{ opacity: 0, x: 100 }}
                            className="absolute right-0 bottom-20 w-56 p-4 bg-[#f7f4e9] text-[#0b1c15] font-serif italic text-sm shadow-xl transform rotate-3 rounded-sm z-0"
                        >
                            "I like you, and the song is yours." - E
                        </motion.div>
                        <div className="relative z-10 w-full">
                             <NeonPlayer />
                        </div>
                    </div>

                    {/* Right spacer for balance (or future content) */}
                    <div className="lg:col-span-3 order-3 hidden lg:block" />
                </div>
            </div>

            {/* STAGE 3: DIGITAL MOSAIC */}
            <div>
                <div className="flex flex-col items-center mb-16">
                     <span className="w-px h-20 bg-gradient-to-b from-transparent to-[#d4af37] mb-6" />
                     <h3 className="text-3xl font-serif text-[#e6dec8]">03. The Community Wall</h3>
                     <p className="text-white/40 text-sm mt-2">Your story is part of the structure.</p>
                </div>
                
                <div className="w-full">
                    <MosaicWall />
                </div>
            </div>

        </div>
    </section>
  );
};

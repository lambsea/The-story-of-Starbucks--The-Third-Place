import React, { useState, useRef, useEffect } from 'react';
import { Volume2, VolumeX } from 'lucide-react';

export const GlobalAudioPlayer: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  
  // Update to local file path
  // Assumes the file is located at project_root/item/all.mp3
  const AUDIO_URL = "/item/all.mp3";

  // Set initial volume
  useEffect(() => {
    if (audioRef.current) {
        audioRef.current.volume = 0.5;
    }
  }, []);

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

  return (
    <div className="fixed bottom-8 right-8 z-[90]">
      <audio 
        ref={audioRef} 
        src={AUDIO_URL}
        loop 
        preload="auto"
      />

      <button
        onClick={togglePlay}
        className="w-12 h-12 rounded-full bg-[#0b1210]/80 backdrop-blur-md border border-[#d4af37]/30 flex items-center justify-center text-[#d4af37] hover:bg-[#d4af37] hover:text-[#0b1210] transition-all duration-300 shadow-[0_0_20px_rgba(0,0,0,0.5)] group hover:scale-110 active:scale-95"
        title={isPlaying ? "Pause Ambient Music" : "Play Ambient Music"}
      >
        {isPlaying ? (
           <div className="relative">
             <Volume2 size={20} />
             {/* Pulse effect for playing state */}
             <span className="absolute inset-0 rounded-full animate-ping bg-[#d4af37] opacity-20 duration-1000"></span>
           </div>
        ) : (
           <VolumeX size={20} className="opacity-70 group-hover:opacity-100" />
        )}
      </button>
    </div>
  );
};

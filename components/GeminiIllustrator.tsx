import React, { useState } from 'react';
import { Sparkles, PenTool, Loader2 } from 'lucide-react';
import { ClayCard } from './ClayCard';
import { generateClayPrompt } from '../services/geminiService';
import { motion, AnimatePresence } from 'framer-motion';

export const GeminiIllustrator: React.FC = () => {
  const [input, setInput] = useState('');
  const [result, setResult] = useState('');
  const [loading, setLoading] = useState(false);

  const handleGenerate = async () => {
    if (!input.trim()) return;
    setLoading(true);
    setResult('');
    
    // Simulate thinking time for UX if API is too fast, gives it weight
    const response = await generateClayPrompt(input);
    setResult(response);
    setLoading(false);
  };

  return (
    <div className="w-full max-w-3xl mx-auto">
      <ClayCard className="p-8 md:p-12 overflow-visible">
        {/* Decorative elements */}
        <div className="absolute -top-6 -right-6 text-[#fde047] animate-bounce">
          <Sparkles size={48} fill="#fde047" stroke="#b45309" />
        </div>

        <div className="text-center mb-8">
            <h3 className="text-2xl font-serif text-[#2d5a42] mb-2">The Clay Prompt Studio</h3>
            <p className="text-[#8c6b5d] text-sm">
                Describe a moment from your story, and our AI Art Director will craft the perfect visual description in our signature clay style.
            </p>
        </div>

        <div className="space-y-6">
            <div className="relative">
                <textarea
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="E.g., A lonely robot holding a flower in the rain..."
                    className="w-full h-32 p-4 rounded-2xl bg-[#f0ebe0] border-none shadow-inner text-[#4a403a] placeholder-[#8c6b5d]/50 focus:ring-2 focus:ring-[#2d5a42] focus:outline-none resize-none clay-inset"
                />
            </div>

            <div className="flex justify-center">
                <button
                    onClick={handleGenerate}
                    disabled={loading || !input}
                    className="clay-button px-8 py-3 flex items-center gap-2 font-bold disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    {loading ? <Loader2 className="animate-spin" /> : <PenTool size={18} />}
                    {loading ? "Molding Clay..." : "Generate Art Direction"}
                </button>
            </div>
        </div>

        <AnimatePresence>
            {result && (
                <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="mt-8"
                >
                    <div className="bg-[#2d5a42] rounded-xl p-6 relative overflow-hidden text-[#f7f4e9] shadow-lg">
                        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#fde047] to-transparent opacity-50" />
                        <h4 className="text-xs font-bold uppercase tracking-widest text-[#e6dec8] mb-3">Generated Prompt</h4>
                        <p className="font-serif italic text-lg leading-relaxed">
                            "{result}"
                        </p>
                        <div className="mt-4 pt-4 border-t border-[#f7f4e9]/20 flex justify-between items-center text-xs opacity-70">
                            <span>Powered by Gemini 2.5</span>
                            <span>Copy to use in Midjourney/Dall-E</span>
                        </div>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
      </ClayCard>
    </div>
  );
};
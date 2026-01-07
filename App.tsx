
import React, { useState, useEffect } from 'react';
import { motion, useScroll, useTransform, AnimatePresence, Variants } from 'framer-motion';
import { HeroSection } from './components/HeroSection';
import { FlipCard } from './components/FlipCard';
import { Section } from './components/Section';
import { CinematicStoryEntrance } from './components/CinematicStoryEntrance';
import { StoryReader } from './components/StoryReader';
import { StrategySection } from './components/StrategySection';
import { EchoesSection } from './components/EchoesSection';
import { StoryBridge } from './components/StoryBridge';
import { GlobalAudioPlayer } from './components/GlobalAudioPlayer';
import { SITE_CONTENT } from './constants';

type ViewState = 'home' | 'story-one' | 'story-two' | 'story-personal';

// Helper Components for Navigation
const NavButton = ({ id, label }: { id: string, label: string }) => (
  <button
    onClick={() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })}
    className="relative group px-4 py-2"
  >
    <span className="relative z-10 font-sans text-[10px] md:text-xs font-bold uppercase tracking-widest text-[#a3a3a3] group-hover:text-[#f7f4e9] transition-colors duration-300">
      {label}
    </span>
    <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-[1px] bg-[#d4af37] group-hover:w-3/4 transition-all duration-300 ease-out opacity-0 group-hover:opacity-100" />
  </button>
);

const NavDivider = () => (
  <div className="w-px h-3 bg-white/10 mx-1" />
);

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<ViewState>('home');
  const { scrollYProgress } = useScroll();
  const progressBarWidth = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);

  // Handle Scroll Position on View Change
  useEffect(() => {
    // Always scroll to top when view changes or app loads
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentView]);

  // Page Transition Variants
  const pageVariants: Variants = {
    initial: { opacity: 0, y: 20 },
    enter: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeInOut" } },
    exit: { opacity: 0, y: -20, transition: { duration: 0.5, ease: "easeInOut" } }
  };

  return (
    <div className="relative min-h-screen bg-[#0b1210]">
      
      {/* Global Noise Overlay */}
      <div className="bg-noise" />

      {/* Global Background Music Player */}
      <GlobalAudioPlayer />

      {/* Progress Bar */}
      <div className="fixed top-0 left-0 right-0 h-1 z-[100] bg-transparent">
        <motion.div 
          className="h-full bg-[#d4af37]"
          style={{ width: progressBarWidth }}
        />
      </div>

      {/* Conditional Rendering for "Pages" */}
      <AnimatePresence mode="wait">
        
        {/* === HOME PAGE VIEW === */}
        {currentView === 'home' && (
          <motion.main 
            key="home"
            variants={pageVariants}
            initial="initial"
            animate="enter"
            exit="exit"
            className="relative z-10"
          >
            {/* Navigation (Redesigned Floating Dock) */}
            <nav className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50">
              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 1, duration: 0.8 }}
                className="flex items-center px-2 py-2 bg-[#0b1210]/80 backdrop-blur-xl border border-[#d4af37]/20 rounded-full shadow-[0_10px_30px_rgba(0,0,0,0.5)]"
              >
                <NavButton id="hero" label="Home" />
                <NavDivider />
                <NavButton id="context" label="Context" />
                <NavDivider />
                <NavButton id="stories" label="Stories" />
                <NavDivider />
                <NavButton id="strategy" label="Strategy" />
                <NavDivider />
                <NavButton id="echoes" label="Echoes" />
              </motion.div>
            </nav>

            {/* 1. Hero */}
            <div id="hero" className="relative">
              <HeroSection />
              {/* Seamless Dark Transition */}
              <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-[#0b1210] to-transparent z-10" />
            </div>

            {/* 2. Context (Dark Theme) */}
            <Section 
              id="context" 
              index="01"
              title="About the Context" 
              subtitle="Understanding the 'Third Place' as a narrative engine."
              fullWidth={true}
              hideSidebar={true}
              theme="dark" // Using the new dark theme
              className="!pt-12 relative z-20" 
            >
               <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 h-auto md:h-[80vh] w-full items-stretch">
                  <FlipCard 
                    image="https://images.unsplash.com/photo-1542181961-9590d0c79dab?q=80&w=1470&auto=format&fit=crop"
                    subtitle="The Storyteller"
                    title={SITE_CONTENT.about.storyteller.title}
                    description={SITE_CONTENT.about.storyteller.text}
                  />
                  <FlipCard 
                    image="https://lh3.googleusercontent.com/d/1mDgrdn68GZzsCCWr3GqZIOREqWUd-59M"
                    subtitle="The Mission"
                    title={SITE_CONTENT.about.mission.title}
                    description={SITE_CONTENT.about.mission.text}
                  />
                  <FlipCard 
                    image="https://lh3.googleusercontent.com/d/1jClcpxrOOfrNSfaZ9EXMgZSiGPLDIV4q"
                    subtitle="The Portfolio"
                    title={SITE_CONTENT.about.portfolio.title}
                    description={SITE_CONTENT.about.portfolio.text}
                  />
               </div>
            </Section>

            {/* 3. Story Bridge (Transition) */}
            <StoryBridge />

            {/* 4. Story One Entrance */}
            <div id="stories">
              <CinematicStoryEntrance
                title={SITE_CONTENT.storyOne.title}
                subtitle={SITE_CONTENT.storyOne.subtitle}
                coverImage="https://lh3.googleusercontent.com/d/1mKvlUeZ5-mSGJMswGpQgJVLgdUS7FneH"
                onDiveIn={() => setCurrentView('story-one')}
              />
            </div>

            {/* 5. Story Two Entrance */}
            <div id="story-two-entrance">
              <CinematicStoryEntrance
                title={SITE_CONTENT.storyTwo.title}
                subtitle={SITE_CONTENT.storyTwo.subtitle}
                coverImage="https://lh3.googleusercontent.com/d/1sVU2zJ2r0T1yMwVNdBLwMRksZI4YHBRX"
                onDiveIn={() => setCurrentView('story-two')}
              />
            </div>

            {/* 6. Personal Story Entrance */}
            <div id="story-personal-entrance">
              <CinematicStoryEntrance
                title={SITE_CONTENT.personal.title}
                subtitle={SITE_CONTENT.personal.subtitle}
                coverImage="https://images.unsplash.com/photo-1455390582262-044cdead277a?q=80&w=2573&auto=format&fit=crop"
                onDiveIn={() => setCurrentView('story-personal')}
              />
            </div>

            {/* 7. Transmedia Strategy */}
            <div id="strategy">
              <StrategySection />
            </div>

            {/* 8. Echoes of the Third Place (New Section) */}
            <div id="echoes">
              <EchoesSection />
            </div>

          </motion.main>
        )}

        {/* === STORY ONE READER === */}
        {currentView === 'story-one' && (
          <motion.div
            key="reader-one"
            variants={pageVariants}
            initial="initial"
            animate="enter"
            exit="exit"
          >
            <StoryReader 
              content={SITE_CONTENT.storyOne}
              onBack={() => setCurrentView('home')}
            />
          </motion.div>
        )}

        {/* === STORY TWO READER === */}
        {currentView === 'story-two' && (
          <motion.div
            key="reader-two"
            variants={pageVariants}
            initial="initial"
            animate="enter"
            exit="exit"
          >
            <StoryReader 
              content={SITE_CONTENT.storyTwo}
              onBack={() => setCurrentView('home')}
            />
          </motion.div>
        )}

        {/* === PERSONAL STORY READER === */}
        {currentView === 'story-personal' && (
          <motion.div
            key="reader-personal"
            variants={pageVariants}
            initial="initial"
            animate="enter"
            exit="exit"
          >
            <StoryReader 
              content={SITE_CONTENT.personal}
              onBack={() => setCurrentView('home')}
            />
          </motion.div>
        )}

      </AnimatePresence>
    </div>
  );
};

export default App;

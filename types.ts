
import { LucideIcon } from "lucide-react";
import React from 'react';

export interface SectionProps {
  id: string;
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  className?: string;
}

export interface ClayCardProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
}

export interface StoryScene {
  id: string;
  title: string;
  text: string | string[]; // Allow single string or array of paragraphs
  visual: string; // Description for the placeholder
  image?: string; // Optional image URL to replace the placeholder visual
}

export interface DetailedStoryContent {
  theme: 'warm' | 'night' | 'personal';
  title: string;
  subtitle: string;
  intro: {
    text: string;
    microcopy: string;
  };
  scenes: StoryScene[];
  ending: {
    text: string;
    visual: string;
    image?: string; // Optional image for the ending card
  };
}

export interface AboutSectionContent {
  storyteller: {
    title: string;
    text: string;
  };
  mission: {
    title: string;
    text: string;
  };
  portfolio: {
    title: string;
    text: string;
  };
}

export interface StrategyChannel {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  visualPrompt: string;
  modules?: {
    title: string;
    description: string;
  }[];
  whyItWorks?: string[];
}

export interface StrategyContent {
  title: string;
  subtitle: string;
  intro: string;
  channels: {
    video: StrategyChannel;
    instore: StrategyChannel;
    app: StrategyChannel;
  };
  ending: {
    text: string;
    visual: string;
  };
}

export interface SiteContent {
  hero: {
    title: string;
    subtitle: string;
    intro: string;
  };
  about: AboutSectionContent;
  storyOne: DetailedStoryContent;
  storyTwo: DetailedStoryContent; 
  personal: DetailedStoryContent;
  strategy: StrategyContent;
}

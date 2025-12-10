import React, { useState } from 'react';
import { Sidebar } from './Sidebar';
import { Canvas } from './Canvas';
import { Button } from "@/components/ui/button";
import { Download, Share2, Play, Layers } from "lucide-react";
import { ModeToggle } from "@/components/mode-toggle";

const MOCK_SLIDES = [
  {
    id: 1,
    title: "Modern Opportunities",
    content: "SlideFlow is a minimal, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    image: "https://images.unsplash.com/photo-1557804506-669a67965ba0?w=800&q=80"
  },
  {
    id: 2,
    title: "Market Analysis",
    content: "Understanding the current landscape is crucial for identifying key growth areas and potential risks.",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80"
  },
  {
    id: 3,
    title: "Growth Strategy",
    content: "Our approach focuses on sustainable scaling through organic reach and strategic partnerships.",
    image: "https://images.unsplash.com/photo-1553877615-30c730dbdc10?w=800&q=80"
  },
  {
    id: 4,
    title: "Financial Projections",
    content: "Projected revenue growth over the next 3 years shows a strong upward trend with healthy margins.",
    image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=800&q=80"
  }
];

export const SlideGenerator = () => {
  const [activeSlideId, setActiveSlideId] = useState(1);
  const activeSlide = MOCK_SLIDES.find(s => s.id === activeSlideId) || MOCK_SLIDES[0];

  return (
    <div className="flex flex-col h-screen bg-slideflow-offwhite dark:bg-slideflow-navy text-slideflow-text dark:text-white overflow-hidden">
      {/* Toolbar */}
      <header className="h-16 bg-white dark:bg-slideflow-charcoal border-b border-gray-200 dark:border-white/10 flex items-center justify-between px-6 z-20 shadow-sm">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
             <div className="relative w-8 h-8 flex items-center justify-center">
                <div className="absolute inset-0 bg-gradient-to-br from-slideflow-cyan to-slideflow-purple rounded-lg opacity-80 rotate-3"></div>
                <div className="absolute inset-0 bg-gradient-to-tr from-slideflow-blue to-slideflow-pink rounded-lg opacity-80 -rotate-3 mix-blend-overlay"></div>
                <Layers className="relative z-10 w-5 h-5 text-white" />
             </div>
             <span className="font-display font-bold text-lg text-slideflow-navy dark:text-white">SlideFlow</span>
          </div>
          <div className="h-6 w-px bg-gray-200 dark:bg-white/10 mx-2" />
          <span className="text-sm text-gray-500 dark:text-gray-400 font-medium">Untitled Presentation</span>
        </div>

        <div className="flex items-center gap-2">
           <ModeToggle />
           <Button variant="ghost" size="sm" className="text-gray-600 dark:text-gray-300 hover:text-slideflow-navy dark:hover:text-white hover:bg-gray-100 dark:hover:bg-white/5">
             <Play className="w-4 h-4 mr-2" /> Present
           </Button>
           <Button variant="ghost" size="sm" className="text-gray-600 dark:text-gray-300 hover:text-slideflow-navy dark:hover:text-white hover:bg-gray-100 dark:hover:bg-white/5">
             <Share2 className="w-4 h-4 mr-2" /> Share
           </Button>
           <Button size="sm" className="bg-slideflow-navy dark:bg-slideflow-blue text-white hover:bg-slideflow-charcoal dark:hover:bg-slideflow-blue/90 shadow-md">
             <Download className="w-4 h-4 mr-2" /> Export
           </Button>
        </div>
      </header>

      <div className="flex flex-1 overflow-hidden">
        <Sidebar 
          slides={MOCK_SLIDES} 
          activeSlide={activeSlideId} 
          onSlideSelect={setActiveSlideId} 
        />
        <Canvas slide={activeSlide} />
      </div>
    </div>
  );
};

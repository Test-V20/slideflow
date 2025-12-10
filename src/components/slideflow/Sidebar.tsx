import React from 'react';
import { cn } from "@/lib/utils";

interface Slide {
  id: number;
  title: string;
  content: string;
}

interface SidebarProps {
  slides: Slide[];
  activeSlide: number;
  onSlideSelect: (id: number) => void;
}

export const Sidebar = ({ slides, activeSlide, onSlideSelect }: SidebarProps) => {
  return (
    <aside className="w-64 bg-slideflow-gray/30 dark:bg-slideflow-charcoal/50 border-r border-gray-200 dark:border-white/10 h-full flex flex-col overflow-y-auto p-4">
      <div className="mb-6">
        <h3 className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-4 pl-2">Slides</h3>
        <div className="space-y-4">
          {slides.map((slide, index) => (
            <div 
              key={slide.id}
              onClick={() => onSlideSelect(slide.id)}
              className={cn(
                "group relative aspect-video bg-white rounded-lg border-2 cursor-pointer transition-all duration-200 hover:scale-105 overflow-hidden",
                activeSlide === slide.id 
                  ? "border-slideflow-blue shadow-[0_0_15px_rgba(79,70,229,0.3)] ring-2 ring-slideflow-blue/20" 
                  : "border-transparent hover:border-gray-300 dark:hover:border-gray-600 shadow-sm"
              )}
            >
              <div className="absolute top-2 left-2 z-10 w-5 h-5 flex items-center justify-center bg-black/50 rounded-full text-[10px] font-bold text-white backdrop-blur-sm">
                {index + 1}
              </div>
              <div className="p-4 flex flex-col h-full justify-center items-center scale-[0.4] origin-center w-[250%] h-[250%] -translate-x-[30%] -translate-y-[30%] pointer-events-none select-none">
                 <h4 className="text-black font-bold text-2xl mb-4 text-center">{slide.title}</h4>
                 <div className="w-full h-4 bg-gray-100 rounded mb-2" />
                 <div className="w-3/4 h-4 bg-gray-100 rounded mb-2" />
                 <div className="w-1/2 h-4 bg-gray-100 rounded" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </aside>
  );
};

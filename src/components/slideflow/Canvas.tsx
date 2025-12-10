import React from 'react';
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

interface Slide {
  id: number;
  title: string;
  content: string;
  image?: string;
}

export const Canvas = ({ slide }: { slide: Slide }) => {
  return (
    <div className="flex-1 bg-slideflow-offwhite dark:bg-slideflow-navy p-8 md:p-12 flex items-center justify-center overflow-hidden relative">
      <div 
        key={slide.id}
        className="w-full max-w-6xl aspect-video bg-white rounded-xl shadow-2xl flex relative overflow-hidden animate-in fade-in zoom-in-95 duration-500 ring-1 ring-black/5"
      >
        <div className="flex-1 z-10 flex flex-col justify-center p-12 md:p-16">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-slideflow-navy mb-8 leading-tight">
            {slide.title}
          </h2>
          <p className="text-lg md:text-xl text-gray-600 leading-relaxed max-w-xl mb-12">
            {slide.content}
          </p>
          <div>
             <Button className="bg-slideflow-navy text-white px-8 py-6 rounded-lg text-lg font-medium hover:bg-slideflow-charcoal transition-all shadow-lg hover:shadow-xl hover:-translate-y-1">
               Get Started
               <ArrowRight className="ml-2 w-5 h-5" />
             </Button>
          </div>
        </div>
        
        {slide.image && (
          <div className="flex-1 relative z-10">
             <div className="absolute inset-0 bg-gradient-to-r from-white via-transparent to-transparent z-20" />
             <img 
               src={slide.image} 
               alt="Slide visual" 
               className="w-full h-full object-cover"
             />
          </div>
        )}

        {/* Decorative Elements */}
        <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-bl from-slideflow-offwhite/50 to-transparent -z-0" />
      </div>
    </div>
  );
};

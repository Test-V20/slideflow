import React, { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ArrowRight, Sparkles, Wand2, Loader2 } from "lucide-react";

export const Hero = ({ onGenerate }: { onGenerate: () => void }) => {
  const [prompt, setPrompt] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleGenerate = () => {
    if (!prompt) return;
    setIsLoading(true);
    // Simulate AI generation delay
    setTimeout(() => {
      setIsLoading(false);
      onGenerate();
    }, 2000);
  };

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center pt-20 overflow-hidden bg-white dark:bg-transparent">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 -left-20 w-[500px] h-[500px] bg-slideflow-purple/10 dark:bg-slideflow-purple/20 rounded-full blur-[100px] animate-pulse" />
        <div className="absolute bottom-1/4 -right-20 w-[500px] h-[500px] bg-slideflow-cyan/10 dark:bg-slideflow-cyan/20 rounded-full blur-[100px] animate-pulse delay-1000" />
        
        {/* Gradient Ribbons (Simulated with CSS) */}
        <div className="absolute top-1/3 right-0 w-[800px] h-[200px] bg-gradient-to-r from-slideflow-cyan via-slideflow-blue to-slideflow-purple opacity-20 dark:opacity-30 blur-3xl rotate-[-15deg] translate-x-1/3" />
      </div>

      <div className="container relative z-10 px-4 flex flex-col items-center text-center">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gray-100 dark:bg-white/5 border border-gray-200 dark:border-white/10 backdrop-blur-sm mb-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
          <Sparkles className="w-4 h-4 text-slideflow-blue dark:text-slideflow-cyan" />
          <span className="text-sm font-medium text-gray-600 dark:text-gray-300">AI-Powered Presentation Generator</span>
        </div>

        <h1 className="text-6xl md:text-7xl lg:text-8xl font-display font-extrabold tracking-tight text-slideflow-navy dark:text-white mb-6 max-w-5xl animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-200">
          Presentation Zen. <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-slideflow-cyan via-slideflow-blue to-slideflow-purple">
            Flow into your next deck.
          </span>
        </h1>

        <p className="text-lg md:text-xl text-gray-600 dark:text-gray-400 max-w-2xl mb-12 animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-400">
          SlideFlow transforms your ideas into professional, polished presentations in seconds. 
          Just type a topic, and let our AI handle the design.
        </p>

        <div className="w-full max-w-2xl relative group animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-600">
          <div className="absolute -inset-1 bg-gradient-to-r from-slideflow-cyan via-slideflow-blue to-slideflow-purple rounded-xl opacity-20 dark:opacity-30 group-hover:opacity-40 dark:group-hover:opacity-50 blur transition duration-500" />
          <div className="relative flex items-center bg-white dark:bg-slideflow-charcoal/90 backdrop-blur-xl rounded-xl border border-gray-200 dark:border-white/10 shadow-xl p-2">
            <Wand2 className="w-6 h-6 text-gray-400 dark:text-gray-500 ml-4" />
            <Input 
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleGenerate()}
              placeholder="Describe your presentation topic (e.g., 'Q3 Marketing Strategy for a SaaS Startup')" 
              className="flex-1 bg-transparent border-none text-gray-900 dark:text-white placeholder:text-gray-400 dark:placeholder:text-gray-500 focus-visible:ring-0 h-12 text-lg"
            />
            <Button 
              onClick={handleGenerate}
              disabled={isLoading || !prompt}
              className="bg-slideflow-navy dark:bg-slideflow-blue hover:bg-slideflow-charcoal dark:hover:bg-slideflow-blue/90 text-white h-12 px-8 rounded-lg text-base font-medium transition-all duration-300 hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Generating...
                </>
              ) : (
                <>
                  Generate
                  <ArrowRight className="w-4 h-4 ml-2" />
                </>
              )}
            </Button>
          </div>
        </div>

        {/* Floating Cards / 3D Elements */}
        <div className="mt-20 relative w-full max-w-5xl h-[400px] perspective-1000 hidden md:block animate-in fade-in duration-1000 delay-800">
           {/* Central Card */}
           <div className="absolute left-1/2 top-0 -translate-x-1/2 w-[600px] h-[340px] bg-white dark:bg-slideflow-charcoal rounded-xl border border-gray-200 dark:border-white/10 shadow-2xl transform rotate-x-12 rotate-y-0 z-20 overflow-hidden">
              <div className="p-8 h-full flex flex-col">
                <div className="w-32 h-8 bg-gray-100 dark:bg-white/10 rounded mb-8" />
                <div className="w-3/4 h-12 bg-gradient-to-r from-slideflow-cyan to-slideflow-blue rounded mb-4 opacity-80" />
                <div className="w-1/2 h-12 bg-gray-50 dark:bg-white/5 rounded" />
                <div className="mt-auto flex gap-4">
                   <div className="w-24 h-24 bg-gray-50 dark:bg-white/5 rounded-lg" />
                   <div className="w-24 h-24 bg-gray-50 dark:bg-white/5 rounded-lg" />
                </div>
              </div>
           </div>
           
           {/* Left Card */}
           <div className="absolute left-1/4 top-10 w-[500px] h-[280px] bg-white/80 dark:bg-slideflow-navy/80 backdrop-blur-md rounded-xl border border-gray-200 dark:border-white/10 shadow-xl transform -rotate-x-6 -rotate-y-12 -translate-x-20 z-10"></div>
           
           {/* Right Card */}
           <div className="absolute right-1/4 top-10 w-[500px] h-[280px] bg-white/80 dark:bg-slideflow-navy/80 backdrop-blur-md rounded-xl border border-gray-200 dark:border-white/10 shadow-xl transform -rotate-x-6 rotate-y-12 translate-x-20 z-10"></div>
        </div>
      </div>
    </section>
  );
};

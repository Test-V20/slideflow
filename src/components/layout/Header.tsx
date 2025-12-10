import React from 'react';
import { Button } from "@/components/ui/button";
import { Layers } from "lucide-react";
import { ModeToggle } from "@/components/mode-toggle";

export const Header = () => {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-6 py-4 flex items-center justify-between bg-white/80 dark:bg-slideflow-navy/80 backdrop-blur-md border-b border-gray-100 dark:border-white/5">
      <div className="flex items-center gap-3">
        <div className="relative w-8 h-8 flex items-center justify-center">
          <div className="absolute inset-0 bg-gradient-to-br from-slideflow-cyan to-slideflow-purple rounded-lg opacity-80 rotate-3"></div>
          <div className="absolute inset-0 bg-gradient-to-tr from-slideflow-blue to-slideflow-pink rounded-lg opacity-80 -rotate-3 mix-blend-overlay"></div>
          <Layers className="relative z-10 w-5 h-5 text-white" />
        </div>
        <span className="text-xl font-display font-bold text-slideflow-navy dark:text-white tracking-tight">SlideFlow</span>
      </div>
      
      <nav className="hidden md:flex items-center gap-8">
        <a href="#" className="text-sm font-medium text-gray-600 dark:text-gray-300 hover:text-slideflow-navy dark:hover:text-white transition-colors">Products</a>
        <a href="#" className="text-sm font-medium text-gray-600 dark:text-gray-300 hover:text-slideflow-navy dark:hover:text-white transition-colors">Pricing</a>
        <a href="#" className="text-sm font-medium text-gray-600 dark:text-gray-300 hover:text-slideflow-navy dark:hover:text-white transition-colors">Blog</a>
      </nav>

      <div className="flex items-center gap-4">
        <ModeToggle />
        <Button variant="ghost" className="text-gray-600 dark:text-gray-300 hover:text-slideflow-navy dark:hover:text-white hover:bg-gray-100 dark:hover:bg-white/5">Log in</Button>
        <Button className="bg-slideflow-navy dark:bg-slideflow-blue hover:bg-slideflow-charcoal dark:hover:bg-slideflow-blue/90 text-white rounded-full px-6 shadow-lg shadow-slideflow-navy/20 dark:shadow-slideflow-blue/20 border-none">
          Get started
        </Button>
      </div>
    </header>
  );
};

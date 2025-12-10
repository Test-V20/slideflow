import React, { useState } from "react";
import { Header } from "@/components/layout/Header";
import { Hero } from "@/components/slideflow/Hero";
import { SlideGenerator } from "@/components/slideflow/SlideGenerator";
import { ThemeProvider } from "@/components/theme-provider";

function App() {
  const [isGenerating, setIsGenerating] = useState(false);

  if (isGenerating) {
    return (
      <ThemeProvider defaultTheme="dark" storageKey="vite-ui-theme">
        <SlideGenerator />
      </ThemeProvider>
    );
  }

  return (
    <ThemeProvider defaultTheme="dark" storageKey="vite-ui-theme">
      <div className="min-h-screen bg-background text-foreground selection:bg-slideflow-cyan/30 hover:font-sans">
        <Header />
        <main>
          <Hero onGenerate={() => setIsGenerating(true)} />
        </main>
      </div>
    </ThemeProvider>
  );
}

export default App;

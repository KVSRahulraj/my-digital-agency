import React from 'react';
import { ArrowRight, Play } from 'lucide-react';
import { Button } from './Button';

export const Hero: React.FC = () => {
  return (
    <section className="relative min-h-[90vh] flex flex-col items-center justify-center pt-32 pb-20 px-4 overflow-hidden bg-brand-bg border-b border-white/5 rounded-b-[3rem] mx-2 mt-2">
      
      {/* Abstract Background Glows */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-brand-accent/30 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-brand-highlight/10 rounded-full blur-[120px] pointer-events-none" />

      {/* Decorative Floating Elements (Simulating the 'scattered' look) */}
      <div className="absolute top-40 left-[10%] w-24 h-24 sm:w-32 sm:h-32 rounded-xl bg-gradient-to-br from-purple-500 to-indigo-600 opacity-80 rotate-12 blur-sm animate-pulse hidden lg:block" />
      <div className="absolute bottom-40 right-[10%] w-40 h-24 rounded-full border-4 border-brand-highlight/20 -rotate-12 hidden lg:block" />
      
      {/* 3D-ish Card Element floating */}
      <div className="absolute top-1/3 right-[15%] w-48 h-64 glass-panel rounded-2xl transform rotate-6 z-10 hidden xl:flex items-center justify-center shadow-2xl border border-white/10">
        <div className="text-center p-4">
          <div className="w-12 h-12 bg-green-400 rounded-full mx-auto mb-2 opacity-80" />
          <div className="h-2 w-20 bg-white/20 rounded mx-auto mb-1" />
          <div className="h-2 w-12 bg-white/20 rounded mx-auto" />
        </div>
      </div>

      <div className="absolute bottom-1/3 left-[15%] w-56 h-40 bg-gradient-to-tr from-brand-secondary to-brand-accent rounded-2xl transform -rotate-12 z-0 hidden xl:flex items-center justify-center shadow-2xl">
         <div className="text-6xl font-black text-brand-primary/10">UI</div>
      </div>

      {/* Main Content */}
      <div className="relative z-20 text-center max-w-6xl mx-auto">
        <div className="mb-6 inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-brand-highlight/30 bg-brand-accent/30 text-brand-highlight text-sm font-medium tracking-wide">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-highlight opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-highlight"></span>
          </span>
          Taking new projects for Oct 2025
        </div>

        <h2 className="text-brand-primary/60 text-lg sm:text-2xl tracking-[0.2em] font-medium uppercase mb-4">
          Digital Experience Studio
        </h2>
        
        <h1 className="text-[12vw] sm:text-[9vw] leading-[0.85] font-black text-white tracking-tighter mb-8 mix-blend-screen">
          VIEWERS <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-highlight via-white to-brand-highlight">
            TO BUYERS
          </span>
        </h1>

        <p className="max-w-xl mx-auto text-lg sm:text-xl text-brand-primary/70 mb-10 leading-relaxed font-light">
          We build gorgeous, high-performance websites that don't just look good—they act as your best 24/7 sales representative.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button className="w-full sm:w-auto text-lg px-8 py-4">
            Start Project <ArrowRight className="ml-2 w-5 h-5" />
          </Button>
          <Button variant="outline" className="w-full sm:w-auto text-lg px-8 py-4">
             View Showreel <Play className="ml-2 w-5 h-5 fill-current" />
          </Button>
        </div>
      </div>

      {/* Hero Image/Object Anchor at Bottom */}
      <div className="relative w-full max-w-5xl mt-16 sm:mt-24">
        <div className="relative aspect-[16/9] rounded-t-3xl overflow-hidden shadow-[0_-20px_60px_-15px_rgba(213,175,244,0.15)] border-t border-x border-white/10 bg-[#0B0618]">
          <img 
            src="https://picsum.photos/1600/900?grayscale" 
            alt="Agency Work Showcase" 
            className="w-full h-full object-cover opacity-60 mix-blend-luminosity hover:mix-blend-normal transition-all duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-brand-bg to-transparent" />
          
          {/* Floating UI elements on top of image to simulate 3D depth */}
          <div className="absolute bottom-10 left-10 p-6 bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 max-w-xs hidden sm:block">
            <h4 className="text-brand-highlight font-bold mb-1">+142%</h4>
            <p className="text-xs text-brand-primary/70">Average conversion increase for our clients in the first 3 months.</p>
          </div>
        </div>
      </div>
    </section>
  );
};
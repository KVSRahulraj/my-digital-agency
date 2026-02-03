import React, { useState, useEffect } from 'react';
import { ArrowUpRight } from 'lucide-react';

export const StickyCTA: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Show after scrolling past hero (approx 800px)
      setIsVisible(window.scrollY > 800);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div 
      className={`fixed bottom-8 left-4 right-4 md:left-auto md:right-8 z-40 transition-all duration-500 transform ${
        isVisible ? 'translate-y-0 opacity-100' : 'translate-y-24 opacity-0'
      }`}
    >
      <div className="bg-brand-primary text-brand-bg p-1 pr-2 rounded-full shadow-2xl flex items-center gap-4 max-w-sm ml-auto cursor-pointer group hover:scale-105 transition-transform duration-300">
        <div className="w-12 h-12 bg-brand-accent rounded-full flex items-center justify-center text-brand-highlight">
            <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse absolute top-1 right-1 border border-brand-accent"></div>
            <img src="https://picsum.photos/50/50?random=me" alt="Founder" className="w-full h-full rounded-full object-cover opacity-90" />
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-xs font-bold uppercase tracking-wide opacity-60">Ready to scale?</p>
          <p className="text-sm font-bold truncate">Book a Discovery Call</p>
        </div>
        <div className="w-10 h-10 bg-brand-bg rounded-full flex items-center justify-center text-white group-hover:rotate-45 transition-transform duration-300">
          <ArrowUpRight size={18} />
        </div>
      </div>
    </div>
  );
};
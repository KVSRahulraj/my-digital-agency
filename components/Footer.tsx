import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#05020D] text-brand-primary/50 py-12 px-4 border-t border-white/5">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="text-2xl font-bold text-white tracking-tighter">Lumina Studio</div>
        <div className="flex gap-8 text-sm">
          <a href="#" className="hover:text-white transition-colors">Privacy</a>
          <a href="#" className="hover:text-white transition-colors">Terms</a>
          <a href="#" className="hover:text-white transition-colors">Twitter</a>
          <a href="#" className="hover:text-white transition-colors">LinkedIn</a>
        </div>
        <div className="text-sm">
          © {new Date().getFullYear()} Lumina Digital. All rights reserved.
        </div>
      </div>
    </footer>
  );
};
import React, { useState, useEffect } from 'react';
import { Menu, X, Phone } from 'lucide-react';
import { Button } from './Button';

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-6 left-0 right-0 z-50 flex justify-center transition-all duration-300 px-4 ${isScrolled ? 'top-4' : 'top-6'}`}>
      <div className="bg-white/90 backdrop-blur-md rounded-full px-6 py-3 flex items-center justify-between w-full max-w-4xl shadow-lg border border-white/20">
        
        {/* Logo */}
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-brand-accent rounded-full flex items-center justify-center text-brand-primary font-bold">
            L
          </div>
          <span className="font-bold text-brand-bg tracking-tight hidden sm:block">Lumina Studio</span>
        </div>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          {['Work', 'Process', 'Pricing', 'About'].map((item) => (
            <a 
              key={item} 
              href={`#${item.toLowerCase()}`}
              className="text-brand-bg/70 hover:text-brand-accent font-medium text-sm transition-colors"
            >
              {item}
            </a>
          ))}
        </div>

        {/* CTA */}
        <div className="flex items-center gap-3">
          <button className="bg-brand-accent text-brand-highlight px-5 py-2 rounded-full text-sm font-semibold flex items-center gap-2 hover:bg-black transition-colors">
            Book Call <Phone size={14} />
          </button>
          
          <button 
            className="md:hidden text-brand-bg"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="absolute top-20 left-4 right-4 bg-white rounded-3xl p-6 shadow-xl flex flex-col gap-4 md:hidden animate-fade-in-down">
          {['Work', 'Process', 'Pricing', 'About'].map((item) => (
            <a 
              key={item} 
              href={`#${item.toLowerCase()}`}
              className="text-brand-bg font-semibold text-lg py-2 border-b border-gray-100"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              {item}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
};
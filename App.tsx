import React from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Features } from './components/Features';
import { SocialProof } from './components/SocialProof';
import { StickyCTA } from './components/StickyCTA';
import { Footer } from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#05020D] selection:bg-brand-highlight selection:text-brand-accent">
      <Navbar />
      <main className="relative">
        <Hero />
        <Features />
        <SocialProof />
      </main>
      <Footer />
      <StickyCTA />
    </div>
  );
};

export default App;
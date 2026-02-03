import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';

const testimonials = [
  {
    id: 1,
    content: "We doubled our inbound leads within 30 days of launching the new site. The design isn't just beautiful, it works hard.",
    author: "Sarah Jenkins",
    role: "CMO",
    company: "TechFlow Inc.",
    image: "https://picsum.photos/100/100?random=1"
  },
  {
    id: 2,
    content: "Lumina understood our brand voice better than we did. The transition from viewer to buyer is seamless now.",
    author: "Marcus Chen",
    role: "Founder",
    company: "Elevate Gear",
    image: "https://picsum.photos/100/100?random=2"
  },
  {
    id: 3,
    content: "Professional, fast, and incredibly talented. They didn't just build a website, they built a revenue engine.",
    author: "Elena Rodriguez",
    role: "Director of Sales",
    company: "Vista Homes",
    image: "https://picsum.photos/100/100?random=3"
  }
];

export const SocialProof: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const next = () => setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  const prev = () => setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);

  return (
    <section className="py-24 px-4 bg-[#0F0821] border-t border-white/5 overflow-hidden">
      <div className="max-w-6xl mx-auto relative">
        
        {/* Decorative huge quote mark */}
        <div className="absolute -top-20 left-0 text-[20rem] font-serif text-brand-secondary opacity-20 pointer-events-none select-none">
          "
        </div>

        <div className="flex flex-col md:flex-row items-center gap-12 relative z-10">
          
          {/* Header */}
          <div className="md:w-1/3">
            <h3 className="text-brand-highlight font-bold tracking-widest uppercase mb-4 text-sm">Social Proof</h3>
            <h2 className="text-4xl font-bold text-white mb-6">Trusted by ambitious brands.</h2>
            <div className="flex gap-4">
              <button onClick={prev} className="p-3 rounded-full border border-white/10 hover:bg-brand-accent text-white transition-colors">
                <ChevronLeft />
              </button>
              <button onClick={next} className="p-3 rounded-full border border-white/10 hover:bg-brand-accent text-white transition-colors">
                <ChevronRight />
              </button>
            </div>
          </div>

          {/* Card Carousel */}
          <div className="md:w-2/3 w-full">
            <div className="relative bg-brand-secondary/20 p-8 sm:p-12 rounded-[2rem] border border-white/5 backdrop-blur-sm min-h-[300px] flex flex-col justify-center transition-all duration-500">
              <div className="flex gap-1 mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={20} className="fill-brand-highlight text-brand-highlight" />
                ))}
              </div>
              
              <p className="text-xl sm:text-2xl text-brand-primary font-light italic mb-8 leading-relaxed">
                "{testimonials[currentIndex].content}"
              </p>

              <div className="flex items-center gap-4">
                <img 
                  src={testimonials[currentIndex].image} 
                  alt={testimonials[currentIndex].author} 
                  className="w-12 h-12 rounded-full border-2 border-brand-accent object-cover"
                />
                <div>
                  <div className="font-bold text-white">{testimonials[currentIndex].author}</div>
                  <div className="text-sm text-brand-primary/60">{testimonials[currentIndex].role}, {testimonials[currentIndex].company}</div>
                </div>
              </div>
            </div>
          </div>

        </div>
        
        {/* Client Logos Strip */}
        <div className="mt-20 pt-10 border-t border-white/5 grid grid-cols-2 md:grid-cols-4 gap-8 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
             {/* Simple text placeholders for logos as per standard layout */}
             {['Stripe', 'Spotify', 'Linear', 'Raycast'].map(brand => (
               <div key={brand} className="flex items-center justify-center text-xl font-bold text-white/40">{brand}</div>
             ))}
        </div>
      </div>
    </section>
  );
};
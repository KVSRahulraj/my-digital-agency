import React from 'react';
import { Zap, Eye, MousePointerClick } from 'lucide-react';

const features = [
  {
    id: '1',
    icon: <Eye className="w-8 h-8 text-brand-highlight" />,
    title: "Capture Attention",
    description: "In a crowded digital space, first impressions are everything. We design aesthetic experiences that stop the scroll and keep users engaged."
  },
  {
    id: '2',
    icon: <MousePointerClick className="w-8 h-8 text-brand-highlight" />,
    title: "Guide Action",
    description: "Beauty without purpose is just art. Our strategic layouts and psychological triggers guide your visitors naturally toward the 'Buy' button."
  },
  {
    id: '3',
    icon: <Zap className="w-8 h-8 text-brand-highlight" />,
    title: "Lightning Performance",
    description: "Speed is a feature. We build on modern stacks ensuring near-instant load times, boosting both SEO rankings and user satisfaction."
  }
];

export const Features: React.FC = () => {
  return (
    <section className="py-24 px-4 bg-brand-bg relative" id="process">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-5xl font-bold mb-6 text-white">Why We Exist</h2>
          <p className="text-brand-primary/60 max-w-2xl mx-auto text-lg">
            Most agencies focus on awards. We focus on your bank account. Here is how we bridge the gap between "pretty" and "profitable".
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature) => (
            <div 
              key={feature.id}
              className="group p-8 rounded-3xl bg-brand-secondary/30 border border-white/5 hover:bg-brand-secondary/50 hover:border-brand-highlight/30 transition-all duration-500 relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-brand-accent/50 rounded-full blur-[60px] group-hover:bg-brand-highlight/20 transition-all duration-500" />
              
              <div className="relative z-10">
                <div className="w-16 h-16 rounded-2xl bg-brand-accent flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg shadow-brand-accent/20">
                  {feature.icon}
                </div>
                <h3 className="text-2xl font-bold text-white mb-4">{feature.title}</h3>
                <p className="text-brand-primary/70 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
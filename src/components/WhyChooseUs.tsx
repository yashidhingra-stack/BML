import React from 'react';
import { ShieldCheck, Factory, DollarSign, Layers, Truck, ThumbsUp, CheckCircle } from 'lucide-react';

export const WhyChooseUs: React.FC = () => {
  const reasons = [
    {
      title: 'Premium Quality Materials',
      description: 'Manufactured using high-grade 53 Grade Portland cement, washed river sand, granite aggregates, and non-fading Bayer color pigments.',
      icon: ShieldCheck,
    },
    {
      title: 'Modern Manufacturing',
      description: 'State-of-the-art automatic hydraulic vibro-press machinery ensures consistent density, exact dimensions, and flawless finish.',
      icon: Factory,
    },
    {
      title: 'Affordable Pricing',
      description: 'Best factory-direct prices without compromising quality. Wholesale rates for contractors, builders, and large projects.',
      icon: DollarSign,
    },
    {
      title: 'Wide Product Range',
      description: 'Complete range of paving, interlocking tiles, kerb stones, grass pavers, and concrete blocks under one single roof.',
      icon: Layers,
    },
    {
      title: 'Fast & Reliable Delivery',
      description: 'Quick and safe transport delivery across Punjab, Haryana, Himachal Pradesh, and neighbouring regional project sites.',
      icon: Truck,
    },
    {
      title: 'Customer Satisfaction',
      description: 'Trusted by hundreds of leading real estate builders, civil architects, government contractors, and homeowners.',
      icon: ThumbsUp,
    },
  ];

  return (
    <section id="why-choose" className="py-20 bg-slate-900 text-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-semibold mb-3">
            <ThumbsUp className="w-3.5 h-3.5" /> BML Key Differentiation
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-white">
            Why Choose <span className="text-amber-400">BML (Bhagat Manohar Lal)?</span>
          </h2>
          <p className="mt-4 text-slate-300 text-base sm:text-lg">
            We deliver engineered concrete products built to withstand extreme loads, harsh weather, and decades of continuous heavy usage.
          </p>
        </div>

        {/* Feature Cards Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reasons.map((reason, idx) => {
            const IconComponent = reason.icon;
            return (
              <div
                key={idx}
                className="bg-slate-950 p-8 rounded-3xl border border-slate-800 hover:border-amber-500/40 transition-all duration-300 group hover:shadow-2xl hover:shadow-amber-500/5 flex flex-col justify-between"
              >
                <div>
                  <div className="w-14 h-14 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-amber-400 flex items-center justify-center group-hover:scale-110 group-hover:bg-amber-500 group-hover:text-slate-950 transition-all duration-300 mb-6 shadow-lg">
                    <IconComponent className="w-7 h-7" />
                  </div>
                  <h3 className="text-xl font-bold text-white group-hover:text-amber-400 transition-colors">
                    {reason.title}
                  </h3>
                  <p className="mt-3 text-slate-300 text-sm leading-relaxed">
                    {reason.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-800/80 flex items-center text-xs font-medium text-amber-400">
                  <CheckCircle className="w-4 h-4 mr-1.5" /> Guaranteed BML Quality Standard
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

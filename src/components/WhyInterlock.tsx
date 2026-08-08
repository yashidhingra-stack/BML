import React from 'react';
import { Wrench, RefreshCw, Droplets, Truck, Sparkles, Clock, CheckCircle2 } from 'lucide-react';

export const WhyInterlock: React.FC = () => {
  const benefits = [
    {
      title: 'Require Low Maintenance',
      desc: 'No painting, sealing, or joint plastering required. Easily washed with clean water to restore original lustre.',
      icon: Wrench,
    },
    {
      title: 'Are Easy to Replace',
      desc: 'Individual blocks can be removed without jackhammers if underground utilities or water pipes require maintenance, then laid right back in place.',
      icon: RefreshCw,
    },
    {
      title: 'Offer Excellent Drainage',
      desc: 'Sand joint gaps allow rainwater infiltration, preventing surface puddling and reducing stormwater runoff.',
      icon: Droplets,
    },
    {
      title: 'Resist Heavy Traffic',
      desc: 'Interlocking shapes transfer wheel weight horizontally, resisting heavy trucks, forklifts, and turning friction.',
      icon: Truck,
    },
    {
      title: 'Improve Property Appearance',
      desc: 'Multiple colors (Red, Charcoal, Yellow, Grey) and geometric patterns immediately enhance curbing curb appeal.',
      icon: Sparkles,
    },
    {
      title: 'Last for Many Years',
      desc: 'Resists thermal expansion, freeze-thaw cycles, and heavy oil spills without surface cracking or crumbling.',
      icon: Clock,
    },
  ];

  return (
    <section className="py-20 bg-slate-900 text-white border-y border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-semibold mb-3">
            <CheckCircle2 className="w-3.5 h-3.5" /> Technical Superiority
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-white">
            Why Choose <span className="text-amber-400">Interlocking Tiles?</span>
          </h2>
          <p className="mt-4 text-slate-300 text-base sm:text-lg">
            Interlocking concrete pavers outperform traditional asphalt and plain poured concrete in lifespan, maintenance costs, and aesthetic versatility.
          </p>
        </div>

        {/* Benefits Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefits.map((b, idx) => {
            const IconComp = b.icon;
            return (
              <div
                key={idx}
                className="bg-slate-950 p-6 rounded-2xl border border-slate-800 hover:border-amber-500/40 transition-all space-y-4 group"
              >
                <div className="w-12 h-12 rounded-xl bg-amber-500/10 text-amber-400 flex items-center justify-center group-hover:bg-amber-500 group-hover:text-slate-950 transition-colors">
                  <IconComp className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-white group-hover:text-amber-400 transition-colors">
                  {b.title}
                </h3>
                <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
                  {b.desc}
                </p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

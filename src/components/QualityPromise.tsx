import React from 'react';
import { ShieldCheck, Award, Ruler, Sun, Compass, Scale } from 'lucide-react';

export const QualityPromise: React.FC = () => {
  const promises = [
    { title: 'Superior Strength', desc: 'Tested for M-30 to M-50 concrete grades using calibrated compression testing rigs.', icon: ShieldCheck },
    { title: 'Uniform Finish', desc: 'Smooth hydraulic surface compaction with chamfered anti-chip edges.', icon: Award },
    { title: 'Accurate Dimensions', desc: 'Laser-molded steel casting ensuring precise ±1mm tolerance for fast laying.', icon: Ruler },
    { title: 'Long Service Life', desc: 'Engineered for 25+ years of daily heavy vehicular and foot movement.', icon: Compass },
    { title: 'High Load Bearing Capacity', desc: 'Sustains heavy axle loads up to 45 Tonnes without structural cracking.', icon: Scale },
    { title: 'Weather Resistance', desc: 'UV resistant pigments and low water absorption (<5%) resist frost and heat.', icon: Sun },
  ];

  return (
    <section className="py-20 bg-slate-950 text-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-semibold mb-3">
            <Award className="w-3.5 h-3.5" /> BML Assurance
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-white">
            Our Quality <span className="text-amber-400">Promise</span>
          </h2>
          <p className="mt-4 text-slate-300 text-base sm:text-lg">
            Every BML product undergoes strict multi-point quality inspection before leaving our manufacturing yard.
          </p>
        </div>

        {/* Quality Cards Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {promises.map((p, i) => {
            const IconComp = p.icon;
            return (
              <div
                key={i}
                className="bg-slate-900/90 p-6 rounded-2xl border border-slate-800 hover:border-amber-500/40 transition-all flex items-start gap-4 group"
              >
                <div className="w-12 h-12 rounded-xl bg-amber-500/10 text-amber-400 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                  <IconComp className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold text-white text-base group-hover:text-amber-400 transition-colors">
                    {p.title}
                  </h3>
                  <p className="text-slate-300 text-xs mt-1.5 leading-relaxed">
                    {p.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

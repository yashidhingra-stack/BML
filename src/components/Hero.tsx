import React from 'react';
import { ShieldCheck, CheckCircle2, Phone, ArrowRight, Sparkles, Calculator, Building2, Truck, Award } from 'lucide-react';
import imgHeroDriveway from '../assets/images/bml_hero_paver_driveway_1784802087623.jpg';

interface HeroProps {
  onOpenQuoteModal: () => void;
  onOpenCalculator: () => void;
  onOpenVisualizer: () => void;
}

export const Hero: React.FC<HeroProps> = ({
  onOpenQuoteModal,
  onOpenCalculator,
  onOpenVisualizer,
}) => {
  return (
    <section id="hero" className="relative bg-slate-100 text-slate-900 border-b-[3px] border-slate-900 overflow-hidden">
      
      {/* Structural Main Split Container */}
      <div className="max-w-7xl mx-auto border-x-0 lg:border-x-[3px] border-slate-900 bg-white">
        
        <div className="grid lg:grid-cols-12 items-stretch">
          
          {/* Left Hero Message (7 cols) */}
          <div className="lg:col-span-7 p-6 sm:p-10 lg:p-12 flex flex-col justify-between border-b-[3px] lg:border-b-0 lg:border-r-[3px] border-slate-900 bg-white">
            <div className="space-y-6">
              
              {/* Badge */}
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-orange-600 text-white font-mono text-[11px] font-bold uppercase tracking-widest border border-slate-900 shadow-[2px_2px_0px_0px_rgba(15,23,42,1)]">
                <ShieldCheck className="w-4 h-4 text-white" />
                <span>BML (Bhagat Manohar Lal Industries)</span>
              </div>

              {/* Bold Headlines */}
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black uppercase leading-[0.95] tracking-tighter text-slate-900">
                Strong Foundations.<br />
                <span className="text-orange-600 block mt-2">Beautiful Spaces.</span>
                <span className="text-slate-800 text-2xl sm:text-3xl lg:text-4xl font-extrabold block mt-2 normal-case tracking-normal">
                  Built to Last for Generations.
                </span>
              </h1>

              {/* Description */}
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed max-w-xl font-medium">
                Premium manufacturer of heavy-duty interlocking tiles, paver blocks, cemented tiles & concrete infrastructure products. High density compaction, tested for heavy traffic loads.
              </p>

              {/* Key Bullet Highlights */}
              <div className="grid sm:grid-cols-2 gap-2.5 pt-2 text-xs font-mono font-bold uppercase tracking-wider text-slate-800">
                {[
                  'ISO Certified Quality',
                  'Factory Direct Rate',
                  'M-30 to M-50 Concrete',
                  'Custom Colors & Thickness',
                ].map((feature, idx) => (
                  <div key={idx} className="flex items-center gap-2 bg-slate-50 border-2 border-slate-900 p-2.5">
                    <CheckCircle2 className="w-4 h-4 text-orange-600 shrink-0" />
                    <span>{feature}</span>
                  </div>
                ))}
              </div>

              {/* Action Buttons */}
              <div className="pt-4 flex flex-wrap items-center gap-3">
                <button
                  onClick={onOpenQuoteModal}
                  className="bg-orange-600 hover:bg-slate-900 text-white font-black text-xs uppercase tracking-widest px-7 py-4 border-2 border-slate-900 transition-colors flex items-center gap-2 cursor-pointer shadow-[4px_4px_0px_0px_rgba(15,23,42,1)]"
                >
                  Get Free Quote
                  <ArrowRight className="w-4 h-4" />
                </button>

                <a
                  href="tel:+917355000078"
                  className="bg-slate-900 hover:bg-orange-600 text-white font-black text-xs uppercase tracking-widest px-6 py-4 border-2 border-slate-900 transition-colors flex items-center gap-2"
                >
                  <Phone className="w-4 h-4 text-orange-500" />
                  Call: 7355000078
                </a>

                <button
                  onClick={onOpenVisualizer}
                  className="bg-white hover:bg-slate-100 text-slate-900 font-black text-xs uppercase tracking-widest px-5 py-4 border-2 border-slate-900 transition-colors flex items-center gap-2"
                >
                  <Sparkles className="w-4 h-4 text-orange-600" />
                  Pattern Simulator
                </button>
              </div>

            </div>

            {/* Bottom Contact Banner */}
            <div className="mt-8 pt-6 border-t-[3px] border-slate-900 flex flex-wrap items-center justify-between text-xs font-mono font-bold uppercase tracking-wider text-slate-500 gap-2">
              <span className="flex items-center gap-1.5 text-slate-900">
                <Truck className="w-4 h-4 text-orange-600" /> Fast Trucking Dispatch Across Punjab & Regional Areas
              </span>
              <span className="text-orange-600 italic font-sans font-black">Direct Factory Supply</span>
            </div>

          </div>

          {/* Right Column: Visual Image & 2x2 Metric Grid (5 cols) */}
          <div className="lg:col-span-5 flex flex-col bg-slate-900 text-white">
            
            {/* Image Box */}
            <div className="relative h-72 sm:h-80 lg:h-80 border-b-[3px] border-slate-900 overflow-hidden bg-slate-950 group">
              <img
                src={imgHeroDriveway}
                alt="BML Interlocking Paver Driveway"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-90"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent opacity-80" />
              <div className="absolute top-4 left-4 bg-orange-600 text-white font-mono font-black text-[10px] uppercase tracking-widest px-3 py-1 border border-slate-900">
                Paving Driveway Series
              </div>
            </div>

            {/* 2x2 Geometric Metrics Grid */}
            <div className="grid grid-cols-2 grid-rows-2 flex-1 bg-slate-900">
              
              <div className="border-r-[3px] border-b-[3px] border-slate-700 p-6 flex flex-col justify-center bg-white text-slate-900">
                <div className="text-3xl font-black text-slate-900 italic">100%</div>
                <div className="text-[10px] uppercase font-mono font-bold tracking-widest text-slate-500 mt-1">Quality Tested Concrete</div>
              </div>

              <div className="border-b-[3px] border-slate-700 p-6 flex flex-col justify-center bg-orange-600 text-white">
                <div className="text-3xl font-black">15,000+</div>
                <div className="text-[10px] uppercase font-mono font-bold tracking-widest text-white/90 mt-1">Tiles Produced / Day</div>
              </div>

              <div className="border-r-[3px] border-slate-700 p-6 flex flex-col justify-center bg-slate-900 text-white">
                <div className="text-3xl font-black text-white italic">25+</div>
                <div className="text-[10px] uppercase font-mono font-bold tracking-widest text-orange-500 mt-1">Tile & Paver Designs</div>
              </div>

              <div className="p-6 flex flex-col justify-center bg-slate-800 text-white">
                <div className="text-3xl font-black text-orange-500">45+ Tons</div>
                <div className="text-[10px] uppercase font-mono font-bold tracking-widest text-slate-300 mt-1">Heavy Load Capacity</div>
              </div>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
};

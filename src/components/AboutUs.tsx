import React from 'react';
import { Award, ShieldCheck, Clock, DollarSign, HeartHandshake, Factory, Sparkles, CheckCircle } from 'lucide-react';
import imgFactoryMfg from '../assets/images/bml_factory_manufacturing_1784802103190.jpg';

export const AboutUs: React.FC = () => {
  return (
    <section id="about" className="py-20 bg-white text-slate-900 border-b-[3px] border-slate-900 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-slate-900 text-white font-mono text-[11px] font-bold uppercase tracking-widest border border-slate-900 mb-3 shadow-[2px_2px_0px_0px_rgba(234,88,12,1)]">
            <Factory className="w-3.5 h-3.5 text-orange-500" /> BML Manufacturing Heritage
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black uppercase tracking-tight text-slate-900">
            Welcome to <span className="text-orange-600">BML (Bhagat Manohar Lal)</span>
          </h2>
          <p className="mt-3 text-slate-600 text-base sm:text-lg font-medium">
            Pioneering excellence in concrete tile manufacturing, paver block engineering, and heavy-duty infrastructure products.
          </p>
        </div>

        {/* Content Layout Grid */}
        <div className="grid lg:grid-cols-12 gap-10 items-stretch">
          
          {/* Image & Manufacturing Plant Visual */}
          <div className="lg:col-span-6 flex flex-col">
            <div className="relative border-[3px] border-slate-900 bg-slate-950 flex-1 overflow-hidden shadow-[6px_6px_0px_0px_rgba(15,23,42,1)]">
              <img
                src={imgFactoryMfg}
                alt="BML Manufacturing Facility"
                className="w-full h-full min-h-[350px] object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-90" />
              
              <div className="absolute bottom-6 left-6 right-6 p-5 bg-slate-900/95 border-2 border-slate-700 text-white space-y-2">
                <div className="font-mono font-bold text-orange-500 text-sm uppercase tracking-wider flex items-center gap-2">
                  <Sparkles className="w-4 h-4" /> High-Pressure Hydraulic Vibro-Press
                </div>
                <p className="text-xs text-slate-300 font-medium leading-relaxed">
                  Equipped with high-pressure automatic hydraulic vibro-press machines, ensuring high density compaction, razor-sharp edge uniformity, and optimal water-to-cement ratios.
                </p>
              </div>
            </div>
          </div>

          {/* Text Description */}
          <div className="lg:col-span-6 bg-slate-50 border-[3px] border-slate-900 p-8 flex flex-col justify-between space-y-6 shadow-[6px_6px_0px_0px_rgba(15,23,42,1)]">
            <div className="space-y-4">
              <p className="text-slate-800 text-sm sm:text-base leading-relaxed font-medium">
                With years of experience in manufacturing premium concrete products, <strong className="text-slate-900 font-black">BML (Bhagat Manohar Lal)</strong> has earned an unquestioned reputation for quality, reliability, and customer satisfaction across Northern India.
              </p>
              <p className="text-slate-700 text-xs sm:text-sm leading-relaxed">
                We specialize in manufacturing durable and aesthetically designed interlocking tiles, cemented tiles, paver blocks, kerbstones, and other construction products suitable for residential, commercial, industrial, and infrastructure projects.
              </p>
              <p className="text-slate-700 text-xs sm:text-sm leading-relaxed">
                Our modern manufacturing process, quality raw materials (high-grade 53 Grade Portland cement, washed river sand, and granite silica aggregate), and strict multi-stage quality control ensure every single product meets the highest compressive strength and weather-resistance standards.
              </p>
            </div>

            {/* Core Values List */}
            <div className="pt-4 border-t-2 border-slate-900 space-y-3">
              <h3 className="text-slate-900 font-black uppercase text-xs font-mono tracking-widest text-orange-600">Our Core Promises:</h3>
              <div className="grid sm:grid-cols-2 gap-2 text-xs">
                {[
                  { title: 'Superior Quality', desc: 'M-30 to M-50 concrete grade', icon: ShieldCheck },
                  { title: 'Honest Business', desc: 'Transparent pricing & exact block count', icon: HeartHandshake },
                  { title: 'Customer Satisfaction', desc: 'Dedicated site consultation', icon: Award },
                  { title: 'Timely Dispatch', desc: 'Dedicated trucking fleet', icon: Clock },
                  { title: 'Factory Direct Rate', desc: 'Direct manufacturing rate, zero middleman', icon: DollarSign },
                ].map((item, index) => {
                  const IconComponent = item.icon;
                  return (
                    <div key={index} className="flex items-start gap-2.5 p-2.5 bg-white border border-slate-900">
                      <div className="w-7 h-7 bg-slate-900 text-white flex items-center justify-center shrink-0 mt-0.5 font-bold">
                        <IconComponent className="w-3.5 h-3.5 text-orange-500" />
                      </div>
                      <div>
                        <div className="font-bold text-slate-900 uppercase text-[11px] font-mono">{item.title}</div>
                        <div className="text-[11px] text-slate-600 font-medium">{item.desc}</div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};

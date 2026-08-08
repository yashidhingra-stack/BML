import React, { useState } from 'react';
import { Building2, Home, Landmark, Fuel, Trees, GraduationCap, Hotel, Warehouse, Hospital, ShieldCheck } from 'lucide-react';
import imgHeroDriveway from '../assets/images/bml_hero_paver_driveway_1784802087623.jpg';
import imgPaverVariety from '../assets/images/bml_paver_blocks_variety_1784802117553.jpg';
import imgGrassPavers from '../assets/images/bml_grass_pavers_park_1784802130238.jpg';

export const IndustriesAndApplications: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'industries' | 'applications'>('industries');

  const industries = [
    { title: 'Residential Projects', desc: 'Private villas, gated housing societies, apartment driveways, and personal courtyards.', icon: Home, image: imgHeroDriveway },
    { title: 'Commercial Buildings', desc: 'Shopping malls, office plazas, IT parks, and retail complex walking corridors.', icon: Building2, image: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=800&q=80' },
    { title: 'Industrial Projects', desc: 'Factory floors, logistics yards, heavy freight loading docks, and container terminals.', icon: Warehouse, image: imgPaverVariety },
    { title: 'Schools & Colleges', desc: 'Campus assembly grounds, sports tracks, inner campus roads, and school walkways.', icon: GraduationCap, image: 'https://images.unsplash.com/photo-1541888946425-d0fbb186a5b3?auto=format&fit=crop&w=800&q=80' },
    { title: 'Government Projects', desc: 'Municipal footpaths, highway kerb medians, public park trails, and bus stands.', icon: Landmark, image: 'https://images.unsplash.com/photo-1584467735815-f778f274e296?auto=format&fit=crop&w=800&q=80' },
    { title: 'Parks & Gardens', desc: 'Eco-friendly grass paver trails, jogging tracks, botanical gardens, and public fountains.', icon: Trees, image: imgGrassPavers },
    { title: 'Hotels & Resorts', desc: 'Luxury resort pathways, open dining terraces, pool decks, and valet entry drives.', icon: Hotel, image: 'https://images.unsplash.com/photo-1590086782792-42dd235c149d?auto=format&fit=crop&w=800&q=80' },
    { title: 'Hospitals & Medical Centers', desc: 'Emergency ambulance driveways, visitor parking lots, and anti-slip ramp access.', icon: Hospital, image: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=800&q=80' },
  ];

  const applications = [
    'Driveways', 'Parking Areas', 'Garden Paths', 'Footpaths', 'Factory Flooring',
    'Petrol Pumps', 'Warehouses', 'Villas', 'Public Parks', 'Landscapes',
    'Farmhouses', 'Courtyards', 'Shopping Malls', 'Roof Terraces', 'Container Terminals'
  ];

  return (
    <section id="industries" className="py-20 bg-slate-950 text-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-semibold mb-3">
            <Building2 className="w-3.5 h-3.5" /> Diverse Sector Expertise
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-white">
            Industries We Serve & <span className="text-amber-400">Applications</span>
          </h2>
          <p className="mt-3 text-slate-300 text-base sm:text-lg">
            Our concrete paver blocks and interlocking tiles cater to high-traffic commercial zones as well as decorative residential landscapes.
          </p>

          {/* Toggle Tab */}
          <div className="inline-flex p-1.5 bg-slate-900 rounded-2xl border border-slate-800 mt-8">
            <button
              onClick={() => setActiveTab('industries')}
              className={`px-6 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                activeTab === 'industries'
                  ? 'bg-amber-500 text-slate-950 shadow-md'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Industries We Serve
            </button>
            <button
              onClick={() => setActiveTab('applications')}
              className={`px-6 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                activeTab === 'applications'
                  ? 'bg-amber-500 text-slate-950 shadow-md'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Popular Applications
            </button>
          </div>
        </div>

        {activeTab === 'industries' ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {industries.map((ind, idx) => {
              const IconComp = ind.icon;
              return (
                <div
                  key={idx}
                  className="bg-slate-900 rounded-2xl border border-slate-800 hover:border-amber-500/40 transition-all overflow-hidden group flex flex-col justify-between"
                >
                  <div className="h-36 relative overflow-hidden bg-slate-950">
                    <img
                      src={ind.image}
                      alt={ind.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent opacity-80" />
                    <div className="absolute top-3 left-3 w-9 h-9 rounded-xl bg-slate-900/90 text-amber-400 flex items-center justify-center border border-slate-800">
                      <IconComp className="w-4 h-4" />
                    </div>
                  </div>

                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="font-bold text-white text-base group-hover:text-amber-400 transition-colors">
                        {ind.title}
                      </h3>
                      <p className="text-slate-300 text-xs mt-2 leading-relaxed">
                        {ind.desc}
                      </p>
                    </div>

                    <div className="mt-4 pt-3 border-t border-slate-800 text-[11px] text-amber-400 font-semibold flex items-center gap-1">
                      <ShieldCheck className="w-3.5 h-3.5" /> Custom Specs Available
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="bg-slate-900 p-8 rounded-3xl border border-slate-800 max-w-4xl mx-auto">
            <h3 className="text-xl font-bold text-amber-400 mb-6 text-center">
              Widely Recommended For Every Paving Need:
            </h3>
            <div className="flex flex-wrap justify-center gap-3">
              {applications.map((app, i) => (
                <span
                  key={i}
                  className="bg-slate-950 text-slate-200 text-sm font-semibold px-4 py-2.5 rounded-xl border border-slate-800 hover:border-amber-500/50 hover:text-amber-400 transition-all cursor-default"
                >
                  ✔ {app}
                </span>
              ))}
            </div>
          </div>
        )}

      </div>
    </section>
  );
};

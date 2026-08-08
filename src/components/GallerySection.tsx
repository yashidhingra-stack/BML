import React, { useState } from 'react';
import { galleryData } from '../data/gallery';
import { GalleryItem } from '../types';
import { Camera, MapPin, X, ZoomIn, Layers } from 'lucide-react';

export const GallerySection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [selectedImage, setSelectedImage] = useState<GalleryItem | null>(null);

  const filterTabs = [
    { id: 'all', label: 'All Showcase' },
    { id: 'manufacturing', label: 'Manufacturing Unit' },
    { id: 'finished', label: 'Finished Products' },
    { id: 'ongoing', label: 'Ongoing Projects' },
    { id: 'residential', label: 'Residential' },
    { id: 'commercial', label: 'Commercial' },
    { id: 'industrial', label: 'Industrial' },
  ];

  const filteredGallery = galleryData.filter((item) => {
    if (activeCategory === 'all') return true;
    return item.category === activeCategory;
  });

  return (
    <section id="gallery" className="py-20 bg-slate-900 text-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-semibold mb-3">
            <Camera className="w-3.5 h-3.5" /> Project Showcase
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-white">
            Our Project <span className="text-amber-400">Gallery</span>
          </h2>
          <p className="mt-3 text-slate-300 text-base sm:text-lg">
            Explore our manufacturing plant, finished product batches, and completed installation sites across residential, commercial, and industrial sectors.
          </p>

          {/* Filter Tabs */}
          <div className="flex items-center justify-center gap-2 overflow-x-auto pb-2 mt-8 scrollbar-none">
            {filterTabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveCategory(tab.id)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap transition-all ${
                  activeCategory === tab.id
                    ? 'bg-amber-500 text-slate-950 shadow-md'
                    : 'bg-slate-950 text-slate-300 hover:bg-slate-800'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Gallery Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredGallery.map((item) => (
            <div
              key={item.id}
              onClick={() => setSelectedImage(item)}
              className="group relative h-64 rounded-2xl overflow-hidden bg-slate-950 border border-slate-800 cursor-pointer hover:border-amber-500/50 transition-all shadow-lg"
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />

              {/* Hover Zoom Icon */}
              <div className="absolute top-3 right-3 w-8 h-8 rounded-full bg-slate-900/80 text-amber-400 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <ZoomIn className="w-4 h-4" />
              </div>

              {/* Bottom Info Overlay */}
              <div className="absolute bottom-3 left-3 right-3 text-left">
                <div className="text-[10px] font-bold text-amber-400 uppercase tracking-wider">
                  {item.categoryLabel}
                </div>
                <h3 className="text-sm font-bold text-white line-clamp-1">{item.title}</h3>
                {item.location && (
                  <div className="flex items-center gap-1 text-[11px] text-slate-300 mt-1">
                    <MapPin className="w-3 h-3 text-amber-400" />
                    <span>{item.location}</span>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Lightbox Image Modal */}
      {selectedImage && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/90 backdrop-blur-md">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-3xl w-full p-6 relative shadow-2xl text-white">
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute top-4 right-4 w-9 h-9 rounded-full bg-slate-800 text-slate-300 flex items-center justify-center hover:bg-slate-700"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="rounded-2xl overflow-hidden max-h-[60vh] mb-4 border border-slate-800">
              <img
                src={selectedImage.image}
                alt={selectedImage.title}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>

            <div className="space-y-2">
              <span className="bg-amber-500/20 text-amber-400 text-xs font-bold px-3 py-1 rounded-lg border border-amber-500/30">
                {selectedImage.categoryLabel}
              </span>
              <h3 className="text-2xl font-bold text-white">{selectedImage.title}</h3>
              {selectedImage.location && (
                <div className="flex items-center gap-1.5 text-xs text-amber-400 font-semibold">
                  <MapPin className="w-3.5 h-3.5" /> {selectedImage.location}
                </div>
              )}
              <p className="text-slate-300 text-sm leading-relaxed pt-2">
                {selectedImage.description}
              </p>
            </div>
          </div>
        </div>
      )}

    </section>
  );
};

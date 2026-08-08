import React, { useState, useMemo } from 'react';
import { productsData } from '../data/products';
import { Product } from '../types';
import { Search, Filter, Layers, Check, ArrowRight, ShieldCheck, Sparkles, X, ChevronRight, Calculator, ExternalLink } from 'lucide-react';

interface ProductCatalogProps {
  onOpenQuoteModal: (productName?: string) => void;
  onOpenCalculator: (product?: Product) => void;
  onOpenVisualizer: () => void;
}

export const ProductCatalog: React.FC<ProductCatalogProps> = ({
  onOpenQuoteModal,
  onOpenCalculator,
  onOpenVisualizer,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeModalProduct, setActiveModalProduct] = useState<Product | null>(null);

  const categories = [
    { id: 'all', label: 'All Products' },
    { id: 'paver', label: 'Paver Blocks' },
    { id: 'interlock', label: 'Interlocking Tiles' },
    { id: 'cemented', label: 'Cemented Tiles' },
    { id: 'concrete-blocks', label: 'Concrete Blocks' },
    { id: 'kerb-stones', label: 'Kerb Stones' },
    { id: 'grass-pavers', label: 'Grass Pavers' },
  ];

  const filteredProducts = useMemo(() => {
    return productsData.filter((product) => {
      const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
      const matchesSearch =
        product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.shortDesc.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.applications.some((app) => app.toLowerCase().includes(searchQuery.toLowerCase())) ||
        product.shapes.some((s) => s.toLowerCase().includes(searchQuery.toLowerCase()));

      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  return (
    <section id="products" className="py-20 bg-slate-100 text-slate-900 border-b-[3px] border-slate-900 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Title */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-slate-900 text-white font-mono text-[11px] font-bold uppercase tracking-widest border border-slate-900 mb-3 shadow-[2px_2px_0px_0px_rgba(234,88,12,1)]">
            <Layers className="w-3.5 h-3.5 text-orange-500" /> BML Manufacturing Spectrum
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black uppercase tracking-tight text-slate-900">
            Our Premium <span className="text-orange-600">Product Lineup</span>
          </h2>
          <p className="mt-3 text-slate-600 text-base sm:text-lg font-medium">
            Engineered for high load-bearing capacity, anti-skid safety, and long-lasting elegance across residential, commercial, industrial, and infrastructure applications.
          </p>
        </div>

        {/* Filter Bar & Search */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-10 bg-white p-4 border-[3px] border-slate-900 shadow-[4px_4px_0px_0px_rgba(15,23,42,1)]">
          
          {/* Category Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 scrollbar-none font-mono">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-4 py-2 text-xs font-black uppercase tracking-wider whitespace-nowrap transition-colors border-2 border-slate-900 cursor-pointer ${
                  selectedCategory === cat.id
                    ? 'bg-orange-600 text-white shadow-[2px_2px_0px_0px_rgba(15,23,42,1)]'
                    : 'bg-slate-50 text-slate-900 hover:bg-slate-900 hover:text-white'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Search Input */}
          <div className="relative w-full md:w-72">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
            <input
              type="text"
              placeholder="Search products, applications..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-slate-50 border-2 border-slate-900 pl-10 pr-4 py-2 text-xs font-medium text-slate-900 placeholder-slate-500 focus:outline-none focus:border-orange-600"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-900 text-xs font-bold"
              >
                Clear
              </button>
            )}
          </div>

        </div>

        {/* Product Cards Grid */}
        {filteredProducts.length === 0 ? (
          <div className="text-center py-16 bg-white border-[3px] border-slate-900 shadow-[4px_4px_0px_0px_rgba(15,23,42,1)]">
            <p className="text-slate-600 text-base font-medium">No products found matching "{searchQuery}".</p>
            <button
              onClick={() => {
                setSelectedCategory('all');
                setSearchQuery('');
              }}
              className="mt-4 text-orange-600 font-mono text-xs font-black uppercase underline hover:text-slate-900"
            >
              Reset All Filters
            </button>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProducts.map((product, idx) => (
              <div
                key={product.id}
                className="bg-white border-[3px] border-slate-900 shadow-[6px_6px_0px_0px_rgba(15,23,42,1)] hover:shadow-[10px_10px_0px_0px_rgba(234,88,12,1)] transition-all duration-300 flex flex-col group overflow-hidden"
              >
                {/* Product Image Header */}
                <div className="relative h-56 bg-slate-950 border-b-[3px] border-slate-900 overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-90"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-80" />
                  
                  {/* Category Badge & Series Number */}
                  <div className="absolute top-3 left-3 bg-slate-900 text-white font-mono text-[10px] font-black uppercase tracking-widest px-2.5 py-1 border border-slate-900">
                    0{idx + 1} / {product.categoryLabel}
                  </div>

                  {product.isPopular && (
                    <div className="absolute top-3 right-3 bg-orange-600 text-white text-[10px] font-black font-mono uppercase tracking-widest px-2.5 py-1 border border-slate-900 shadow-sm flex items-center gap-1">
                      <Sparkles className="w-3 h-3" /> Popular Choice
                    </div>
                  )}

                  <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-xs text-slate-300 font-mono">
                    <span className="bg-slate-900/95 px-2.5 py-1 border border-slate-700 text-orange-400 font-bold text-[11px]">
                      Strength: {product.compressiveStrength}
                    </span>
                  </div>
                </div>

                {/* Body Content */}
                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div>
                    <h3 className="text-xl font-black uppercase text-slate-900 tracking-tight group-hover:text-orange-600 transition-colors">
                      {product.name}
                    </h3>
                    <p className="text-slate-600 text-xs sm:text-sm mt-2 line-clamp-2 font-medium">
                      {product.shortDesc}
                    </p>

                    {/* Quick Specs List */}
                    <div className="mt-4 space-y-2 text-xs font-mono text-slate-800">
                      <div className="flex justify-between border-b border-slate-200 pb-1.5">
                        <span className="text-slate-500 uppercase">Load Capacity:</span>
                        <span className="font-bold text-orange-600">{product.loadCapacity}</span>
                      </div>
                      <div className="flex justify-between border-b border-slate-200 pb-1.5">
                        <span className="text-slate-500 uppercase">Thickness:</span>
                        <span className="font-bold text-slate-900">{product.thicknessOptions.join(', ')}</span>
                      </div>
                      <div className="flex justify-between pb-1">
                        <span className="text-slate-500 uppercase">Dimensions:</span>
                        <span className="font-bold text-slate-900">{product.dimensions}</span>
                      </div>
                    </div>

                    {/* Features List */}
                    <div className="mt-4 pt-3 border-t-2 border-slate-900">
                      <div className="text-[11px] font-mono font-bold text-slate-900 uppercase tracking-widest mb-2">Key Features:</div>
                      <div className="space-y-1">
                        {product.features.slice(0, 3).map((feat, fidx) => (
                          <div key={fidx} className="flex items-center gap-2 text-xs text-slate-700 font-medium">
                            <Check className="w-3.5 h-3.5 text-orange-600 shrink-0 stroke-[3]" />
                            <span>{feat}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Card Actions */}
                  <div className="pt-4 border-t-2 border-slate-900 space-y-2 font-mono">
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        onClick={() => setActiveModalProduct(product)}
                        className="w-full bg-slate-100 hover:bg-slate-900 hover:text-white text-slate-900 text-[11px] font-black uppercase tracking-wider py-2.5 border-2 border-slate-900 transition-colors flex items-center justify-center gap-1 cursor-pointer"
                      >
                        Specs
                        <ChevronRight className="w-3.5 h-3.5" />
                      </button>

                      <button
                        onClick={() => onOpenCalculator(product)}
                        className="w-full bg-slate-900 hover:bg-orange-600 text-white text-[11px] font-black uppercase tracking-wider py-2.5 border-2 border-slate-900 transition-colors flex items-center justify-center gap-1 cursor-pointer"
                      >
                        <Calculator className="w-3.5 h-3.5 text-orange-500" />
                        Calc
                      </button>
                    </div>

                    <button
                      onClick={() => onOpenQuoteModal(product.name)}
                      className="w-full bg-orange-600 hover:bg-slate-900 text-white font-black text-xs uppercase tracking-widest py-3 border-2 border-slate-900 transition-colors flex items-center justify-center gap-1.5 cursor-pointer shadow-[2px_2px_0px_0px_rgba(15,23,42,1)]"
                    >
                      Request Quote
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>

                </div>
              </div>
            ))}
          </div>
        )}

      </div>

      {/* Product Specification Modal */}
      {activeModalProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md overflow-y-auto">
          <div className="bg-white border-[3px] border-slate-900 max-w-2xl w-full p-6 sm:p-8 relative shadow-[8px_8px_0px_0px_rgba(15,23,42,1)] my-8 text-slate-900 max-h-[90vh] overflow-y-auto">
            
            <button
              onClick={() => setActiveModalProduct(null)}
              className="absolute top-5 right-5 w-9 h-9 border-2 border-slate-900 bg-slate-100 text-slate-900 flex items-center justify-center hover:bg-slate-900 hover:text-white transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="inline-flex items-center gap-2 px-3 py-1 bg-slate-900 text-white font-mono text-[11px] font-bold uppercase tracking-widest border border-slate-900 mb-2">
              <ShieldCheck className="w-4 h-4 text-orange-500" /> BML Technical Datasheet
            </div>

            <h3 className="text-2xl sm:text-3xl font-black uppercase text-slate-900">{activeModalProduct.name}</h3>
            <p className="text-slate-600 text-xs sm:text-sm mt-2 font-medium">{activeModalProduct.fullDesc}</p>

            <div className="mt-6 border-2 border-slate-900 h-56 bg-slate-950 overflow-hidden">
              <img
                src={activeModalProduct.image}
                alt={activeModalProduct.name}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>

            <div className="mt-6 grid sm:grid-cols-2 gap-4 text-xs font-mono">
              <div className="bg-slate-50 p-4 border-2 border-slate-900">
                <div className="text-slate-500 uppercase font-bold mb-1">Compressive Grade</div>
                <div className="text-orange-600 text-base font-black">{activeModalProduct.compressiveStrength}</div>
              </div>
              <div className="bg-slate-50 p-4 border-2 border-slate-900">
                <div className="text-slate-500 uppercase font-bold mb-1">Load Capacity</div>
                <div className="text-orange-600 text-base font-black">{activeModalProduct.loadCapacity}</div>
              </div>
              <div className="bg-slate-50 p-4 border-2 border-slate-900">
                <div className="text-slate-500 uppercase font-bold mb-1">Thickness Options</div>
                <div className="text-slate-900 font-bold">{activeModalProduct.thicknessOptions.join(', ')}</div>
              </div>
              <div className="bg-slate-50 p-4 border-2 border-slate-900">
                <div className="text-slate-500 uppercase font-bold mb-1">Dimensions & Weight</div>
                <div className="text-slate-900 font-bold">{activeModalProduct.dimensions} | {activeModalProduct.weightPerBlock}</div>
              </div>
            </div>

            <div className="mt-6">
              <div className="text-xs font-mono font-bold uppercase tracking-wider text-slate-900 mb-2">Suitable Applications:</div>
              <div className="flex flex-wrap gap-2">
                {activeModalProduct.applications.map((app, i) => (
                  <span key={i} className="bg-slate-100 text-slate-900 text-xs font-mono font-bold px-3 py-1 border border-slate-900">
                    {app}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-6">
              <div className="text-xs font-mono font-bold uppercase tracking-wider text-slate-900 mb-2">Available Colors:</div>
              <div className="flex flex-wrap gap-2">
                {activeModalProduct.colors.map((color, i) => (
                  <span key={i} className="bg-orange-50 text-orange-600 text-xs font-mono font-bold px-3 py-1 border border-orange-300">
                    {color}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-8 pt-6 border-t-2 border-slate-900 flex flex-wrap sm:flex-nowrap gap-3 font-mono">
              <button
                onClick={() => {
                  const name = activeModalProduct.name;
                  setActiveModalProduct(null);
                  onOpenQuoteModal(name);
                }}
                className="w-full bg-orange-600 hover:bg-slate-900 text-white font-black uppercase tracking-wider py-3.5 border-2 border-slate-900 transition-colors flex items-center justify-center gap-2 text-xs cursor-pointer shadow-[3px_3px_0px_0px_rgba(15,23,42,1)]"
              >
                Request Custom Bulk Quote
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={() => {
                  const p = activeModalProduct;
                  setActiveModalProduct(null);
                  onOpenCalculator(p);
                }}
                className="w-full sm:w-auto bg-slate-900 hover:bg-orange-600 text-white text-xs font-black uppercase tracking-wider px-5 py-3.5 border-2 border-slate-900 transition-colors flex items-center justify-center gap-2 cursor-pointer"
              >
                <Calculator className="w-4 h-4 text-orange-500" />
                Tile Calculator
              </button>
            </div>

          </div>
        </div>
      )}

    </section>
  );
};

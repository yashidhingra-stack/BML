import React, { useState, useMemo } from 'react';
import { Calculator, ArrowRight, ShieldAlert, Sparkles, Layers, RefreshCw } from 'lucide-react';
import { productsData } from '../data/products';
import { Product } from '../types';

interface TileCalculatorProps {
  onOpenQuoteWithEstimate: (estimate: {
    productName: string;
    areaSqFt: number;
    totalTiles: number;
    thickness: string;
    weightTons: number;
  }) => void;
  initialProduct?: Product | null;
}

export const TileCalculator: React.FC<TileCalculatorProps> = ({
  onOpenQuoteWithEstimate,
  initialProduct,
}) => {
  const [unit, setUnit] = useState<'ft' | 'm'>('ft');
  const [length, setLength] = useState<number>(30);
  const [width, setWidth] = useState<number>(20);
  const [selectedProductId, setSelectedProductId] = useState<string>(
    initialProduct ? initialProduct.id : 'zigzag-pavers'
  );
  const [selectedThickness, setSelectedThickness] = useState<string>('80 mm (Heavy Traffic)');
  const [wasteMargin, setWasteMargin] = useState<number>(5); // 5% default

  const selectedProduct = useMemo(() => {
    return productsData.find((p) => p.id === selectedProductId) || productsData[0];
  }, [selectedProductId]);

  // Calculate area in Sq Ft
  const areaSqFt = useMemo(() => {
    if (unit === 'm') {
      const lengthFt = length * 3.28084;
      const widthFt = width * 3.28084;
      return Math.round(lengthFt * widthFt);
    }
    return Math.round(length * width);
  }, [unit, length, width]);

  // Compute total tiles needed
  const calculation = useMemo(() => {
    const rawTiles = areaSqFt * (selectedProduct.coveragePerSqFt || 3.8);
    const tilesWithWaste = Math.ceil(rawTiles * (1 + wasteMargin / 100));
    
    // Estimate weight: approx 4kg per block on average
    const totalWeightKg = tilesWithWaste * 4.2;
    const weightTons = (totalWeightKg / 1000).toFixed(2);

    return {
      tilesWithWaste,
      rawTiles: Math.ceil(rawTiles),
      weightTons: parseFloat(weightTons),
    };
  }, [areaSqFt, selectedProduct, wasteMargin]);

  return (
    <section id="calculator" className="py-20 bg-slate-100 text-slate-900 border-b-[3px] border-slate-900 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-slate-900 text-white font-mono text-[11px] font-bold uppercase tracking-widest border border-slate-900 mb-3 shadow-[2px_2px_0px_0px_rgba(234,88,12,1)]">
            <Calculator className="w-3.5 h-3.5 text-orange-500" /> Instant Quantity Estimator
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black uppercase tracking-tight text-slate-900">
            Tile & Paver <span className="text-orange-600">Area Calculator</span>
          </h2>
          <p className="mt-3 text-slate-600 text-base sm:text-lg font-medium">
            Enter your site dimensions to instantly estimate the number of paver blocks, total tonnage, and material budget required.
          </p>
        </div>

        {/* Calculator Main Box */}
        <div className="grid lg:grid-cols-12 gap-8 bg-white border-[3px] border-slate-900 p-6 sm:p-8 shadow-[8px_8px_0px_0px_rgba(15,23,42,1)]">
          
          {/* Inputs Column */}
          <div className="lg:col-span-7 space-y-6 font-mono">
            
            {/* Product Selector */}
            <div>
              <label className="text-xs font-bold text-slate-900 uppercase tracking-widest block mb-2">
                Select BML Product Type
              </label>
              <select
                value={selectedProductId}
                onChange={(e) => setSelectedProductId(e.target.value)}
                className="w-full bg-slate-50 border-2 border-slate-900 px-4 py-3 text-xs text-slate-900 font-bold focus:outline-none focus:border-orange-600"
              >
                {productsData.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.name} ({p.categoryLabel})
                  </option>
                ))}
              </select>
            </div>

            {/* Thickness Selector */}
            <div>
              <label className="text-xs font-bold text-slate-900 uppercase tracking-widest block mb-2">
                Thickness / Load Grade
              </label>
              <div className="grid sm:grid-cols-3 gap-2">
                {selectedProduct.thicknessOptions.map((th) => (
                  <button
                    key={th}
                    onClick={() => setSelectedThickness(th)}
                    className={`p-3 border-2 border-slate-900 text-xs font-bold uppercase text-center transition-colors cursor-pointer ${
                      selectedThickness === th
                        ? 'bg-orange-600 text-white shadow-[2px_2px_0px_0px_rgba(15,23,42,1)]'
                        : 'bg-slate-50 text-slate-900 hover:bg-slate-900 hover:text-white'
                    }`}
                  >
                    {th}
                  </button>
                ))}
              </div>
            </div>

            {/* Dimension Inputs */}
            <div className="space-y-3 pt-2">
              <div className="flex items-center justify-between">
                <label className="text-xs font-bold text-slate-900 uppercase tracking-widest">
                  Site Dimensions
                </label>
                <div className="flex bg-slate-100 border-2 border-slate-900 p-0.5 text-xs font-bold">
                  <button
                    onClick={() => setUnit('ft')}
                    className={`px-3 py-1 uppercase cursor-pointer ${
                      unit === 'ft' ? 'bg-slate-900 text-white' : 'text-slate-900'
                    }`}
                  >
                    Feet (ft)
                  </button>
                  <button
                    onClick={() => setUnit('m')}
                    className={`px-3 py-1 uppercase cursor-pointer ${
                      unit === 'm' ? 'bg-slate-900 text-white' : 'text-slate-900'
                    }`}
                  >
                    Meters (m)
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <span className="text-xs text-slate-600 font-bold uppercase block mb-1">
                    Length ({unit === 'ft' ? 'Feet' : 'Meters'}):
                  </span>
                  <input
                    type="number"
                    min="1"
                    value={length}
                    onChange={(e) => setLength(Math.max(1, parseFloat(e.target.value) || 1))}
                    className="w-full bg-slate-50 border-2 border-slate-900 px-4 py-3 text-lg font-black text-orange-600 focus:outline-none focus:border-orange-600"
                  />
                </div>

                <div>
                  <span className="text-xs text-slate-600 font-bold uppercase block mb-1">
                    Width ({unit === 'ft' ? 'Feet' : 'Meters'}):
                  </span>
                  <input
                    type="number"
                    min="1"
                    value={width}
                    onChange={(e) => setWidth(Math.max(1, parseFloat(e.target.value) || 1))}
                    className="w-full bg-slate-50 border-2 border-slate-900 px-4 py-3 text-lg font-black text-orange-600 focus:outline-none focus:border-orange-600"
                  />
                </div>
              </div>
            </div>

            {/* Waste Margin */}
            <div>
              <div className="flex justify-between items-center text-xs font-bold uppercase mb-1">
                <span className="text-slate-900">Cutting / Wastage Margin:</span>
                <span className="text-orange-600">{wasteMargin}%</span>
              </div>
              <input
                type="range"
                min="0"
                max="15"
                step="1"
                value={wasteMargin}
                onChange={(e) => setWasteMargin(parseInt(e.target.value))}
                className="w-full accent-orange-600 bg-slate-200 rounded-none cursor-pointer h-2"
              />
              <p className="text-[11px] text-slate-500 mt-1 font-sans">
                Recommended 5% for straight driveways, 10% for curved pathways requiring border cutting.
              </p>
            </div>

          </div>

          {/* Results Summary Box */}
          <div className="lg:col-span-5 bg-slate-900 text-white p-6 border-2 border-slate-900 flex flex-col justify-between space-y-6 font-mono">
            
            <div className="space-y-4">
              <div className="text-xs font-bold text-orange-500 uppercase tracking-widest flex items-center gap-1.5">
                <Sparkles className="w-4 h-4" /> BML Material Estimation
              </div>

              {/* Area Card */}
              <div className="bg-slate-950 p-4 border border-slate-800">
                <div className="text-xs text-slate-400 uppercase">Total Coverage Area</div>
                <div className="text-3xl font-black text-white mt-1">
                  {areaSqFt.toLocaleString()} <span className="text-sm font-bold text-orange-500">SQ. FT.</span>
                </div>
              </div>

              {/* Tiles Required Card */}
              <div className="bg-slate-950 p-5 border-2 border-orange-500">
                <div className="text-xs font-bold text-orange-400 uppercase">Total Blocks Needed (w/ {wasteMargin}% Wastage)</div>
                <div className="text-4xl font-black text-orange-500 mt-1">
                  {calculation.tilesWithWaste.toLocaleString()} <span className="text-lg text-white font-bold">TILES</span>
                </div>
                <div className="text-[11px] text-slate-400 mt-2">
                  (Exact raw requirement: {calculation.rawTiles.toLocaleString()} tiles)
                </div>
              </div>

              {/* Tonnage Estimate */}
              <div className="grid grid-cols-2 gap-3 text-xs">
                <div className="bg-slate-950 p-3 border border-slate-800">
                  <div className="text-slate-400 uppercase">Approx Tonnage</div>
                  <div className="text-base font-bold text-white mt-0.5">~{calculation.weightTons} Tons</div>
                </div>
                <div className="bg-slate-950 p-3 border border-slate-800">
                  <div className="text-slate-400 uppercase">Product Grade</div>
                  <div className="text-xs font-bold text-orange-400 line-clamp-1 mt-0.5">{selectedProduct.name}</div>
                </div>
              </div>

            </div>

            {/* Quotation CTA */}
            <div className="pt-4 border-t border-slate-800 space-y-3">
              <button
                onClick={() =>
                  onOpenQuoteWithEstimate({
                    productName: selectedProduct.name,
                    areaSqFt,
                    totalTiles: calculation.tilesWithWaste,
                    thickness: selectedThickness,
                    weightTons: calculation.weightTons,
                  })
                }
                className="w-full bg-orange-600 hover:bg-slate-800 text-white font-black uppercase text-xs tracking-widest py-4 border-2 border-slate-900 transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-[3px_3px_0px_0px_rgba(15,23,42,1)]"
              >
                Request Quotation For Estimate
                <ArrowRight className="w-4 h-4" />
              </button>

              <div className="text-[10px] text-slate-400 text-center uppercase">
                *Final quotation includes exact factory direct discount, transport freight, and tax breakup.
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};

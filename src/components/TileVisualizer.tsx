import React, { useState } from 'react';
import { Sparkles, Palette, Layers, RotateCcw, ArrowRight, Download, Check, LayoutGrid } from 'lucide-react';

interface TileVisualizerProps {
  onOpenQuoteModal: (patternSummary?: string) => void;
}

export const TileVisualizer: React.FC<TileVisualizerProps> = ({ onOpenQuoteModal }) => {
  const [patternType, setPatternType] = useState<'zigzag' | 'ishape' | 'hexagonal' | 'uniwave' | 'grass' | 'chequered'>('zigzag');
  const [primaryColor, setPrimaryColor] = useState<string>('#B9381E'); // Terracotta Red
  const [secondaryColor, setSecondaryColor] = useState<string>('#2D3748'); // Charcoal
  const [colorMode, setColorMode] = useState<'solid' | 'alternate' | 'border' | 'random'>('alternate');
  const [showKerbBorder, setShowKerbBorder] = useState<boolean>(true);
  const [backgroundScene, setBackgroundScene] = useState<'driveway' | 'garden' | 'parking'>('driveway');

  const colorOptions = [
    { name: 'Terracotta Red', hex: '#B9381E' },
    { name: 'Charcoal Grey', hex: '#2D3748' },
    { name: 'Golden Yellow', hex: '#E5A93C' },
    { name: 'Natural Concrete', hex: '#8C98A6' },
    { name: 'Emerald Green', hex: '#2F855A' },
  ];

  const patterns = [
    { id: 'zigzag', name: 'Zigzag Interlock', desc: 'Maximum interlock friction for heavy traffic' },
    { id: 'ishape', name: 'I-Shape Dumbbell', desc: 'Classic four-way locking layout' },
    { id: 'hexagonal', name: 'Hexagonal Honeycomb', desc: 'Decorative geometric aesthetic' },
    { id: 'uniwave', name: 'Uni-Wave Paver', desc: 'Low noise continuous wave edge' },
    { id: 'grass', name: 'Grass Grid Paver', desc: '50% green lawn infiltration matrix' },
    { id: 'chequered', name: 'Chequered Cement Tile', desc: 'Anti-slip square tread blocks' },
  ];

  // Helper to determine block fill color based on position
  const getBlockColor = (row: number, col: number) => {
    if (colorMode === 'solid') return primaryColor;
    if (colorMode === 'alternate') {
      return (row + col) % 2 === 0 ? primaryColor : secondaryColor;
    }
    if (colorMode === 'border') {
      if (row === 0 || row === 7 || col === 0 || col === 11) return secondaryColor;
      return primaryColor;
    }
    if (colorMode === 'random') {
      return (row * 3 + col * 7) % 5 === 0 ? secondaryColor : primaryColor;
    }
    return primaryColor;
  };

  return (
    <section id="visualizer" className="py-20 bg-white text-slate-900 border-b-[3px] border-slate-900 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-slate-900 text-white font-mono text-[11px] font-bold uppercase tracking-widest border border-slate-900 mb-3 shadow-[2px_2px_0px_0px_rgba(234,88,12,1)]">
            <Sparkles className="w-3.5 h-3.5 text-orange-500" /> Interactive 2D Simulator
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black uppercase tracking-tight text-slate-900">
            Interactive <span className="text-orange-600">Tile Pattern Simulator</span>
          </h2>
          <p className="mt-3 text-slate-600 text-base sm:text-lg font-medium">
            Test different paver shapes, dual-tone color combinations, and kerb stone borders before placing your order.
          </p>
        </div>

        {/* Visualizer Layout Grid */}
        <div className="grid lg:grid-cols-12 gap-8 items-start">
          
          {/* Controls Sidebar */}
          <div className="lg:col-span-5 bg-slate-50 p-6 border-[3px] border-slate-900 space-y-6 shadow-[6px_6px_0px_0px_rgba(15,23,42,1)]">
            
            {/* Pattern Selection */}
            <div>
              <label className="text-xs font-mono font-bold text-slate-900 uppercase tracking-widest block mb-3">
                1. Select Tile Pattern
              </label>
              <div className="grid grid-cols-2 gap-2">
                {patterns.map((p) => (
                  <button
                    key={p.id}
                    onClick={() => setPatternType(p.id as any)}
                    className={`p-3 border-2 border-slate-900 text-left transition-all cursor-pointer ${
                      patternType === p.id
                        ? 'bg-orange-600 text-white font-black shadow-[2px_2px_0px_0px_rgba(15,23,42,1)]'
                        : 'bg-white text-slate-900 hover:bg-slate-900 hover:text-white'
                    }`}
                  >
                    <div className="text-xs font-mono font-bold uppercase">{p.name}</div>
                    <div className="text-[10px] mt-0.5 line-clamp-1 opacity-80">{p.desc}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Color Palette Picker */}
            <div className="space-y-4 pt-4 border-t-2 border-slate-900">
              <label className="text-xs font-mono font-bold text-slate-900 uppercase tracking-widest block">
                2. Choose Colors
              </label>

              {/* Primary Color */}
              <div>
                <span className="text-xs font-mono font-bold text-slate-800 uppercase block mb-2">Primary Color:</span>
                <div className="flex items-center gap-2">
                  {colorOptions.map((c) => (
                    <button
                      key={c.hex}
                      onClick={() => setPrimaryColor(c.hex)}
                      title={c.name}
                      className={`w-9 h-9 border-2 border-slate-900 flex items-center justify-center cursor-pointer transition-transform ${
                        primaryColor === c.hex ? 'scale-110 shadow-[2px_2px_0px_0px_rgba(15,23,42,1)] ring-2 ring-orange-600' : 'hover:scale-105'
                      }`}
                      style={{ backgroundColor: c.hex }}
                    >
                      {primaryColor === c.hex && <Check className="w-4 h-4 text-white drop-shadow stroke-[3]" />}
                    </button>
                  ))}
                </div>
              </div>

              {/* Secondary Color */}
              <div>
                <span className="text-xs font-mono font-bold text-slate-800 uppercase block mb-2">Secondary Accent Color:</span>
                <div className="flex items-center gap-2">
                  {colorOptions.map((c) => (
                    <button
                      key={c.hex}
                      onClick={() => setSecondaryColor(c.hex)}
                      title={c.name}
                      className={`w-9 h-9 border-2 border-slate-900 flex items-center justify-center cursor-pointer transition-transform ${
                        secondaryColor === c.hex ? 'scale-110 shadow-[2px_2px_0px_0px_rgba(15,23,42,1)] ring-2 ring-orange-600' : 'hover:scale-105'
                      }`}
                      style={{ backgroundColor: c.hex }}
                    >
                      {secondaryColor === c.hex && <Check className="w-4 h-4 text-white drop-shadow stroke-[3]" />}
                    </button>
                  ))}
                </div>
              </div>

              {/* Color Combination Mode */}
              <div>
                <span className="text-xs font-mono font-bold text-slate-800 uppercase block mb-2">Color Distribution:</span>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    { id: 'alternate', label: 'Dual Checker' },
                    { id: 'solid', label: 'Solid Single' },
                    { id: 'border', label: 'Accent Frame' },
                    { id: 'random', label: 'Mosaic Scatter' },
                  ].map((m) => (
                    <button
                      key={m.id}
                      onClick={() => setColorMode(m.id as any)}
                      className={`px-3 py-2 text-xs font-mono font-bold uppercase border-2 border-slate-900 transition-colors cursor-pointer ${
                        colorMode === m.id
                          ? 'bg-slate-900 text-white shadow-[2px_2px_0px_0px_rgba(234,88,12,1)]'
                          : 'bg-white text-slate-900 hover:bg-slate-200'
                      }`}
                    >
                      {m.label}
                    </button>
                  ))}
                </div>
              </div>

            </div>

            {/* Extra Options */}
            <div className="space-y-3 pt-4 border-t-2 border-slate-900">
              <label className="text-xs font-mono font-bold text-slate-900 uppercase tracking-widest block">
                3. Site Settings
              </label>

              <div className="flex items-center justify-between bg-white p-3 border-2 border-slate-900">
                <span className="text-xs font-mono font-bold text-slate-900 uppercase">Kerb Stone Border:</span>
                <button
                  onClick={() => setShowKerbBorder(!showKerbBorder)}
                  className={`w-12 h-6 border-2 border-slate-900 p-0.5 transition-colors cursor-pointer ${
                    showKerbBorder ? 'bg-orange-600' : 'bg-slate-300'
                  }`}
                >
                  <div
                    className={`w-4 h-4 bg-slate-900 border border-slate-900 transition-transform ${
                      showKerbBorder ? 'translate-x-5' : 'translate-x-0'
                    }`}
                  />
                </button>
              </div>

              <div>
                <span className="text-xs font-mono font-bold text-slate-800 uppercase block mb-2">Context Scene:</span>
                <div className="grid grid-cols-3 gap-2 font-mono">
                  {[
                    { id: 'driveway', label: 'Driveway' },
                    { id: 'garden', label: 'Garden Path' },
                    { id: 'parking', label: 'Parking Lot' },
                  ].map((sc) => (
                    <button
                      key={sc.id}
                      onClick={() => setBackgroundScene(sc.id as any)}
                      className={`px-2 py-1.5 border-2 border-slate-900 text-[11px] font-bold uppercase text-center cursor-pointer ${
                        backgroundScene === sc.id
                          ? 'bg-orange-600 text-white'
                          : 'bg-white text-slate-900 hover:bg-slate-200'
                      }`}
                    >
                      {sc.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="pt-4 border-t-2 border-slate-900">
              <button
                onClick={() =>
                  onOpenQuoteModal(
                    `Custom ${patternType.toUpperCase()} Pattern (${colorMode.toUpperCase()} mode with ${primaryColor} and ${secondaryColor})`
                  )
                }
                className="w-full bg-orange-600 hover:bg-slate-900 text-white font-black uppercase text-xs tracking-widest py-4 border-2 border-slate-900 transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-[3px_3px_0px_0px_rgba(15,23,42,1)] font-mono"
              >
                Get Quote For This Design
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

          </div>

          {/* Pattern Preview Canvas Display */}
          <div className="lg:col-span-7 bg-slate-900 p-6 border-[3px] border-slate-900 shadow-[6px_6px_0px_0px_rgba(15,23,42,1)] space-y-4 text-white">
            
            <div className="flex items-center justify-between pb-3 border-b-2 border-slate-800">
              <div>
                <div className="text-xs font-mono font-bold text-orange-500 uppercase flex items-center gap-1.5 tracking-wider">
                  <LayoutGrid className="w-4 h-4" /> Simulation Preview
                </div>
                <div className="text-base font-black uppercase tracking-tight text-white mt-0.5">
                  {patternType} Grid ({colorMode} colorway)
                </div>
              </div>
              
              <div className="text-xs font-mono font-bold text-white bg-slate-800 px-3 py-1.5 border border-slate-700">
                12 x 8 Matrix
              </div>
            </div>

            {/* Simulated Canvas Surface */}
            <div
              className={`relative border-4 p-4 min-h-[380px] flex items-center justify-center transition-all ${
                showKerbBorder ? 'border-orange-500 bg-slate-950' : 'border-slate-800 bg-slate-950'
              }`}
            >
              {/* Context Background Texture Overlay */}
              {backgroundScene === 'garden' && (
                <div className="absolute inset-0 bg-emerald-950/20 pointer-events-none" />
              )}
              {backgroundScene === 'parking' && (
                <div className="absolute inset-0 bg-slate-950/40 pointer-events-none" />
              )}

              {/* Rendered Tile Matrix */}
              <div className="grid grid-cols-12 gap-1.5 w-full max-w-xl mx-auto py-2">
                {Array.from({ length: 8 }).map((_, rowIndex) => (
                  <React.Fragment key={rowIndex}>
                    {Array.from({ length: 12 }).map((_, colIndex) => {
                      const blockColor = getBlockColor(rowIndex, colIndex);

                      if (patternType === 'zigzag') {
                        return (
                          <div
                            key={colIndex}
                            className="h-9 border border-black/40 shadow-inner transform hover:scale-110 transition-all cursor-pointer"
                            style={{
                              backgroundColor: blockColor,
                              transform: (rowIndex + colIndex) % 2 === 0 ? 'skewY(4deg)' : 'skewY(-4deg)',
                            }}
                          />
                        );
                      }

                      if (patternType === 'ishape') {
                        return (
                          <div
                            key={colIndex}
                            className="h-9 border border-black/40 shadow-inner hover:scale-110 transition-transform cursor-pointer relative"
                            style={{ backgroundColor: blockColor }}
                          >
                            <div className="absolute inset-x-1 top-0 bottom-0 bg-black/10" />
                          </div>
                        );
                      }

                      if (patternType === 'hexagonal') {
                        return (
                          <div
                            key={colIndex}
                            className="h-9 border border-black/40 shadow-md hover:scale-110 transition-transform cursor-pointer"
                            style={{
                              backgroundColor: blockColor,
                              clipPath: 'polygon(25% 0%, 75% 0%, 100% 50%, 75% 100%, 25% 100%, 0% 50%)',
                            }}
                          />
                        );
                      }

                      if (patternType === 'grass') {
                        return (
                          <div
                            key={colIndex}
                            className="h-9 border border-black/50 p-1 flex items-center justify-center"
                            style={{ backgroundColor: blockColor }}
                          >
                            <div className="w-4 h-4 bg-emerald-600 border border-emerald-400" />
                          </div>
                        );
                      }

                      if (patternType === 'chequered') {
                        return (
                          <div
                            key={colIndex}
                            className="h-9 border border-black/40 grid grid-cols-2 grid-rows-2 p-0.5 gap-0.5"
                            style={{ backgroundColor: blockColor }}
                          >
                            <div className="bg-black/20" />
                            <div className="bg-white/10" />
                            <div className="bg-white/10" />
                            <div className="bg-black/20" />
                          </div>
                        );
                      }

                      // Default Uniwave
                      return (
                        <div
                          key={colIndex}
                          className="h-9 border border-black/40 shadow-sm hover:scale-110 transition-transform"
                          style={{ backgroundColor: blockColor }}
                        />
                      );
                    })}
                  </React.Fragment>
                ))}
              </div>

              {/* Kerbstone Border Label Overlay */}
              {showKerbBorder && (
                <div className="absolute bottom-2 right-2 bg-orange-600 text-white font-mono font-bold text-[10px] uppercase px-2.5 py-1 border border-slate-900 shadow">
                  Heavy Kerb Border Included
                </div>
              )}
            </div>

            {/* Specifications Summary Box */}
            <div className="bg-slate-950 p-4 border-2 border-slate-800 text-xs font-mono space-y-2">
              <div className="font-bold text-white flex items-center justify-between">
                <span className="uppercase">Simulator Specification:</span>
                <span className="text-orange-500 uppercase">Ready for Quotation</span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-slate-300">
                <div>Pattern: <strong className="text-white uppercase">{patternType}</strong></div>
                <div>Primary Color: <strong className="text-orange-500 uppercase">Configured</strong></div>
                <div>Accent Color: <strong className="text-orange-500 uppercase">Configured</strong></div>
                <div>Kerb Border: <strong className="text-white uppercase">{showKerbBorder ? 'Yes' : 'No'}</strong></div>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};

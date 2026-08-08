import React from 'react';
import { ArrowUp, Phone, Mail, MapPin, Globe, ShieldCheck, Heart } from 'lucide-react';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const keywords = [
    'BML Interlock Tiles', 'Bhagat Manohar Lal Tiles', 'Interlocking Tiles Manufacturer',
    'Paver Block Manufacturer', 'Cemented Tiles Supplier', 'Concrete Blocks Manufacturer',
    'Kerb Stone Supplier', 'Grass Pavers', 'Concrete Pavers', 'Landscaping Tiles',
    'Driveway Pavers', 'Garden Tiles', 'Industrial Paver Blocks', 'Construction Material Supplier',
    'Best Interlock Tiles in Punjab', 'Paver Blocks in Mohali', 'Cement Tiles Manufacturer',
    'Heavy Duty Paver Blocks', 'Outdoor Flooring Solutions', 'Premium Concrete Products'
  ];

  return (
    <footer className="bg-slate-900 text-slate-300 text-xs border-t-[3px] border-slate-900 relative pt-16 pb-24 lg:pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Main Footer Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          
          {/* Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-orange-600 border-2 border-slate-900 font-black text-xl text-white flex items-center justify-center tracking-tighter">
                BML
              </div>
              <div className="font-black text-lg text-white uppercase tracking-tight">
                BML (Bhagat Manohar Lal)
              </div>
            </div>

            <p className="text-slate-400 text-xs leading-relaxed max-w-sm font-medium">
              BML (Bhagat Manohar Lal) is a trusted manufacturer and supplier of premium interlocking tiles, cemented tiles, paver blocks, concrete blocks, kerbstones, and landscaping products. Quality products, competitive pricing, and timely delivery.
            </p>

            <div className="inline-flex items-center gap-2 px-3 py-1 bg-slate-800 text-orange-400 font-mono text-[11px] font-bold uppercase tracking-widest border border-slate-700">
              <ShieldCheck className="w-4 h-4 text-orange-500" /> ISO Quality Certified Plant
            </div>
          </div>

          {/* Quick Nav Links */}
          <div className="space-y-3">
            <h4 className="font-mono font-bold text-white text-xs uppercase tracking-widest text-orange-500">Navigation</h4>
            <ul className="space-y-2 text-slate-300 font-medium">
              <li><a href="#about" className="hover:text-orange-500 transition-colors">• About BML</a></li>
              <li><a href="#products" className="hover:text-orange-500 transition-colors">• Interlocking Tiles</a></li>
              <li><a href="#products" className="hover:text-orange-500 transition-colors">• Paver Blocks</a></li>
              <li><a href="#products" className="hover:text-orange-500 transition-colors">• Cemented Tiles</a></li>
              <li><a href="#visualizer" className="hover:text-orange-500 transition-colors">• Pattern Simulator</a></li>
              <li><a href="#calculator" className="hover:text-orange-500 transition-colors">• Tile Calculator</a></li>
              <li><a href="#gallery" className="hover:text-orange-500 transition-colors">• Project Gallery</a></li>
              <li><a href="#faq" className="hover:text-orange-500 transition-colors">• FAQ</a></li>
            </ul>
          </div>

          {/* Our Products */}
          <div className="space-y-3">
            <h4 className="font-mono font-bold text-white text-xs uppercase tracking-widest text-orange-500">Product Range</h4>
            <ul className="space-y-2 text-slate-300 font-medium">
              <li><span>• Zigzag Paver Blocks</span></li>
              <li><span>• I-Shape Paver Blocks</span></li>
              <li><span>• Hexagonal Tiles</span></li>
              <li><span>• Uni-Wave Pavers</span></li>
              <li><span>• Chequered Cement Tiles</span></li>
              <li><span>• Solid Concrete Blocks</span></li>
              <li><span>• Road Kerb Stones</span></li>
              <li><span>• Grass Grid Pavers</span></li>
            </ul>
          </div>

          {/* Contact Details */}
          <div className="space-y-3">
            <h4 className="font-mono font-bold text-white text-xs uppercase tracking-widest text-orange-500">Factory Office</h4>
            <div className="space-y-2.5 text-slate-300 font-medium">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-orange-500 shrink-0 mt-0.5" />
                <span>BML Factory Unit, GT Road Industrial Zone, Punjab, India</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-orange-500 shrink-0" />
                <a href="tel:+917355000078" className="hover:text-orange-400 font-mono font-bold text-white">+91 73550 00078</a>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-orange-500 shrink-0" />
                <a href="mailto:info@bmlindustry.com" className="hover:text-orange-400 font-mono">info@bmlindustry.com</a>
              </div>
              <div className="flex items-center gap-2">
                <Globe className="w-4 h-4 text-orange-500 shrink-0" />
                <span className="text-orange-400 font-mono font-bold">www.bmlindustry.com</span>
              </div>
            </div>
          </div>

        </div>

        {/* SEO Keywords Tag Cloud */}
        <div className="pt-8 border-t border-slate-800 space-y-3">
          <div className="text-[11px] font-mono font-bold text-slate-400 uppercase tracking-widest">
            Search Keywords Index:
          </div>
          <div className="flex flex-wrap gap-1.5 text-[10px] font-mono text-slate-400">
            {keywords.map((kw, i) => (
              <span key={i} className="bg-slate-950 px-2 py-0.5 border border-slate-800">
                {kw}
              </span>
            ))}
          </div>
        </div>

        {/* Copyright & Back to Top */}
        <div className="pt-8 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-slate-400 text-[11px] font-mono">
          <div>
            © {new Date().getFullYear()} <strong className="text-white">BML (Bhagat Manohar Lal)</strong>. Heavy Duty Interlock Tiles & Paver Block Manufacturer.
          </div>

          <button
            onClick={scrollToTop}
            className="flex items-center gap-1.5 text-white font-black uppercase tracking-wider bg-orange-600 hover:bg-slate-800 px-4 py-2 border border-slate-900 cursor-pointer transition-colors"
          >
            Back To Top <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>
    </footer>
  );
};

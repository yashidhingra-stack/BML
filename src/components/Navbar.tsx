import React, { useState } from 'react';
import { Phone, Mail, MapPin, Calculator, Layers, Sparkles, Menu, X, ArrowRight, ShieldCheck } from 'lucide-react';

interface NavbarProps {
  onOpenQuoteModal: (productType?: string) => void;
  onOpenCalculator: () => void;
  onOpenVisualizer: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  onOpenQuoteModal,
  onOpenCalculator,
  onOpenVisualizer,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-white text-slate-900 border-b-[3px] border-slate-900 shadow-lg">
      {/* Top Announcement Grid Bar */}
      <div className="bg-slate-900 text-white text-[11px] uppercase font-mono tracking-wider py-2 px-4 border-b-2 border-slate-800">
        <div className="max-w-7xl mx-auto flex flex-wrap justify-between items-center gap-2">
          <div className="flex items-center space-x-4">
            <span className="flex items-center gap-1.5 font-bold text-orange-500">
              <ShieldCheck className="w-3.5 h-3.5" /> ISO Quality Certified Plant
            </span>
            <span className="hidden sm:inline-block text-slate-600">|</span>
            <span className="hidden sm:inline-block text-slate-300 font-medium">Interlocking Tiles & Paver Blocks Manufacturer</span>
          </div>
          <div className="flex items-center space-x-4 font-bold">
            <a
              href="tel:+917355000078"
              className="flex items-center gap-1.5 text-orange-500 hover:text-orange-400 transition-colors"
            >
              <Phone className="w-3.5 h-3.5" /> Call: +91 73550 00078
            </a>
            <span className="text-slate-700">|</span>
            <a
              href="mailto:info@bmlindustry.com"
              className="hidden md:flex items-center gap-1.5 text-slate-300 hover:text-white transition-colors"
            >
              <Mail className="w-3.5 h-3.5" /> info@bmlindustry.com
            </a>
          </div>
        </div>
      </div>

      {/* Main Geometric Header Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Brand Logo & Title */}
          <div
            onClick={() => scrollToSection('hero')}
            className="flex items-center space-x-3 cursor-pointer group py-2"
          >
            <div className="w-12 h-12 bg-slate-900 text-white border-2 border-slate-900 flex items-center justify-center font-black text-2xl tracking-tighter group-hover:bg-orange-600 transition-colors">
              BML
            </div>
            <div>
              <div className="font-black text-xl tracking-tighter text-slate-900 uppercase group-hover:text-orange-600 transition-colors flex items-center gap-2">
                BML <span className="text-[10px] uppercase font-bold tracking-widest text-orange-600 bg-orange-50 px-2 py-0.5 border border-orange-200">Bhagat Manohar Lal</span>
              </div>
              <div className="text-[10px] uppercase font-mono font-bold tracking-wider text-slate-500">
                Interlock Tiles & Paver Blocks
              </div>
            </div>
          </div>

          {/* Desktop Nav Links */}
          <nav className="hidden lg:flex items-center space-x-6 text-xs uppercase font-black tracking-wider text-slate-800">
            <button
              onClick={() => scrollToSection('about')}
              className="hover:text-orange-600 transition-colors py-1"
            >
              About
            </button>
            <button
              onClick={() => scrollToSection('products')}
              className="hover:text-orange-600 transition-colors py-1"
            >
              Products
            </button>
            <button
              onClick={onOpenVisualizer}
              className="flex items-center gap-1 text-orange-600 hover:text-slate-900 transition-colors bg-orange-50 px-3 py-1.5 border border-orange-300 font-black"
            >
              <Sparkles className="w-3.5 h-3.5" />
              Pattern Simulator
            </button>
            <button
              onClick={onOpenCalculator}
              className="flex items-center gap-1 hover:text-orange-600 transition-colors py-1"
            >
              <Calculator className="w-3.5 h-3.5 text-orange-600" />
              Tile Calculator
            </button>
            <button
              onClick={() => scrollToSection('why-choose')}
              className="hover:text-orange-600 transition-colors py-1"
            >
              Why BML
            </button>
            <button
              onClick={() => scrollToSection('gallery')}
              className="hover:text-orange-600 transition-colors py-1"
            >
              Gallery
            </button>
            <button
              onClick={() => scrollToSection('faq')}
              className="hover:text-orange-600 transition-colors py-1"
            >
              FAQ
            </button>
            <button
              onClick={() => scrollToSection('contact')}
              className="hover:text-orange-600 transition-colors py-1"
            >
              Contact
            </button>
          </nav>

          {/* CTA Buttons */}
          <div className="hidden lg:flex items-center space-x-3">
            <button
              onClick={() => onOpenQuoteModal()}
              className="bg-slate-900 hover:bg-orange-600 text-white font-black text-xs uppercase tracking-widest px-5 py-3 border-2 border-slate-900 transition-colors flex items-center gap-2 cursor-pointer shadow-md"
            >
              Get Free Quote
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex lg:hidden items-center space-x-2">
            <button
              onClick={() => onOpenQuoteModal()}
              className="bg-orange-600 text-white font-black text-xs uppercase tracking-wider px-3 py-2 border border-slate-900"
            >
              Quote
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 border-2 border-slate-900 bg-slate-100 text-slate-900 hover:bg-slate-900 hover:text-white transition-colors"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-slate-50 border-t-[3px] border-slate-900 px-4 pt-3 pb-6 space-y-3 font-mono">
          <div className="grid grid-cols-2 gap-2 pb-3 border-b-2 border-slate-900">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenVisualizer();
              }}
              className="flex items-center justify-center gap-2 bg-orange-600 text-white p-2.5 text-xs font-black uppercase tracking-wider border border-slate-900"
            >
              <Sparkles className="w-4 h-4" /> Visualizer
            </button>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenCalculator();
              }}
              className="flex items-center justify-center gap-2 bg-slate-900 text-white p-2.5 text-xs font-black uppercase tracking-wider border border-slate-900"
            >
              <Calculator className="w-4 h-4 text-orange-500" /> Tile Calc
            </button>
          </div>

          <div className="space-y-1 font-sans text-xs uppercase font-black tracking-wider text-slate-900">
            <button
              onClick={() => scrollToSection('about')}
              className="block w-full text-left px-3 py-2 hover:bg-slate-200 border-b border-slate-200"
            >
              About Us
            </button>
            <button
              onClick={() => scrollToSection('products')}
              className="block w-full text-left px-3 py-2 hover:bg-slate-200 border-b border-slate-200"
            >
              Our Products
            </button>
            <button
              onClick={() => scrollToSection('why-choose')}
              className="block w-full text-left px-3 py-2 hover:bg-slate-200 border-b border-slate-200"
            >
              Why Choose BML
            </button>
            <button
              onClick={() => scrollToSection('gallery')}
              className="block w-full text-left px-3 py-2 hover:bg-slate-200 border-b border-slate-200"
            >
              Project Gallery
            </button>
            <button
              onClick={() => scrollToSection('faq')}
              className="block w-full text-left px-3 py-2 hover:bg-slate-200 border-b border-slate-200"
            >
              FAQ
            </button>
            <button
              onClick={() => scrollToSection('contact')}
              className="block w-full text-left px-3 py-2 hover:bg-slate-200"
            >
              Contact Us
            </button>
          </div>

          <div className="pt-2">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenQuoteModal();
              }}
              className="w-full bg-orange-600 text-white font-black uppercase tracking-widest py-3 border-2 border-slate-900 flex items-center justify-center gap-2 text-xs"
            >
              Get Free Instant Quote
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </header>
  );
};

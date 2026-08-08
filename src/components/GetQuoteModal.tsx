import React, { useState, useEffect } from 'react';
import { X, ShieldCheck, CheckCircle2, Download, Send, MessageSquare, Printer, Sparkles, Building2 } from 'lucide-react';
import { productsData } from '../data/products';

interface GetQuoteModalProps {
  isOpen: boolean;
  onClose: () => void;
  prefilledProduct?: string;
  prefilledEstimate?: {
    productName: string;
    areaSqFt: number;
    totalTiles: number;
    thickness: string;
    weightTons: number;
  } | null;
}

export const GetQuoteModal: React.FC<GetQuoteModalProps> = ({
  isOpen,
  onClose,
  prefilledProduct,
  prefilledEstimate,
}) => {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [productName, setProductName] = useState(prefilledProduct || 'Zigzag Interlocking Paver Blocks');
  const [thickness, setThickness] = useState('80 mm (Heavy Traffic)');
  const [areaSqFt, setAreaSqFt] = useState<number>(prefilledEstimate ? prefilledEstimate.areaSqFt : 1200);
  const [siteLocation, setSiteLocation] = useState('');
  const [notes, setNotes] = useState('');

  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (prefilledProduct) {
      setProductName(prefilledProduct);
    }
    if (prefilledEstimate) {
      setProductName(prefilledEstimate.productName);
      setAreaSqFt(prefilledEstimate.areaSqFt);
      setThickness(prefilledEstimate.thickness);
    }
  }, [prefilledProduct, prefilledEstimate]);

  if (!isOpen) return null;

  // Approximate computation
  const estimatedTiles = Math.ceil(areaSqFt * 3.8 * 1.05); // including 5% wastage
  const estWeightTons = ((estimatedTiles * 4.2) / 1000).toFixed(2);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleWhatsAppSend = () => {
    const text = encodeURIComponent(
      `Hello BML (Bhagat Manohar Lal),\nI need a quote for:\nProduct: ${productName}\nThickness: ${thickness}\nArea: ${areaSqFt} sq ft\nApprox Tiles: ${estimatedTiles} tiles\nSite Location: ${siteLocation || 'Not specified'}\nName: ${fullName || 'Client'}\nPhone: ${phone}`
    );
    window.open(`https://wa.me/917355000078?text=${text}`, '_blank');
  };

  const handlePrintReceipt = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md overflow-y-auto">
      <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-2xl w-full p-6 sm:p-8 relative shadow-2xl text-white my-8 max-h-[90vh] overflow-y-auto">
        
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 w-9 h-9 rounded-full bg-slate-800 text-slate-300 flex items-center justify-center hover:bg-slate-700"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="flex items-center gap-2 text-amber-400 text-xs font-bold uppercase tracking-wider mb-2">
          <ShieldCheck className="w-4 h-4" /> BML Factory Direct Quotation
        </div>

        <h3 className="text-2xl sm:text-3xl font-black text-white">Get Free Instant Quote</h3>
        <p className="text-xs sm:text-sm text-slate-300 mt-1">
          BML (Bhagat Manohar Lal) — Interlock Tiles, Cemented Tiles & Paver Blocks
        </p>

        {submitted ? (
          <div className="py-8 space-y-6 text-center">
            <div className="w-16 h-16 rounded-full bg-amber-500/20 text-amber-400 flex items-center justify-center mx-auto border border-amber-500/40">
              <CheckCircle2 className="w-10 h-10" />
            </div>

            <div>
              <h4 className="text-2xl font-black text-white">Quotation Request Submitted!</h4>
              <p className="text-xs sm:text-sm text-slate-300 max-w-md mx-auto mt-2">
                Thank you, <strong className="text-white">{fullName || 'Valued Client'}</strong>. Your estimation has been processed. Our technical team will call you shortly at <strong className="text-amber-400">{phone}</strong>.
              </p>
            </div>

            {/* Itemized Receipt Summary Box */}
            <div className="bg-slate-950 p-6 rounded-2xl border border-slate-800 text-left text-xs space-y-3 max-w-md mx-auto print:border-black print:text-black">
              <div className="flex justify-between border-b border-slate-800 pb-2">
                <span className="text-slate-400">Selected Product:</span>
                <span className="font-bold text-amber-400">{productName}</span>
              </div>
              <div className="flex justify-between border-b border-slate-800 pb-2">
                <span className="text-slate-400">Thickness Grade:</span>
                <span className="font-semibold text-white">{thickness}</span>
              </div>
              <div className="flex justify-between border-b border-slate-800 pb-2">
                <span className="text-slate-400">Coverage Area:</span>
                <span className="font-semibold text-white">{areaSqFt} sq. ft.</span>
              </div>
              <div className="flex justify-between border-b border-slate-800 pb-2">
                <span className="text-slate-400">Estimated Total Blocks:</span>
                <span className="font-bold text-amber-400">{estimatedTiles.toLocaleString()} Tiles</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Approx Tonnage:</span>
                <span className="font-semibold text-white">~{estWeightTons} Tons</span>
              </div>
            </div>

            <div className="flex flex-wrap justify-center gap-3 pt-2">
              <button
                onClick={handleWhatsAppSend}
                className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-5 py-2.5 rounded-xl text-xs flex items-center gap-2"
              >
                <MessageSquare className="w-4 h-4" /> Send to WhatsApp
              </button>

              <button
                onClick={handlePrintReceipt}
                className="bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold px-5 py-2.5 rounded-xl text-xs flex items-center gap-2"
              >
                <Printer className="w-4 h-4" /> Print Estimate Receipt
              </button>

              <button
                onClick={() => {
                  setSubmitted(false);
                  onClose();
                }}
                className="bg-amber-500 text-slate-950 font-bold px-5 py-2.5 rounded-xl text-xs"
              >
                Done
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            
            {/* Live Estimation Preview Card */}
            <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs">
              <div>
                <span className="text-slate-400 block">Est. Tiles:</span>
                <strong className="text-amber-400 text-base font-black">{estimatedTiles.toLocaleString()} Pcs</strong>
              </div>
              <div>
                <span className="text-slate-400 block">Tonnage:</span>
                <strong className="text-white text-sm font-bold">~{estWeightTons} Tons</strong>
              </div>
              <div className="col-span-2 sm:col-span-1">
                <span className="text-slate-400 block">Delivery:</span>
                <strong className="text-amber-400 text-xs font-semibold">Factory Direct Trucking</strong>
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-bold text-slate-300 block mb-1">Your Name *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Balwinder Singh"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-amber-500"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-300 block mb-1">Mobile Phone *</label>
                <input
                  type="tel"
                  required
                  placeholder="+91 73550 00078"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-amber-500"
                />
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-bold text-slate-300 block mb-1">Select Product *</label>
                <select
                  value={productName}
                  onChange={(e) => setProductName(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-amber-500"
                >
                  {productsData.map((p) => (
                    <option key={p.id} value={p.name}>
                      {p.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-300 block mb-1">Thickness Grade</label>
                <select
                  value={thickness}
                  onChange={(e) => setThickness(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-amber-500"
                >
                  <option value="60 mm (Medium Traffic)">60 mm (Medium Traffic)</option>
                  <option value="80 mm (Heavy Traffic)">80 mm (Heavy Traffic / Petrol Pump)</option>
                  <option value="100 mm (Extra Heavy Duty)">100 mm (Industrial Freight)</option>
                  <option value="25 mm / 30 mm (Cemented Tile)">25 mm / 30 mm (Cemented Flooring)</option>
                </select>
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-bold text-slate-300 block mb-1">Coverage Area (Sq. Ft.)</label>
                <input
                  type="number"
                  min="50"
                  value={areaSqFt}
                  onChange={(e) => setAreaSqFt(Math.max(10, parseInt(e.target.value) || 0))}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-amber-400 font-bold focus:outline-none focus:border-amber-500"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-300 block mb-1">Site Delivery Location</label>
                <input
                  type="text"
                  placeholder="e.g. Chandigarh Sector 17 / Ludhiana"
                  value={siteLocation}
                  onChange={(e) => setSiteLocation(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-amber-500"
                />
              </div>
            </div>

            <div>
              <label className="text-xs font-bold text-slate-300 block mb-1">Special Notes / Color Choice</label>
              <textarea
                rows={2}
                placeholder="Mention preferred color (Terracotta, Charcoal, Yellow), edge kerbs, or custom requirements..."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-amber-500"
              />
            </div>

            <div className="pt-2 flex flex-col sm:flex-row gap-3">
              <button
                type="submit"
                className="w-full bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-slate-950 font-bold py-3.5 rounded-xl shadow-lg transition-all flex items-center justify-center gap-2 text-sm"
              >
                <Send className="w-4 h-4" />
                Submit Free Quotation Request
              </button>
            </div>

          </form>
        )}

      </div>
    </div>
  );
};

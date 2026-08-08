import React, { useState } from 'react';
import { MapPin, Phone, Mail, Globe, Clock, Send, MessageSquare, CheckCircle2, ShieldCheck, Factory } from 'lucide-react';

interface ContactSectionProps {
  onOpenQuoteModal: () => void;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ onOpenQuoteModal }) => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    product: 'Interlocking Paver Blocks',
    quantity: '',
    location: '',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleWhatsAppRedirect = () => {
    const text = encodeURIComponent(
      `Hello BML (Bhagat Manohar Lal),\nI would like to get a quote for my project.\nName: ${formData.name || 'Inquirer'}\nProduct: ${formData.product}\nApprox Area/Quantity: ${formData.quantity || 'Not specified'}\nLocation: ${formData.location || 'Site Location'}`
    );
    window.open(`https://wa.me/917355000078?text=${text}`, '_blank');
  };

  return (
    <section id="contact" className="py-20 bg-slate-100 text-slate-900 border-b-[3px] border-slate-900 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-slate-900 text-white font-mono text-[11px] font-bold uppercase tracking-widest border border-slate-900 mb-3 shadow-[2px_2px_0px_0px_rgba(234,88,12,1)]">
            <MapPin className="w-3.5 h-3.5 text-orange-500" /> BML Factory & Direct Sales Office
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black uppercase tracking-tight text-slate-900">
            Get in Touch With <span className="text-orange-600">BML</span>
          </h2>
          <p className="mt-3 text-slate-600 text-base sm:text-lg font-medium">
            Contact our sales engineering team for factory visits, material samples, price lists, or bulk order quotations.
          </p>
        </div>

        {/* Content Layout Grid */}
        <div className="grid lg:grid-cols-12 gap-10 items-start">
          
          {/* Factory Info Column */}
          <div className="lg:col-span-5 bg-slate-900 text-white p-8 border-[3px] border-slate-900 space-y-6 shadow-[6px_6px_0px_0px_rgba(15,23,42,1)]">
            <div>
              <div className="text-2xl font-black text-white flex items-center gap-2 uppercase tracking-tight">
                BML <span className="text-orange-500 font-bold text-xs font-mono tracking-widest">(Bhagat Manohar Lal)</span>
              </div>
              <p className="text-xs text-slate-400 mt-2 font-mono">
                Leading Manufacturer & Supplier of Interlock Tiles, Cemented Tiles, Paver Blocks, Concrete Blocks, Kerb Stones & Grass Pavers.
              </p>
            </div>

            {/* Manufacturer Of Badge List */}
            <div className="bg-slate-950 p-4 border-2 border-slate-800 space-y-2">
              <div className="text-[11px] font-mono font-bold text-orange-500 uppercase tracking-widest">
                Product Spectrum:
              </div>
              <div className="grid grid-cols-2 gap-2 text-xs font-mono text-slate-300">
                <span>• Interlock Tiles</span>
                <span>• Cemented Tiles</span>
                <span>• Paver Blocks</span>
                <span>• Concrete Blocks</span>
                <span>• Kerb Stones</span>
                <span>• Grass Pavers</span>
              </div>
            </div>

            {/* Contact Details */}
            <div className="space-y-4 pt-2 text-xs sm:text-sm text-slate-300">
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 bg-orange-600 text-white border border-slate-900 flex items-center justify-center shrink-0 mt-0.5 font-bold">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <strong className="text-white block font-bold uppercase tracking-wider text-xs font-mono">Factory & Yard Address:</strong>
                  <span className="mt-0.5 block">BML Concrete Works, GT Road Industrial Zone, Mohali / Ludhiana Region, Punjab, India</span>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-9 h-9 bg-orange-600 text-white border border-slate-900 flex items-center justify-center shrink-0 mt-0.5 font-bold">
                  <Phone className="w-4 h-4" />
                </div>
                <div>
                  <strong className="text-white block font-bold uppercase tracking-wider text-xs font-mono">Phone Contact:</strong>
                  <a href="tel:+917355000078" className="hover:text-orange-400 transition-colors font-mono font-black text-sm text-orange-400 block mt-0.5">
                    +91 73550 00078
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-9 h-9 bg-slate-800 text-white border border-slate-700 flex items-center justify-center shrink-0 mt-0.5">
                  <Mail className="w-4 h-4 text-orange-500" />
                </div>
                <div>
                  <strong className="text-white block font-bold uppercase tracking-wider text-xs font-mono">Email Inquiry:</strong>
                  <a href="mailto:info@bmlindustry.com" className="hover:text-orange-400 transition-colors font-mono text-xs">
                    info@bmlindustry.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-9 h-9 bg-slate-800 text-white border border-slate-700 flex items-center justify-center shrink-0 mt-0.5">
                  <Globe className="w-4 h-4 text-orange-500" />
                </div>
                <div>
                  <strong className="text-white block font-bold uppercase tracking-wider text-xs font-mono">Official Website:</strong>
                  <span className="text-orange-400 font-mono font-bold">www.bmlindustry.com</span>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-9 h-9 bg-slate-800 text-white border border-slate-700 flex items-center justify-center shrink-0 mt-0.5">
                  <Clock className="w-4 h-4 text-orange-500" />
                </div>
                <div>
                  <strong className="text-white block font-bold uppercase tracking-wider text-xs font-mono">Business Hours:</strong>
                  <span>Monday – Saturday: 9:00 AM – 6:00 PM</span>
                  <span className="block text-[11px] text-orange-400 font-mono">Sunday: Closed (Emergency Orders Available)</span>
                </div>
              </div>
            </div>

            {/* Quick WhatsApp Action */}
            <div className="pt-2">
              <button
                onClick={handleWhatsAppRedirect}
                className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-black uppercase text-xs tracking-wider py-3.5 border-2 border-slate-900 transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-[3px_3px_0px_0px_rgba(15,23,42,1)]"
              >
                <MessageSquare className="w-4 h-4" />
                Chat Directly on WhatsApp (+91 73550 00078)
              </button>
            </div>

          </div>

          {/* Contact Inquiry Form */}
          <div className="lg:col-span-7 bg-white p-8 border-[3px] border-slate-900 shadow-[6px_6px_0px_0px_rgba(15,23,42,1)]">
            <h3 className="text-2xl font-black text-slate-900 uppercase tracking-tight mb-1">Send Instant Site Inquiry</h3>
            <p className="text-slate-600 text-xs sm:text-sm font-medium mb-6">
              Fill in your project requirements and site location to receive a factory-direct price quotation.
            </p>

            {submitted ? (
              <div className="bg-orange-50 p-8 border-2 border-slate-900 text-center space-y-4 my-8">
                <CheckCircle2 className="w-16 h-16 text-orange-600 mx-auto" />
                <h4 className="text-2xl font-black text-slate-900 uppercase">Inquiry Received Successfully!</h4>
                <p className="text-slate-700 text-sm max-w-md mx-auto font-medium">
                  Thank you, <strong className="text-slate-900">{formData.name}</strong>. Our sales engineering team will contact you shortly at <strong className="text-orange-600">{formData.phone}</strong> with sample photos and factory pricing details.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="bg-slate-900 hover:bg-orange-600 text-white text-xs font-black uppercase tracking-wider px-6 py-3 border-2 border-slate-900 transition-colors"
                >
                  Submit Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-mono font-bold text-slate-900 uppercase tracking-wider block mb-1">Your Full Name *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Gurpreet Singh"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full bg-slate-50 border-2 border-slate-900 px-4 py-3 text-sm text-slate-900 font-medium focus:outline-none focus:border-orange-600"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-mono font-bold text-slate-900 uppercase tracking-wider block mb-1">Mobile / Phone Number *</label>
                    <input
                      type="tel"
                      required
                      placeholder="+91 73550 00078"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full bg-slate-50 border-2 border-slate-900 px-4 py-3 text-sm text-slate-900 font-medium focus:outline-none focus:border-orange-600"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-mono font-bold text-slate-900 uppercase tracking-wider block mb-1">Product Requirement</label>
                    <select
                      value={formData.product}
                      onChange={(e) => setFormData({ ...formData, product: e.target.value })}
                      className="w-full bg-slate-50 border-2 border-slate-900 px-4 py-3 text-sm text-slate-900 font-medium focus:outline-none focus:border-orange-600"
                    >
                      <option value="Interlocking Paver Blocks">Zigzag / I-Shape Paver Blocks</option>
                      <option value="Hexagonal Interlocking Tiles">Hexagonal Interlocking Tiles</option>
                      <option value="Cemented Flooring Tiles">Cemented Chequered Tiles</option>
                      <option value="Solid Concrete Blocks">Solid Concrete Blocks</option>
                      <option value="Heavy Kerb Stones">Heavy Kerb Stones</option>
                      <option value="Eco Grass Pavers">Eco Grass Pavers</option>
                      <option value="Custom Order">Custom Color / Thickness Order</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-xs font-mono font-bold text-slate-900 uppercase tracking-wider block mb-1">Approx Area / Quantity</label>
                    <input
                      type="text"
                      placeholder="e.g. 2,500 sq ft or 10,000 blocks"
                      value={formData.quantity}
                      onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
                      className="w-full bg-slate-50 border-2 border-slate-900 px-4 py-3 text-sm text-slate-900 font-medium focus:outline-none focus:border-orange-600"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-mono font-bold text-slate-900 uppercase tracking-wider block mb-1">Email Address</label>
                    <input
                      type="email"
                      placeholder="e.g. contractor@gmail.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full bg-slate-50 border-2 border-slate-900 px-4 py-3 text-sm text-slate-900 font-medium focus:outline-none focus:border-orange-600"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-mono font-bold text-slate-900 uppercase tracking-wider block mb-1">Site Delivery Location</label>
                    <input
                      type="text"
                      placeholder="e.g. Mohali, Phase 8"
                      value={formData.location}
                      onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                      className="w-full bg-slate-50 border-2 border-slate-900 px-4 py-3 text-sm text-slate-900 font-medium focus:outline-none focus:border-orange-600"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-mono font-bold text-slate-900 uppercase tracking-wider block mb-1">Additional Project Details / Notes</label>
                  <textarea
                    rows={3}
                    placeholder="Mention specific thickness (60mm, 80mm, 100mm), preferred color, or delivery timelines..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full bg-slate-50 border-2 border-slate-900 px-4 py-3 text-sm text-slate-900 font-medium focus:outline-none focus:border-orange-600"
                  />
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="w-full bg-orange-600 hover:bg-slate-900 text-white font-black uppercase text-xs tracking-widest py-4 border-2 border-slate-900 transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-[3px_3px_0px_0px_rgba(15,23,42,1)]"
                  >
                    <Send className="w-4 h-4" />
                    Send Direct Factory Request
                  </button>
                </div>
              </form>
            )}

          </div>

        </div>

      </div>
    </section>
  );
};

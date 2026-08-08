import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { AboutUs } from './components/AboutUs';
import { ProductCatalog } from './components/ProductCatalog';
import { TileVisualizer } from './components/TileVisualizer';
import { TileCalculator } from './components/TileCalculator';
import { WhyChooseUs } from './components/WhyChooseUs';
import { IndustriesAndApplications } from './components/IndustriesAndApplications';
import { WhyInterlock } from './components/WhyInterlock';
import { QualityPromise } from './components/QualityPromise';
import { GallerySection } from './components/GallerySection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { FAQSection } from './components/FAQSection';
import { ContactSection } from './components/ContactSection';
import { GetQuoteModal } from './components/GetQuoteModal';
import { QuickActionsBar } from './components/QuickActionsBar';
import { Footer } from './components/Footer';
import { Product } from './types';

export default function App() {
  const [quoteModalOpen, setQuoteModalOpen] = useState(false);
  const [quotePrefilledProduct, setQuotePrefilledProduct] = useState<string>('');
  const [quotePrefilledEstimate, setQuotePrefilledEstimate] = useState<{
    productName: string;
    areaSqFt: number;
    totalTiles: number;
    thickness: string;
    weightTons: number;
  } | null>(null);

  const [calcSelectedProduct, setCalcSelectedProduct] = useState<Product | null>(null);

  const handleOpenQuoteModal = (productName?: string) => {
    setQuotePrefilledEstimate(null);
    if (productName) {
      setQuotePrefilledProduct(productName);
    } else {
      setQuotePrefilledProduct('Zigzag Interlocking Paver Blocks');
    }
    setQuoteModalOpen(true);
  };

  const handleOpenCalculatorWithProduct = (product?: Product) => {
    if (product) {
      setCalcSelectedProduct(product);
    }
    const elem = document.getElementById('calculator');
    if (elem) {
      elem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleOpenVisualizer = () => {
    const elem = document.getElementById('visualizer');
    if (elem) {
      elem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleOpenQuoteWithEstimate = (estimate: {
    productName: string;
    areaSqFt: number;
    totalTiles: number;
    thickness: string;
    weightTons: number;
  }) => {
    setQuotePrefilledEstimate(estimate);
    setQuotePrefilledProduct(estimate.productName);
    setQuoteModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-amber-500 selection:text-slate-950">
      
      {/* Top Sticky Navigation */}
      <Navbar
        onOpenQuoteModal={handleOpenQuoteModal}
        onOpenCalculator={() => handleOpenCalculatorWithProduct()}
        onOpenVisualizer={handleOpenVisualizer}
      />

      {/* Main Content Sections */}
      <main>
        {/* 1. Hero Section */}
        <Hero
          onOpenQuoteModal={() => handleOpenQuoteModal()}
          onOpenCalculator={() => handleOpenCalculatorWithProduct()}
          onOpenVisualizer={handleOpenVisualizer}
        />

        {/* 2. About Us Section */}
        <AboutUs />

        {/* 3. Product Catalog */}
        <ProductCatalog
          onOpenQuoteModal={handleOpenQuoteModal}
          onOpenCalculator={handleOpenCalculatorWithProduct}
          onOpenVisualizer={handleOpenVisualizer}
        />

        {/* 4. Interactive Paver Pattern Visualizer */}
        <TileVisualizer onOpenQuoteModal={handleOpenQuoteModal} />

        {/* 5. Tile Area & Quantity Calculator */}
        <TileCalculator
          onOpenQuoteWithEstimate={handleOpenQuoteWithEstimate}
          initialProduct={calcSelectedProduct}
        />

        {/* 6. Why Choose BML */}
        <WhyChooseUs />

        {/* 7. Industries We Serve & Applications */}
        <IndustriesAndApplications />

        {/* 8. Why Interlocking Tiles? */}
        <WhyInterlock />

        {/* 9. Our Quality Promise */}
        <QualityPromise />

        {/* 10. Project Gallery */}
        <GallerySection />

        {/* 11. Customer Testimonials */}
        <TestimonialsSection />

        {/* 12. Frequently Asked Questions */}
        <FAQSection />

        {/* 13. Contact Us & Factory Details */}
        <ContactSection onOpenQuoteModal={() => handleOpenQuoteModal()} />
      </main>

      {/* Footer */}
      <Footer />

      {/* Sticky Quick Actions Bar for Mobile/Tablet */}
      <QuickActionsBar
        onOpenQuoteModal={() => handleOpenQuoteModal()}
        onOpenCalculator={() => handleOpenCalculatorWithProduct()}
      />

      {/* Instant Free Quote Modal */}
      <GetQuoteModal
        isOpen={quoteModalOpen}
        onClose={() => setQuoteModalOpen(false)}
        prefilledProduct={quotePrefilledProduct}
        prefilledEstimate={quotePrefilledEstimate}
      />

    </div>
  );
}

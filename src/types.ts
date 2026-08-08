export interface Product {
  id: string;
  name: string;
  category: 'interlock' | 'cemented' | 'paver' | 'concrete-blocks' | 'kerb-stones' | 'grass-pavers';
  categoryLabel: string;
  shortDesc: string;
  fullDesc: string;
  shapes: string[];
  colors: string[];
  thicknessOptions: string[];
  compressiveStrength: string;
  loadCapacity: string;
  applications: string[];
  features: string[];
  dimensions: string;
  weightPerBlock: string;
  coveragePerSqFt: number; // approximate tiles per sq ft
  image: string;
  isPopular?: boolean;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'all' | 'manufacturing' | 'finished' | 'ongoing' | 'residential' | 'commercial' | 'industrial';
  categoryLabel: string;
  image: string;
  location?: string;
  description: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  location: string;
  rating: number;
  comment: string;
  date: string;
  verifiedBuilder?: boolean;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: 'General' | 'Customization' | 'Delivery' | 'Quality & Durability' | 'Installation';
}

export interface QuoteRequest {
  fullName: string;
  phone: string;
  email: string;
  projectType: string;
  productType: string;
  thickness: string;
  areaSqFt: number;
  siteLocation: string;
  notes?: string;
  preferredDeliveryDate?: string;
}

export interface CalculationResult {
  areaSqFt: number;
  selectedProduct: Product;
  selectedThickness: string;
  totalTilesNeeded: number;
  tilesWithWastage: number;
  estimatedTonnage: number;
  estimatedCostMin: number;
  estimatedCostMax: number;
}

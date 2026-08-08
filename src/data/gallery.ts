import { GalleryItem } from '../types';
import imgHeroDriveway from '../assets/images/bml_hero_paver_driveway_1784802087623.jpg';
import imgFactoryMfg from '../assets/images/bml_factory_manufacturing_1784802103190.jpg';
import imgPaverVariety from '../assets/images/bml_paver_blocks_variety_1784802117553.jpg';
import imgGrassPavers from '../assets/images/bml_grass_pavers_park_1784802130238.jpg';

export const galleryData: GalleryItem[] = [
  {
    id: 'g1',
    title: 'Modern Villa Driveway Installation',
    category: 'residential',
    categoryLabel: 'Residential',
    image: imgHeroDriveway,
    location: 'Mohali, Punjab',
    description: 'Custom red and charcoal zigzag interlocking paver tiles installed for a luxury private villa driveway.'
  },
  {
    id: 'g2',
    title: 'BML Concrete Products Manufacturing Facility',
    category: 'manufacturing',
    categoryLabel: 'Manufacturing Unit',
    image: imgFactoryMfg,
    location: 'Punjab Factory Plant',
    description: 'Automated hydraulic press plant manufacturing uniform high-density paver blocks & kerbstones.'
  },
  {
    id: 'g3',
    title: 'Industrial Heavy Duty Storage Yard',
    category: 'industrial',
    categoryLabel: 'Industrial',
    image: imgPaverVariety,
    location: 'Ludhiana Industrial Zone',
    description: '100mm heavy duty I-shape interlocking blocks designed for forklift traffic and freight trucks.'
  },
  {
    id: 'g4',
    title: 'Green Park Grass Grid Parking',
    category: 'commercial',
    categoryLabel: 'Commercial',
    image: imgGrassPavers,
    location: 'Chandigarh Public Park',
    description: 'Eco-friendly grass pavers combining lawn aesthetic with heavy parking vehicle support.'
  },
  {
    id: 'g5',
    title: 'Finished Premium Interlock Batches',
    category: 'finished',
    categoryLabel: 'Finished Products',
    image: 'https://images.unsplash.com/photo-1590086782792-42dd235c149d?auto=format&fit=crop&w=1000&q=80',
    location: 'Factory Yard',
    description: 'Quality tested, cured, and palletized interlocking paver blocks ready for dispatch.'
  },
  {
    id: 'g6',
    title: 'Commercial Complex Footpath & Courtyard',
    category: 'commercial',
    categoryLabel: 'Commercial',
    image: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1000&q=80',
    location: 'Jalandhar Trade Center',
    description: 'Elegant dual-tone chequered cement tiles and kerbstones installed across 25,000 sq ft.'
  },
  {
    id: 'g7',
    title: 'Highway Bypass Kerbstone Installation',
    category: 'ongoing',
    categoryLabel: 'Ongoing Projects',
    image: 'https://images.unsplash.com/photo-1541888946425-d0fbb186a5b3?auto=format&fit=crop&w=1000&q=80',
    location: 'Punjab State Highway',
    description: 'Government infrastructure project installing BML heavy-duty kerb stones along road medians.'
  },
  {
    id: 'g8',
    title: 'Petrol Pump Forecourt Paving',
    category: 'industrial',
    categoryLabel: 'Industrial',
    image: 'https://images.unsplash.com/photo-1584467735815-f778f274e296?auto=format&fit=crop&w=1000&q=80',
    location: 'Ambala Highway',
    description: '80mm high compressive strength Zigzag paver blocks providing anti-skid fuel-resistant surface.'
  }
];

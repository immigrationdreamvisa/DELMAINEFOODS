import { IndustrialProductItem } from '../types';

export const INDUSTRIAL_PRODUCTS: IndustrialProductItem[] = [
  {
    id: 'ind-01',
    name: 'Rich Napolitana Tomato Sauce (Steam-Table Stable)',
    code: 'DEL-FS-NAP-10K',
    category: 'Sauces & Bases',
    formats: ['2kg Stand-Up Pouch (Carton of 4)', '10kg Food-Grade Pail', '1000L IBC Tank'],
    shelfLife: '90 Days Chilled (1°C–4°C)',
    applications: ['Hospitality pasta menus', 'Commercial lasagne & parmigiana baking', 'Airline chilled meals', 'Institutional food service'],
    storage: 'Chilled 1°C to 4°C',
    origin: 'Auckland Facility, NZ'
  },
  {
    id: 'ind-02',
    name: 'Traditional Basil Pesto (Foodservice Grade)',
    code: 'DEL-FS-PES-02K',
    category: 'Pesto & Blends',
    formats: ['2kg Tamper-Evident Tub', '5kg Commercial Tub'],
    shelfLife: '60 Days Chilled',
    applications: ['Gourmet sandwich delis & bakeries', 'Catering salad dressings', 'Manufacturing ready-to-heat ready meals'],
    storage: 'Chilled 1°C to 4°C',
    origin: 'Auckland Facility, NZ'
  },
  {
    id: 'ind-03',
    name: 'IQF & Fresh Sheet Pasta (Custom Cut)',
    code: 'DEL-IND-PAS-SHT',
    category: 'Pasta Solutions',
    formats: ['10kg Carton IQF Individual Frozen', '5kg Chilled Gas-Flushed Trays'],
    shelfLife: '9 Months Frozen / 21 Days Chilled',
    applications: ['Industrial frozen meal manufacturers', 'Commercial lasagne production', 'Large-scale banqueting kitchens'],
    storage: '-18°C Frozen or 2°C Chilled',
    origin: 'Auckland Facility, NZ'
  },
  {
    id: 'ind-04',
    name: 'Marinated Stuffed Bell Peppers in Oil',
    code: 'DEL-FS-PEP-05K',
    category: 'Antipasto Bulk',
    formats: ['3kg Pail (Drained Wt 2.1kg)', '10kg Commercial Pail'],
    shelfLife: '180 Days Chilled',
    applications: ['Hotel buffet bars & delis', 'Gourmet supermarket service counters', 'Pre-packaged antipasto snack trays'],
    storage: 'Chilled 1°C to 4°C',
    origin: 'Crafted in NZ'
  },
  {
    id: 'ind-05',
    name: 'Pitted Kalamata Olives in Extra Virgin Olive Oil',
    code: 'DEL-FS-OLV-10K',
    category: 'Olives Bulk',
    formats: ['5kg Pail', '10kg Pail'],
    shelfLife: '12 Months Ambient/Chilled',
    applications: ['Artisan bakeries (focaccia & sourdough)', 'Pizza chains', 'Catering salads'],
    storage: 'Ambient dry / Chilled after opening',
    origin: 'Greek Origin, Packed NZ'
  },
  {
    id: 'ind-06',
    name: 'Concentrated Tomato Paste 28–30° Brix',
    code: 'DEL-IND-TOM-200',
    category: 'Industrial Ingredients',
    formats: ['220kg Aseptic Steel Drum', '1000L Aseptic Bag-in-Box'],
    shelfLife: '24 Months Ambient',
    applications: ['Sauce manufacturing', 'Condiment & ketchup bottling', 'Commercial canning'],
    storage: 'Ambient Dry Storage',
    origin: 'Italian Origin'
  }
];

export const CONTRACT_PACKING_CAPABILITIES = [
  {
    title: 'Hot & Cold Liquid Filling',
    details: 'Precision batching and volumetric filling for sauces, marinades, dressings, and pestos from 200ml retail tubs to 10kg commercial pails.',
    standards: 'Automated nitrogen flushing, hermetic induction sealing, inline check-weighing.'
  },
  {
    title: 'Fresh & IQF Pasta Manufacturing',
    details: 'Industrial bronze die extrusion, sheet rolling, multi-component stuffed parcel filling (ravioli, tortellini, agnolotti) with custom dough formulations.',
    standards: 'Continuous chilling tunnels, modified atmosphere packaging (MAP), IQF blast freezing.'
  },
  {
    title: 'Recipe & Formulation R&D',
    details: 'In-house culinary development team working alongside your food scientists to scale bespoke kitchen concepts into reproducible commercial batch recipes.',
    standards: 'HACCP critical limit verification, shelf-life testing, sensory evaluation panels.'
  },
  {
    title: 'Private Label & Retail Packaging',
    details: 'End-to-end private brand packaging for major Australasian grocery retailers, branded QSR chains, and export distributors.',
    standards: 'FSSC 22000 certified, Woolworths WQA approved, GS1 barcode compliance.'
  }
];

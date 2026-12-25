import gdSocialMediaSample from '../assets/images/gd_social_media_sample_1798182060924.jpg';
import gdSocialSkincareSample from '../assets/images/gd_social_skincare_1798182754277.jpg';
import gdSocialFoodSample from '../assets/images/gd_social_food_promo_1798182754225.jpg';
import gdYoutubeThumbnailSample from '../assets/images/gd_youtube_thumbnail_sample_1798182060903.jpg';
import gdThumbFinanceSample from '../assets/images/gd_thumb_finance_1798182752763.jpg';
import gdThumbDesignSample from '../assets/images/gd_thumb_design_tips_1798182752858.jpg';
import gdBannerPosterSample from '../assets/images/gd_banner_poster_sample_1798182060696.jpg';
import gdBannerSaleSample from '../assets/images/gd_banner_sale_1798182755277.jpg';
import gdFlyerSample from '../assets/images/gd_flyer_sample_1798182058451.jpg';
import gdBrochureSample from '../assets/images/gd_brochure_sample_1798182062203.jpg';
import gdBusinessCardSample from '../assets/images/gd_business_card_sample_1798182063431.jpg';
import gdBrandingStationerySample from '../assets/images/gd_branding_stationery_1798182752000.jpg';
import gdLogoTechSample from '../assets/images/gd_logo_tech_1798182774086.jpg';
import gdLogoCafeSample from '../assets/images/gd_logo_cafe_1798182774336.jpg';
import gdLogoLuxurySample from '../assets/images/gd_logo_luxury_1798182776311.jpg';
import gdLogoFitnessSample from '../assets/images/gd_logo_fitness_1798182774121.jpg';

export interface GraphicDesignServiceItem {
  id: string;
  title: string;
  description: string;
  tag: string;
}

export interface GraphicDesignSample {
  id: string;
  title: string;
  description: string;
  filterCategory: 'Social Media' | 'Thumbnails' | 'Banners & Posters' | 'Print & Branding' | 'Logo Design';
  image: string;
  deliverables: string[];
  format: string;
  isSample: true;
}

export interface DataEntryServiceItem {
  id: string;
  title: string;
  description: string;
  tag: string;
}

export type DataEntryPreviewType = 'inventory' | 'before-after' | 'sales-tracker' | 'pdf-extract';

export interface DataEntrySample {
  id: string;
  title: string;
  description: string;
  previewType: DataEntryPreviewType;
  tools: string[];
  rowsLabel: string;
  isSample: true;
}

export const GRAPHIC_DESIGN_SERVICES: GraphicDesignServiceItem[] = [
  {
    id: 'canva-graphic-design',
    title: 'Canva Graphic Design',
    description: 'Editable, brand-consistent visual templates and custom graphics built in Canva for fast turnaround and easy reuse.',
    tag: 'Canva',
  },
  {
    id: 'social-media-post-design',
    title: 'Social Media Post Design',
    description: 'Scroll-stopping square posts, carousels, and story graphics crafted for Instagram, LinkedIn, and Facebook campaigns.',
    tag: 'Social Media',
  },
  {
    id: 'youtube-thumbnail-design',
    title: 'YouTube Thumbnail Design',
    description: 'High-contrast, clickable thumbnail layouts designed with clear visual hierarchy to improve video click-through rates.',
    tag: 'Thumbnails',
  },
  {
    id: 'banner-design',
    title: 'Banner Design',
    description: 'Clean digital banners for websites, LinkedIn headers, YouTube channels, and promotional ad placements.',
    tag: 'Digital Banner',
  },
  {
    id: 'poster-design',
    title: 'Poster Design',
    description: 'Structured event, workshop, and announcement posters balanced for both digital sharing and high-resolution print.',
    tag: 'Print & Digital',
  },
  {
    id: 'flyer-design',
    title: 'Flyer Design',
    description: 'Crisp single-page marketing flyers highlighting offers, services, and clear calls to action for local or online promos.',
    tag: 'Marketing',
  },
  {
    id: 'brochure-design',
    title: 'Brochure Design',
    description: 'Modern bi-fold and tri-fold business brochures presenting company profiles, product catalogs, and service overviews.',
    tag: 'Print Layout',
  },
  {
    id: 'business-card-design',
    title: 'Business Card Design',
    description: 'Minimalist double-sided visiting cards aligned with your brand typography, colors, and print bleed specifications.',
    tag: 'Branding',
  },
  {
    id: 'business-promotional-graphics',
    title: 'Business Promotional Graphics',
    description: 'Seasonal sale graphics, product highlight cards, and announcement visuals designed to support business promotions.',
    tag: 'Promotional',
  },
  {
    id: 'logo-design',
    title: 'Logo Design',
    description: 'Clean, memorable brand logos, monograms, and emblems designed for startups, cafes, boutiques, and personal brands.',
    tag: 'Logo Design',
  },
];

export const GRAPHIC_DESIGN_FILTER_TABS = [
  'All',
  'Social Media',
  'Thumbnails',
  'Banners & Posters',
  'Print & Branding',
  'Logo Design',
] as const;

export const GRAPHIC_DESIGN_SAMPLES: GraphicDesignSample[] = [
  // Social Media (3 samples)
  {
    id: 'gd-sample-social',
    title: 'Ceramic Brand Social Media Carousel',
    description: '9-tile cohesive Instagram grid and product post set built with bold cobalt typography and balanced neutral spacing.',
    filterCategory: 'Social Media',
    image: gdSocialMediaSample,
    deliverables: ['Canva', 'Social Media Post', 'Promotional Graphics'],
    format: '1080 × 1080 px',
    isSample: true,
  },
  {
    id: 'gd-sample-social-skincare',
    title: 'Botanica Skincare Instagram Ad',
    description: 'Minimalist botanical serum promotional post crafted with clean editorial hierarchy, soft blue accents, and a clear Shop Now call to action.',
    filterCategory: 'Social Media',
    image: gdSocialSkincareSample,
    deliverables: ['Social Media Post', 'Canva', 'Promotional Graphics'],
    format: '1080 × 1080 px',
    isSample: true,
  },
  {
    id: 'gd-sample-social-food',
    title: 'The Daily Grind Cafe Promo Post',
    description: 'Vibrant square cafe promotion framing product photography with deep navy and sky-blue diagonal brand accents.',
    filterCategory: 'Social Media',
    image: gdSocialFoodSample,
    deliverables: ['Social Media Post', 'Business Promotional'],
    format: '1080 × 1080 px',
    isSample: true,
  },
  // Thumbnails (3 samples)
  {
    id: 'gd-sample-thumbnail',
    title: 'Web Dev Tutorial YouTube Thumbnail',
    description: 'High-contrast dark navy and electric blue thumbnail concept featuring wireframe UI cards for strong readability at small sizes.',
    filterCategory: 'Thumbnails',
    image: gdYoutubeThumbnailSample,
    deliverables: ['YouTube Thumbnail', 'Digital Graphic'],
    format: '1280 × 720 px',
    isSample: true,
  },
  {
    id: 'gd-sample-thumb-finance',
    title: 'Smart Growth Business Thumbnail',
    description: 'Eye-catching emerald, navy, and gold analytics thumbnail designed for high click-through rates on business and productivity videos.',
    filterCategory: 'Thumbnails',
    image: gdThumbFinanceSample,
    deliverables: ['YouTube Thumbnail', 'Promotional Graphic'],
    format: '1280 × 720 px',
    isSample: true,
  },
  {
    id: 'gd-sample-thumb-design',
    title: 'Canva & Design Masterclass Thumbnail',
    description: 'Bold royal blue and violet creator thumbnail showcasing color swatches, vector pen accents, and a poster mockup for instant visual appeal.',
    filterCategory: 'Thumbnails',
    image: gdThumbDesignSample,
    deliverables: ['YouTube Thumbnail', 'Canva Design'],
    format: '1280 × 720 px',
    isSample: true,
  },
  // Banners & Posters (3 samples)
  {
    id: 'gd-sample-banner-poster',
    title: 'Global Forum Web Banner & Poster Set',
    description: 'Matching promotional web banner and A2 corporate event poster designed for unified online and venue branding.',
    filterCategory: 'Banners & Posters',
    image: gdBannerPosterSample,
    deliverables: ['Banner Design', 'Poster Design', 'Promotional'],
    format: '1600×450 & A2',
    isSample: true,
  },
  {
    id: 'gd-sample-flyer',
    title: 'Business Solutions Marketing Flyer',
    description: 'Structured A4 marketing flyer organizing service pillars, value highlights, and contact details in a clean cobalt grid.',
    filterCategory: 'Banners & Posters',
    image: gdFlyerSample,
    deliverables: ['Flyer Design', 'Business Promotional'],
    format: 'A4 Print-Ready',
    isSample: true,
  },
  {
    id: 'gd-sample-banner-sale',
    title: 'Summer Tech Sale Banner & Poster',
    description: 'High-impact e-commerce promotional poster and wide website banner built with electric blue geometric waves and clear offer typography.',
    filterCategory: 'Banners & Posters',
    image: gdBannerSaleSample,
    deliverables: ['Banner Design', 'Poster Design', 'Promotional Graphics'],
    format: 'Web Banner & Poster',
    isSample: true,
  },
  // Print & Branding (3 samples)
  {
    id: 'gd-sample-brochure',
    title: 'Innovate Pathways Tri-Fold Brochure',
    description: 'Corporate tri-fold brochure pairing deep navy cover panels with organized interior columns for service descriptions.',
    filterCategory: 'Print & Branding',
    image: gdBrochureSample,
    deliverables: ['Brochure Design', 'Canva Layout'],
    format: 'A4 Tri-Fold',
    isSample: true,
  },
  {
    id: 'gd-sample-card',
    title: 'Axon Solutions Business Card Suite',
    description: 'Minimalist double-sided stationery layout combining matte white front typography with a cobalt reverse emblem card.',
    filterCategory: 'Print & Branding',
    image: gdBusinessCardSample,
    deliverables: ['Business Card Design', 'Brand Stationery'],
    format: '3.5 × 2 in',
    isSample: true,
  },
  {
    id: 'gd-sample-stationery',
    title: 'Aethera Corporate Stationery Suite',
    description: 'Complete coordinated print identity system including letterhead, presentation folder, envelope, and matching business cards.',
    filterCategory: 'Print & Branding',
    image: gdBrandingStationerySample,
    deliverables: ['Business Card Design', 'Brand Stationery', 'Print Layout'],
    format: 'A4 Suite & Cards',
    isSample: true,
  },
  // Logo Design (4 samples)
  {
    id: 'gd-sample-logo-tech',
    title: 'Nova Labs Geometric Tech Logo',
    description: 'Modern hexagon-spark monogram crafted in cobalt and cyan gradients for software innovation and tech startup branding.',
    filterCategory: 'Logo Design',
    image: gdLogoTechSample,
    deliverables: ['Logo Design', 'Brand Identity', 'Vector Mark'],
    format: 'PNG / SVG / High-Res',
    isSample: true,
  },
  {
    id: 'gd-sample-logo-cafe',
    title: 'Roast & Co. Coffee Emblem Logo',
    description: 'Warm circular badge emblem combining coffee bean and rising steam line art stamped in gold foil and espresso brown.',
    filterCategory: 'Logo Design',
    image: gdLogoCafeSample,
    deliverables: ['Logo Design', 'Emblem Mark', 'Packaging Ready'],
    format: 'PNG / SVG / High-Res',
    isSample: true,
  },
  {
    id: 'gd-sample-logo-luxury',
    title: 'Aurelia Luxury Monogram Logo',
    description: 'Refined serif crest monogram presented in metallic gold finish for boutique fashion, skincare, and luxury brands.',
    filterCategory: 'Logo Design',
    image: gdLogoLuxurySample,
    deliverables: ['Logo Design', 'Monogram Crest', 'Luxury Branding'],
    format: 'PNG / SVG / High-Res',
    isSample: true,
  },
  {
    id: 'gd-sample-logo-fitness',
    title: 'Pulse Fit Athletic Studio Logo',
    description: 'High-energy lightning-chevron icon in electric blue and crisp white tailored for gyms, fitness studios, and activewear brands.',
    filterCategory: 'Logo Design',
    image: gdLogoFitnessSample,
    deliverables: ['Logo Design', 'Icon Mark', 'Signage Ready'],
    format: 'PNG / SVG / High-Res',
    isSample: true,
  },
];

// STRICTLY the 8 requested Data Entry services only — no typing/copy typing services.
export const DATA_ENTRY_SERVICES: DataEntryServiceItem[] = [
  {
    id: 'ms-excel-data-entry',
    title: 'Microsoft Excel Data Entry',
    description: 'Accurate manual structuring, validation, and formula-ready entry of business records into Microsoft Excel workbooks.',
    tag: 'Excel',
  },
  {
    id: 'google-sheets-data-entry',
    title: 'Google Sheets Data Entry',
    description: 'Cloud-ready Google Sheets entry with dropdown validation, clean column structures, and shared tracking tabs.',
    tag: 'Google Sheets',
  },
  {
    id: 'pdf-to-excel-conversion',
    title: 'PDF to Excel Conversion',
    description: 'Converting invoices, statements, and tabular PDF reports into clean, editable, formula-ready Excel spreadsheets.',
    tag: 'Conversion',
  },
  {
    id: 'pdf-to-word-conversion',
    title: 'PDF to Word Conversion',
    description: 'Recreating PDF documents in editable Microsoft Word format while preserving headings, tables, spacing, and alignment.',
    tag: 'Conversion',
  },
  {
    id: 'excel-data-formatting',
    title: 'Excel Data Formatting',
    description: 'Applying consistent date/currency formats, borders, conditional highlights, column widths, and print-ready styling.',
    tag: 'Formatting',
  },
  {
    id: 'data-cleaning',
    title: 'Data Cleaning',
    description: 'Removing duplicate entries, fixing inconsistent capitalization, trimming extra spaces, and standardizing phone/date fields.',
    tag: 'Quality',
  },
  {
    id: 'spreadsheet-management',
    title: 'Spreadsheet Management',
    description: 'Ongoing upkeep of multi-tab workbooks including sorting, status updates, summary formulas, and version structure.',
    tag: 'Management',
  },
  {
    id: 'data-organization',
    title: 'Data Organization',
    description: 'Categorizing scattered records into structured folders, labeled sheets, and filter-ready reference tables.',
    tag: 'Organization',
  },
];

export const DATA_ENTRY_SAMPLES: DataEntrySample[] = [
  {
    id: 'de-sample-before-after',
    title: 'Before & After Data Cleaning Demo',
    description: 'Fictional customer lead list demonstrating duplicate removal, case normalization, space trimming, and phone/date standardization.',
    previewType: 'before-after',
    tools: ['Data Cleaning', 'Excel Data Formatting', 'MS Excel'],
    rowsLabel: 'Fictional Demo · 5 Sample Rows',
    isSample: true,
  },
  {
    id: 'de-sample-inventory',
    title: 'Organized Retail Inventory Spreadsheet',
    description: 'Sample Microsoft Excel workbook layout with SKU codes, category labels, stock status highlights, and SUM totals.',
    previewType: 'inventory',
    tools: ['Microsoft Excel Data Entry', 'Spreadsheet Management'],
    rowsLabel: 'Fictional Demo · Inventory Table',
    isSample: true,
  },
  {
    id: 'de-sample-sales',
    title: 'Quarterly Sales Tracker (Google Sheets)',
    description: 'Structured Google Sheets tracker using standardized dates, regional tags, INR currency formatting, and clean status columns.',
    previewType: 'sales-tracker',
    tools: ['Google Sheets Data Entry', 'Data Organization'],
    rowsLabel: 'Fictional Demo · Sales Log',
    isSample: true,
  },
  {
    id: 'de-sample-pdf',
    title: 'PDF Invoice to Excel Conversion Sample',
    description: 'Demonstration showing structured tabular line items extracted from a fictional PDF invoice into an editable Excel sheet.',
    previewType: 'pdf-extract',
    tools: ['PDF to Excel Conversion', 'PDF to Word Conversion'],
    rowsLabel: 'Fictional Demo · Invoice Table',
    isSample: true,
  },
];

// Fictional sample rows for Before & After Data Cleaning showcase
export const BEFORE_CLEANING_ROWS = [
  { id: '101', name: '  rohit   sharma ', email: 'ROHIT.S@EXAMPLE.COM', phone: '98765 43210', city: 'agra', date: '5/3/2025', amount: '12500' },
  { id: '102', name: 'neha verma', email: 'neha.v@example.com ', phone: '+91-9123456780', city: 'Jaipur ', date: '2025.03.06', amount: 'Rs.8400' },
  { id: '102', name: 'neha verma', email: 'neha.v@example.com', phone: '9123456780', city: 'jaipur', date: '2025.03.06', amount: 'Rs.8400' },
  { id: '103', name: 'AMIT   GUPTA', email: 'amit.g@EXAMPLE.com', phone: '99887-76655', city: 'DELHI', date: '08-03-25', amount: '15200.5' },
  { id: '104', name: 'priya singh  ', email: '  priya.s@example.com', phone: '9001122334', city: 'noida', date: '09/03/2025', amount: '6,900' },
];

export const AFTER_CLEANING_ROWS = [
  { id: 'CLN-101', name: 'Rohit Sharma', email: 'rohit.s@example.com', phone: '+91 98765 43210', city: 'Agra', date: '2025-03-05', amount: '₹12,500.00' },
  { id: 'CLN-102', name: 'Neha Verma', email: 'neha.v@example.com', phone: '+91 91234 56780', city: 'Jaipur', date: '2025-03-06', amount: '₹8,400.00' },
  { id: 'CLN-103', name: 'Amit Gupta', email: 'amit.g@example.com', phone: '+91 99887 76655', city: 'Delhi', date: '2025-03-08', amount: '₹15,200.50' },
  { id: 'CLN-104', name: 'Priya Singh', email: 'priya.s@example.com', phone: '+91 90011 22334', city: 'Noida', date: '2025-03-09', amount: '₹6,900.00' },
];

export const INVENTORY_SAMPLE_ROWS = [
  { sku: 'PRD-001', item: 'Ceramic Coffee Mug (Blue)', category: 'Homeware', qty: 145, price: '₹350', total: '₹50,750', status: 'In Stock' },
  { sku: 'PRD-002', item: 'Canvas Tote Bag (Large)', category: 'Accessories', qty: 24, price: '₹490', total: '₹11,760', status: 'Low Stock' },
  { sku: 'PRD-003', item: 'Desk Organizer Tray', category: 'Office', qty: 86, price: '₹620', total: '₹53,320', status: 'In Stock' },
  { sku: 'PRD-004', item: 'Glass Water Bottle 750ml', category: 'Homeware', qty: 0, price: '₹540', total: '₹0', status: 'Reorder' },
  { sku: 'PRD-005', item: 'Linen Notebook Set (A5)', category: 'Stationery', qty: 210, price: '₹280', total: '₹58,800', status: 'In Stock' },
];

export const SALES_TRACKER_ROWS = [
  { ref: 'ORD-2401', date: '2025-01-12', client: 'Northstar Traders', region: 'North', units: 40, value: '₹28,000', status: 'Paid' },
  { ref: 'ORD-2402', date: '2025-01-18', client: 'Blueleaf Retail', region: 'West', units: 25, value: '₹18,500', status: 'Paid' },
  { ref: 'ORD-2403', date: '2025-01-24', client: 'Metro Supplies Co.', region: 'East', units: 60, value: '₹41,400', status: 'Pending' },
  { ref: 'ORD-2404', date: '2025-02-02', client: 'Crescent Goods', region: 'South', units: 32, value: '₹22,720', status: 'Paid' },
  { ref: 'ORD-2405', date: '2025-02-09', client: 'Horizon Mart', region: 'North', units: 55, value: '₹36,300', status: 'Paid' },
];

export const PDF_EXTRACT_ROWS = [
  { line: '01', desc: 'Packaging Boxes (Medium 12×8×6)', hsn: '4819', qty: 200, rate: '₹22.00', amount: '₹4,400.00' },
  { line: '02', desc: 'Printed Address Labels (Roll of 500)', hsn: '4821', qty: 10, rate: '₹180.00', amount: '₹1,800.00' },
  { line: '03', desc: 'Eco Packing Tape (48mm × 65m)', hsn: '3919', qty: 30, rate: '₹55.00', amount: '₹1,650.00' },
  { line: '04', desc: 'Protective Kraft Paper Roll', hsn: '4804', qty: 4, rate: '₹420.00', amount: '₹1,680.00' },
];

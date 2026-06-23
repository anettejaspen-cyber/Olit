/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Product, RepairService, Review } from './types';

export const BRAND_CONTACT = {
  name: 'Olit Concept',
  phone: '+234 814 626 5323', // Phone repair / Tech business line example
  instagram: '@olit.concept',
  tiktok: '@olit.concept',
  address: 'Suite 24, Cyber Tech Plaza, Victoria Island, Lagos',
  email: 'hello@olitconcept.com',
  logo: 'https://i.ibb.co/dwM0Gz4V/IMG-20260602-WA0008.jpg',
  workHours: 'Mon - Sat: 9:00 AM - 7:00 PM',
};

export const REPAIR_SERVICES: RepairService[] = [
  {
    id: 's1',
    title: 'Expert Screen Replacement',
    description: 'Cracked outer glass or bleeding OLED? We mount original-grade custom OLED displays with true depth support and complete lifetime touch-sensitivity guarantees.',
    iconName: 'Smartphone',
    basePrice: 45000, // Represented in NGN or custom currency support, let's provide dual currency formatting ($ / ₦)
    estimatedTime: '30 - 45 Mins',
  },
  {
    id: 's2',
    title: 'Precision Battery Restoration',
    description: 'Get your device battery health back to 100%. We install certified safe, premium high-capacity lithium cells with dynamic thermal protection sensors.',
    iconName: 'BatteryCharging',
    basePrice: 18000,
    estimatedTime: '20 Mins',
  },
  {
    id: 's3',
    title: 'Advanced Water & Liquid Diagnostics',
    description: 'Accidentally dropped your phone in water? Using deep ultrasonic cleaning systems, chemical wash formulas, and microscope-guided chip restoration.',
    iconName: 'Droplet',
    basePrice: 25000,
    estimatedTime: '2 - 4 Hours',
  },
  {
    id: 's4',
    title: 'Motherboard IC Level Micro-Soldering',
    description: 'We solve complex issues like loop starts, dead power circuits, display IC faults, and network issues on our micro-repair stereoscopic workbench.',
    iconName: 'Cpu',
    basePrice: 55000,
    estimatedTime: 'Same Day',
  },
  {
    id: 's5',
    title: 'Charging Port & Speaker Overhaul',
    description: 'Fix unstable charging connections, clogged sound grilles, or muffled microphones using premium dustproof structural replacements.',
    iconName: 'Zap',
    basePrice: 15000,
    estimatedTime: '30 Mins',
  },
];

export const PRODUCTS: Product[] = [
  {
    id: 'p1',
    name: 'Olit Premium Refurbished iPhone 15 Pro Max',
    price: 1150000, // Sleek NGN pricing with $ conversion equivalent displayed
    originalPrice: 1300000,
    rating: 4.9,
    reviewCount: 148,
    category: 'phone',
    image: 'https://i.ibb.co/wNN3KfQF/IMG-20260602-WA0006.jpg', // Provided Premium smartphone display image
    tag: 'Creator Choice',
    description: 'Fully certified luxury refurbished iPhone 15 Pro Max with 100% genuine parts, restored ceramic shield display, and 12-month Olit Armor Guarantee. Tested to perfection.',
    features: ['Grade A+++ Pristine State', '95%+ Battery capacity guaranteed', 'Includes custom luxury charger packaging', 'Unlocked to all network operators'],
    colors: ['Titanium Gray', 'Cyber Black', 'Luxe Gold'],
  },
  {
    id: 'p2',
    name: 'Samsung Galaxy S24 Ultra Elite Series',
    price: 1250000,
    originalPrice: 1400000,
    rating: 5.0,
    reviewCount: 92,
    category: 'phone',
    image: 'https://i.ibb.co/cHzPLT9/IMG-20260602-WA0011.jpg', // Provided gorgeous smartphone unboxing unboxed look
    tag: 'New Arrival',
    description: 'Experience top tier productivity. Genuine Olit Concept imported Galaxy S24 Ultra with zero scratches, fully checked motherboard, complete with screen armor and original S-Pen.',
    features: ['Snapdragon 8 Gen 3 for Galaxy', 'Pristine Armor Aluminum frame', 'Dynamic AMOLED 2X Display', 'Includes Olit Armor Tempered Glass free'],
    colors: ['Titanium Yellow', 'Titanium Black', 'Cyber Grey'],
  },
  {
    id: 'p4',
    name: 'Olit Cyber Shield Carbon Armor Case',
    price: 18500,
    originalPrice: 25000,
    rating: 4.8,
    reviewCount: 230,
    category: 'accessory',
    image: 'https://i.ibb.co/84PmF62k/IMG-20260602-WA0007.jpg', // Provided device/accessories on workspace
    tag: 'Trending',
    description: 'Military grade pure aramid carbon fiber case. Precision laser cuts, embedded MagSafe structural magnet rings, and raised titanium alloy lens protection bezels.',
    features: ['Genuine Aramid Carbon Fiber', 'Dual structural shock-pads built-in', 'Powerful N52 MagSafe Ring', 'Weighs only 12 grams'],
    colors: ['Carbon Matte Black', 'Aramid Gold Wave', 'Cyber Blue Matrix'],
  },
  {
    id: 'p3',
    name: 'Olit Ultra-Sync Studio Accessory Pack',
    price: 45000,
    originalPrice: 60000,
    rating: 4.9,
    reviewCount: 82,
    category: 'accessory',
    image: 'https://i.ibb.co/XZxWmTpq/IMG-20260602-WA0010.jpg', // Provided premium unbox accessories view
    tag: 'Bundle Deal',
    description: 'The ultimate creator accessories arsenal. Includes are 120W GaN Super Charger, ultra-elastic liquid silicone braided Type-C line, and Magnetic Ring Multi-Stand.',
    features: ['120W Multiport Charging dock', 'Liquid Silicone durability test rated', 'N52 ring kickstand attachment', 'Heat dissipation materials'],
  },
];

export const CUSTOMER_REVIEWS: Review[] = [
  {
    id: 'r1',
    author: 'Kelechi O.',
    rating: 5,
    comment: 'Olit Concept is the absolute best! I thought my phone was completely dead after dropped in water. They restored my board and screen in less than 3 hours. True lifesavers!',
    date: '3 days ago',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=80',
    socialHandle: '@kel_tech_creator',
    verified: true,
  },
  {
    id: 'r2',
    author: 'Amara N.',
    rating: 5,
    comment: 'Stunning customer service on Instagram! Order shipped same day to Abuja. The refurbished iPhone 15 Pro Max feels brand new, not even a microscopic scratch. Extremely professional.',
    date: '1 week ago',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&auto=format&fit=crop&q=80',
    socialHandle: '@amara_luxe',
    verified: true,
  },
  {
    id: 'r3',
    author: 'Tobi S.',
    rating: 5,
    comment: 'Changed my shattered screen at their Victoria Island suite. The display colors match the original exactly. The 3D touch is flawless. I highly recommend Olit Concept!',
    date: '2 weeks ago',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&auto=format&fit=crop&q=80',
    socialHandle: '@tobi_oluwayomi',
    verified: true,
  },
];

export const SOCIAL_GRID_POSTS = [
  {
    id: 'posts_1',
    type: 'reel',
    views: '112K',
    likes: '14.2K',
    url: 'https://i.ibb.co/wNN3KfQF/IMG-20260602-WA0006.jpg',
    caption: 'Satisfying screen unboxing and premium TrueTone display calibrated to perfection! ⚡🛠️ #OlitConcept #PhoneRepair #LagosTech',
  },
  {
    id: 'posts_2',
    type: 'tiktok',
    views: '245K',
    likes: '35.1K',
    url: 'https://i.ibb.co/84PmF62k/IMG-20260602-WA0007.jpg',
    caption: 'Checking the internal chips under microscope. We solder precise power IC line elements with 0.02mm micro wire. 🔬🔥 #TechFix #MicroSolder',
  },
  {
    id: 'posts_3',
    type: 'reel',
    views: '89K',
    likes: '9.8K',
    url: 'https://i.ibb.co/cHzPLT9/IMG-20260602-WA0011.jpg',
    caption: 'Unboxing the Titanium S24 Ultra in pristine grade quality. Fully serviced, polished, and ready for dispatch. 🌟📱 #S24Ultra #Unboxing',
  },
  {
    id: 'posts_4',
    type: 'tiktok',
    views: '154K',
    likes: '22.3K',
    url: 'https://i.ibb.co/XZxWmTpq/IMG-20260602-WA0010.jpg',
    caption: 'Which phone accessory is your absolute daily carry? Highlighting our 120W GaN Creator pack! 🔋🔌 #ChargerTech #DeskSetup',
  },
];

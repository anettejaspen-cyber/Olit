/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Smartphone,
  BatteryCharging,
  Droplet,
  Cpu,
  Zap,
  Star,
  ShieldCheck,
  Clock,
  Check,
  ShoppingBag,
  X,
  Menu,
  Flame,
  ArrowRight,
  Instagram,
  Phone,
  Mail,
  MapPin,
  Calendar,
  Heart,
  Share2,
  Sparkles,
  Filter,
  CheckCircle,
  ChevronDown,
  MessageSquare,
  BadgeAlert,
  Send,
  ThumbsUp,
  Eye,
  Plus,
  Minus,
  CheckCircle2,
  Lock,
  Search
} from 'lucide-react';
import { BRAND_CONTACT, REPAIR_SERVICES, PRODUCTS, CUSTOMER_REVIEWS, SOCIAL_GRID_POSTS } from './data';
import { Product, CartItem, BookingState, RepairService } from './types';

export default function App() {
  // Navigation & UI States
  const [activeTab, setActiveTab] = useState<'all' | 'phone' | 'accessory'>('all');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  // Cart State
  const [cart, setCart] = useState<CartItem[]>([]);
  const [likedProducts, setLikedProducts] = useState<string[]>([]);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Interactive Booking Engine State
  const [selectedBrand, setSelectedBrand] = useState('Apple');
  const [selectedModel, setSelectedModel] = useState('iPhone 15 Pro Max');
  const [selectedIssueId, setSelectedIssueId] = useState('s1');
  const [bookingName, setBookingName] = useState('');
  const [bookingPhone, setBookingPhone] = useState('');
  const [bookingDate, setBookingDate] = useState('2026-06-25');
  const [bookingTime, setBookingTime] = useState('11:00');
  const [generatedTicket, setGeneratedTicket] = useState<any | null>(null);
  const [isSubmittingBooking, setIsSubmittingBooking] = useState(false);

  // Social Modal Viewer
  const [selectedSocialPost, setSelectedSocialPost] = useState<any | null>(null);

  // Newsletter state
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterSubscribed, setNewsletterSubscribed] = useState(false);

  // Quick View Product state
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [selectedColor, setSelectedColor] = useState<string>('');

  // Repair Brand and model directories list
  const BRAND_MODELS: Record<string, string[]> = {
    Apple: ['iPhone 15 Pro Max', 'iPhone 15 Pro', 'iPhone 14 Pro Max', 'iPhone 13', 'iPhone 12', 'iPad Pro M4', 'Apple Watch Series 9'],
    Samsung: ['Galaxy S24 Ultra', 'Galaxy S23 Ultra', 'Galaxy Z Fold 5', 'Galaxy A54 5H', 'Galaxy Tab S9'],
    Google: ['Pixel 8 Pro', 'Pixel 7 Pro', 'Pixel 6a'],
    Xiaomi: ['Xiaomi 14 Ultra', 'Redmi Note 13 Pro', 'Poco F5'],
  };

  // Scroll detection for glassy styling
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Show dynamic custom notifications
  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 4000);
  };

  // Like Toggle
  const toggleLike = (productId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (likedProducts.includes(productId)) {
      setLikedProducts(likedProducts.filter(id => id !== productId));
      showToast('Removed from luxury saved closet.');
    } else {
      setLikedProducts([...likedProducts, productId]);
      showToast('Added to your luxury wishlist! ♡');
    }
  };

  // Cart Handlers
  const addToCart = (product: Product, color?: string) => {
    const colorSelected = color || product.colors?.[0] || 'Default';
    const existingIndex = cart.findIndex(
      item => item.product.id === product.id && item.selectedColor === colorSelected
    );

    if (existingIndex > -1) {
      const updated = [...cart];
      updated[existingIndex].quantity += 1;
      setCart(updated);
    } else {
      setCart([...cart, { product, quantity: 1, selectedColor: colorSelected }]);
    }
    showToast(`Added ${product.name} (${colorSelected}) to cart successfully.`);
  };

  const updateCartQuantity = (index: number, delta: number) => {
    const updated = [...cart];
    updated[index].quantity += delta;
    if (updated[index].quantity <= 0) {
      updated.splice(index, 1);
      showToast('Item removed from cart.');
    }
    setCart(updated);
  };

  const getCartTotal = () => {
    return cart.reduce((total, item) => total + item.product.price * item.quantity, 0);
  };

  // Dynamic booking state calculation
  const currentServiceSelected = REPAIR_SERVICES.find(s => s.id === selectedIssueId) || REPAIR_SERVICES[0];
  const calculatedRepairCost = currentServiceSelected.basePrice;

  // Simulate premium booking receipt generation
  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!bookingName || !bookingPhone) {
      showToast('Please type in your Name and active Phone Number.');
      return;
    }

    setIsSubmittingBooking(true);
    setTimeout(() => {
      const randomTicketId = `OLIT-${Math.floor(100000 + Math.random() * 900000)}`;
      const technicianList = ['Adebayo T.', 'Chioma A.', 'Musa I.', 'Olit Specialist Team'];
      const randomTechnician = technicianList[Math.floor(Math.random() * technicianList.length)];
      
      setGeneratedTicket({
        id: randomTicketId,
        brand: selectedBrand,
        model: selectedModel,
        serviceName: currentServiceSelected.title,
        priceEstimate: calculatedRepairCost,
        duration: currentServiceSelected.estimatedTime,
        clientName: bookingName,
        phone: bookingPhone,
        date: bookingDate,
        time: bookingTime,
        assignedTechnician: randomTechnician,
        warrantyPeriod: '180 Days "Olit Shield" Warranty',
      });
      setIsSubmittingBooking(false);
      showToast('📅 Repair Slot Secured! Ticket generated successfully.');
    }, 1200);
  };

  // Simulate beautiful order checkout
  const handleCheckoutSubmit = () => {
    showToast('🚀 VIP Dispatch Order Initiated! We will contact you via phone within 15 minutes.');
    setCart([]);
    setCartOpen(false);
  };

  return (
    <div className="relative min-h-screen text-gray-100 font-sans bg-[#050505] overflow-hidden" id="olit-root">
      {/* Absolute Tech Glow Orbs */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-gradient-to-r from-tech-blue/10 to-tech-purple/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute top-1/3 right-10 w-[400px] h-[400px] bg-gradient-to-r from-tech-pink/5 to-tech-blue/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-10 w-[600px] h-[600px] bg-gradient-to-r from-tech-purple/5 to-tech-neon/5 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute inset-0 bg-grid pointer-events-none" />

      {/* STICKY GLASSMORPHISM HEADER */}
      <header
        id="navbar-header"
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          isScrolled
            ? 'py-3 glass shadow-lg'
            : 'py-5 bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between">
          <a href="#olit-root" className="flex items-center gap-3 group">
            <img
              src={BRAND_CONTACT.logo}
              alt="Olit Concept Logo"
              id="brand-logo"
              className="w-10 h-10 rounded-full object-cover border border-white/20 group-hover:border-white/40 group-hover:scale-105 transition-all duration-300"
              referrerPolicy="no-referrer"
            />
            <div className="flex flex-col">
              <span className="font-display font-extrabold text-lg sm:text-xl tracking-tighter text-white flex items-center gap-1.5 glow-text uppercase">
                OLIT CONCEPT <span className="text-xs bg-cyan-500/10 text-cyan-400 border border-cyan-500/30 px-1.5 py-0.5 rounded font-mono font-medium">Luxe</span>
              </span>
              <span className="text-[10px] text-gray-400 font-mono tracking-widest uppercase">Expert Phone Repair & Sales</span>
            </div>
          </a>

          {/* Regular Navigation Links */}
          <nav className="hidden md:flex items-center gap-8 text-sm font-semibold text-gray-300">
            <a href="#service-calculator" className="hover:text-white hover:underline decoration-cyan-400 underline-offset-8 transition-colors">
              Repairs Booking
            </a>
            <a href="#shop-showcase" className="hover:text-white hover:underline decoration-cyan-400 underline-offset-8 transition-colors">
              Browse Devices
            </a>
            <a href="#brand-showcase-social" className="hover:text-white hover:underline decoration-cyan-400 underline-offset-8 transition-colors">
              Creators Gallery
            </a>
            <a href="#trust-reasons" className="hover:text-white hover:underline decoration-cyan-400 underline-offset-8 transition-colors">
              Our Craft
            </a>
            <a href="#brand-testimonials" className="hover:text-white hover:underline decoration-cyan-400 underline-offset-8 transition-colors">
              Reviews
            </a>
          </nav>

          {/* Action CTAs */}
          <div className="flex items-center gap-4">
            {/* Cart Trigger */}
            <button
              onClick={() => setCartOpen(true)}
              id="header-cart-btn"
              className="relative p-2.5 rounded-full bg-white/5 border border-white/10 hover:bg-white/10 text-gray-300 hover:text-white transition-all cursor-pointer group"
              title="View Cart"
            >
              <ShoppingBag className="w-5 h-5 group-hover:scale-110 transition-transform" />
              {cart.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-gradient-to-r from-red-500 to-pink-500 text-white font-mono text-[10px] w-5 h-5 rounded-full flex items-center justify-center font-bold outline outline-2 outline-slate-950 animate-pulse">
                  {cart.reduce((sum, item) => sum + item.quantity, 0)}
                </span>
              )}
            </button>

            {/* Premium CTA Button */}
            <a
              href="#service-calculator"
              id="header-book-cta"
              className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 rounded-full font-semibold text-sm bg-gradient-to-r from-cyan-500 via-indigo-500 to-purple-600 text-white shadow-lg shadow-cyan-500/20 hover:shadow-cyan-400/40 hover:scale-[1.03] transition-all"
            >
              <Zap className="w-4 h-4 text-amber-300 animate-bounce" />
              <span>Book Custom Repair</span>
            </a>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              id="mobile-menu-btn"
              className="md:hidden p-2 text-gray-300 hover:text-white cursor-pointer"
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>
      </header>

      {/* MOBILE DRAWER */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-x-0 top-[70px] z-30 md:hidden glassmorphism p-6 border-b border-white/15 shadow-2xl rounded-b-2xl"
          >
            <div className="flex flex-col gap-5 text-base font-semibold">
              <a
                href="#service-calculator"
                onClick={() => setMobileMenuOpen(false)}
                className="text-gray-300 hover:text-white flex items-center gap-2"
              >
                <span>🔧 Repairs Calculator</span>
              </a>
              <a
                href="#shop-showcase"
                onClick={() => setMobileMenuOpen(false)}
                className="text-gray-300 hover:text-white flex items-center gap-2"
              >
                <span>📱 Shop Smartphones</span>
              </a>
              <a
                href="#brand-showcase-social"
                onClick={() => setMobileMenuOpen(false)}
                className="text-gray-300 hover:text-white flex items-center gap-2"
              >
                <span>✨ Creators Feed</span>
              </a>
              <a
                href="#trust-reasons"
                onClick={() => setMobileMenuOpen(false)}
                className="text-gray-300 hover:text-white flex items-center gap-2"
              >
                <span>💎 Our Craft</span>
              </a>
              <a
                href="#brand-testimonials"
                onClick={() => setMobileMenuOpen(false)}
                className="text-gray-300 hover:text-white flex items-center gap-2"
              >
                <span>💬 Client Reviews</span>
              </a>

              <hr className="border-white/10 my-1" />

              <a
                href="#service-calculator"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full text-center py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 text-white font-bold flex items-center justify-center gap-2"
              >
                <Zap className="w-4 h-4 text-amber-300" />
                <span>Book Instant Repair</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* TOAST SYSTEM */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: 40, x: '-50%' }}
            animate={{ opacity: 1, y: 0, x: '-50%' }}
            exit={{ opacity: 0, y: 40, x: '-50%' }}
            className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 glassmorphism px-6 py-4 rounded-2xl flex items-center gap-3 border border-cyan-400/30 shadow-[0_0_25px_rgba(6,182,212,0.25)] w-[90%] max-w-md"
          >
            <div className="bg-cyan-500/20 p-2 rounded-full text-cyan-400">
              <Sparkles className="w-5 h-5 animate-spin" />
            </div>
            <p className="text-xs sm:text-sm font-semibold text-white tracking-wide">{toastMessage}</p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* HERO SECTION */}
      <section className="relative pt-28 pb-16 sm:pb-24 px-4 sm:px-6 max-w-7xl mx-auto tech-grid-bg" id="hero-showcase">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Hero text */}
          <div className="lg:col-span-7 flex flex-col items-start text-left z-10">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider bg-gradient-to-r from-indigo-500/20 to-pink-500/20 text-cyan-300 border border-indigo-400/20 mb-6 animate-pulse">
              <Flame className="w-4 h-4 text-amber-400 fill-amber-400" />
              TikTok & Instagram Creator Approved Tech Care
            </span>

            <h1 className="font-display font-extrabold text-4xl sm:text-5xl lg:text-6xl tracking-tight leading-[1.1] text-white">
              Revive Your Tech.<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-indigo-300 to-purple-500 drop-shadow-sm">
                Upgrade Your Style.
              </span>
            </h1>

            <p className="mt-6 text-gray-300 text-sm sm:text-base lg:text-lg leading-relaxed max-w-2xl font-normal">
              Don’t settle for substandard screen glass, leaking batteries, or boring accessories. 
              At <strong className="text-white font-semibold">Olit Concept</strong>, we specialize in luxury structural hardware repair, high-grade verified smartphone sales, and hyper-premium protection armor. Engineered for those who deserve flawless performance.
            </p>

            {/* Quick trust metrics */}
            <div className="flex flex-wrap items-center gap-6 mt-8 p-4 rounded-2xl bg-white/[0.02] border border-white/5 backdrop-blur-sm">
              <div className="flex items-center gap-3">
                <div className="bg-cyan-500/10 p-2 rounded-xl text-cyan-400">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold uppercase text-gray-400">Repairs Warranty</h4>
                  <p className="text-xs text-white uppercase font-bold tracking-tight">180-Days Shield Guarantee</p>
                </div>
              </div>
              <div className="h-6 w-px bg-white/10 hidden sm:block" />
              <div className="flex items-center gap-3">
                <div className="bg-indigo-500/10 p-2 rounded-xl text-indigo-400">
                  <Star className="w-5 h-5 fill-indigo-400" />
                </div>
                <div>
                  <h4 className="text-xs font-bold uppercase text-gray-400">Premium Rating</h4>
                  <p className="text-xs text-white uppercase font-bold tracking-tight">4.9/5 Average Stars</p>
                </div>
              </div>
              <div className="h-6 w-px bg-white/10 hidden sm:block" />
              <div className="flex items-center gap-3">
                <div className="bg-pink-500/10 p-2 rounded-xl text-pink-400">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold uppercase text-gray-400">Express Mode</h4>
                  <p className="text-xs text-white uppercase font-bold tracking-tight">30-Min Walk-In Fix</p>
                </div>
              </div>
            </div>

            {/* Dual Actions CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 mt-8 w-full sm:w-auto">
              <a
                href="#service-calculator"
                className="px-8 py-4 rounded-2xl font-bold bg-gradient-to-r from-cyan-500 via-indigo-500 to-purple-600 text-white shadow-lg shadow-cyan-500/30 hover:shadow-cyan-400/50 hover:scale-[1.03] transition-all text-center flex items-center justify-center gap-3 cursor-pointer group"
              >
                <span>Book Instant Repair</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1.5 transition-transform" />
              </a>
              <a
                href="#shop-showcase"
                className="px-8 py-4 rounded-2xl font-bold bg-white/5 hover:bg-white/10 text-white border border-white/10 hover:border-white/20 transition-all text-center flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Shop Premium Devices</span>
              </a>
            </div>
          </div>

          {/* Interactive Parallax 3D Stack */}
          <div className="lg:col-span-5 relative flex items-center justify-center">
            {/* Visual Backdrops of pure light */}
            <div className="absolute w-[450px] h-[450px] bg-gradient-to-tr from-cyan-500/20 to-purple-500/20 rounded-full blur-[90px] animate-pulse" />

            <div className="relative w-full max-w-[380px] sm:max-w-[420px] lg:max-w-[450px] aspect-[4/5] perspective-1000">
              <motion.div
                initial={{ transform: 'rotateY(10deg) rotateX(10deg)' }}
                whileHover={{ transform: 'rotateY(0deg) rotateX(0deg) scale(1.02)' }}
                transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                className="relative w-full h-full rounded-3xl overflow-hidden shadow-2xl border border-white/10 bg-slate-900 flex flex-col justify-end p-6"
                style={{ transformStyle: 'preserve-3d' }}
              >
                <img
                  src="https://i.ibb.co/wNN3KfQF/IMG-20260602-WA0006.jpg"
                  alt="High tech screen repair Olit Concept"
                  className="absolute inset-0 w-full h-full object-cover opacity-90 transition-transform duration-700 hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                
                {/* Visual Gradients */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />

                {/* Cyber elements embedded in image */}
                <div className="absolute top-4 right-4 bg-slate-900/80 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-cyan-400/30 text-[11px] font-mono font-black text-cyan-400 flex items-center gap-1.5 tracking-tight uppercase">
                  <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
                  Live Diagnostics Active
                </div>

                <div className="relative z-10 p-4 rounded-2xl glassmorphism border border-white/10 shadow-lg">
                  <div className="flex items-center gap-1.5 text-amber-400 text-xs font-extrabold mb-1.5 uppercase tracking-wider">
                    <Sparkles className="w-4 h-4 text-amber-300" />
                    State of the art repairs
                  </div>
                  <h3 className="font-display font-semibold text-lg text-white">Genuine OLED Components</h3>
                  <p className="text-xs text-gray-300 font-light mt-1">Microscopic chip soldering and screen repairs under laser caliber alignments.</p>
                </div>
              </motion.div>

              {/* Float Card Accessory over the image */}
              <motion.div
                animate={{ y: [0, -12, 0] }}
                transition={{ repeat: Infinity, duration: 4.5, ease: 'easeInOut' }}
                className="absolute -bottom-6 -left-8 glassmorphism p-4 rounded-2xl border border-white/10 shadow-2xl flex items-center gap-3.5 max-w-[260px] hidden sm:flex pointer-events-none"
              >
                <img
                  src="https://i.ibb.co/84PmF62k/IMG-20260602-WA0007.jpg"
                  alt="Device Tools accessory"
                  className="w-12 h-12 rounded-xl object-cover border border-white/20"
                  referrerPolicy="no-referrer"
                />
                <div>
                  <h4 className="text-xs font-bold text-white uppercase tracking-tight">Olit Concept Accessories</h4>
                  <div className="flex items-center gap-1 text-[10px] text-cyan-400 mt-0.5">
                    <span className="font-mono">In Stock 5★</span>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* CORE STATS BANNER */}
      <section className="bg-slate-950/40 py-10 border-y border-white/[0.04]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <p className="font-display font-extrabold text-3xl sm:text-4xl text-white">10k+</p>
              <p className="text-xs sm:text-sm text-cyan-400 font-mono uppercase tracking-widest mt-1">Devices Resurrected</p>
            </div>
            <div>
              <p className="font-display font-extrabold text-3xl sm:text-4xl text-white">180d</p>
              <p className="text-xs sm:text-sm text-indigo-400 font-mono uppercase tracking-widest mt-1">Absolute Warranty</p>
            </div>
            <div>
              <p className="font-display font-extrabold text-3xl sm:text-4xl text-white">100%</p>
              <p className="text-xs sm:text-sm text-pink-400 font-mono uppercase tracking-widest mt-1">Original Grade Parts</p>
            </div>
            <div>
              <p className="font-display font-extrabold text-3xl sm:text-4xl text-white">30m</p>
              <p className="text-xs sm:text-sm text-amber-400 font-mono uppercase tracking-widest mt-1">Avg turnaround time</p>
            </div>
          </div>
        </div>
      </section>

      {/* 3D INTERACTIVE CARDS: SERVICES */}
      <section className="py-20 px-4 sm:px-6 max-w-7xl mx-auto" id="three-hoverable-services">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold tracking-widest text-cyan-400 font-mono uppercase">What We Deliver</span>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-white mt-3">
            Elite Smartphone Services & Products
          </h2>
          <p className="text-gray-400 text-sm mt-3.5 leading-relaxed">
            From precision diagnostic repairs to pristine smartphone unboxing, find the best tech experience.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Service Card 1 */}
          <motion.div
            whileHover={{ y: -8 }}
            className="rounded-3xl p-8 glassmorphism-card card-3d flex flex-col justify-between group transition-all duration-300 relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-24 h-24 bg-cyan-500/10 rounded-full blur-2xl group-hover:bg-cyan-500/25 transition-all" />
            <div>
              <div className="w-14 h-14 rounded-2xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400 mb-6 group-hover:scale-110 group-hover:bg-cyan-500 transition-all duration-300">
                <Smartphone className="w-6 h-6 group-hover:text-slate-950" />
              </div>
              <h3 className="font-display font-bold text-xl text-white group-hover:text-cyan-300 transition-colors">Expert Phone Repair</h3>
              <p className="text-sm text-gray-400 mt-3 leading-relaxed">
                Screens, charging ports, camera sensors, or chip micro-soldering. Rest assured with original-spec materials and lifetime quality testing protocols.
              </p>
            </div>
            <a href="#service-calculator" className="mt-8 text-xs font-bold font-mono tracking-widest text-cyan-400 hover:text-white uppercase flex items-center gap-2 group/link">
              <span>Book Appointment</span>
              <ArrowRight className="w-4 h-4 group-hover/link:translate-x-1.5 transition-transform" />
            </a>
          </motion.div>

          {/* Service Card 2 */}
          <motion.div
            whileHover={{ y: -8 }}
            className="rounded-3xl p-8 glassmorphism-card card-3d flex flex-col justify-between group transition-all duration-300 relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-24 h-24 bg-indigo-500/10 rounded-full blur-2xl group-hover:bg-indigo-500/25 transition-all" />
            <div>
              <div className="w-14 h-14 rounded-2xl bg-indigo-500/10 border border-indigo-500/30 flex items-center justify-center text-indigo-400 mb-6 group-hover:scale-110 group-hover:bg-indigo-500 transition-all duration-300">
                <Sparkles className="w-6 h-6 group-hover:text-slate-950" />
              </div>
              <h3 className="font-display font-bold text-xl text-white group-hover:text-indigo-300 transition-colors">Premium Devices</h3>
              <p className="text-sm text-gray-400 mt-3 leading-relaxed">
                We trade and sell pristine iPhones and premium Android devices in Grade-A condition. Fully verified face-ID, TrueTone, and high-health battery cells.
              </p>
            </div>
            <a href="#shop-showcase" className="mt-8 text-xs font-bold font-mono tracking-widest text-indigo-400 hover:text-white uppercase flex items-center gap-2 group/link">
              <span>View Latest Stocks</span>
              <ArrowRight className="w-4 h-4 group-hover/link:translate-x-1.5 transition-transform" />
            </a>
          </motion.div>

          {/* Service Card 3 */}
          <motion.div
            whileHover={{ y: -8 }}
            className="rounded-3xl p-8 glassmorphism-card card-3d flex flex-col justify-between group transition-all duration-300 relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-24 h-24 bg-pink-500/10 rounded-full blur-2xl group-hover:bg-pink-500/25 transition-all" />
            <div>
              <div className="w-14 h-14 rounded-2xl bg-pink-500/10 border border-pink-500/30 flex items-center justify-center text-pink-400 mb-6 group-hover:scale-110 group-hover:bg-pink-500 transition-all duration-300">
                <BatteryCharging className="w-6 h-6 group-hover:text-slate-950" />
              </div>
              <h3 className="font-display font-bold text-xl text-white group-hover:text-pink-300 transition-colors">Quality Accessories</h3>
              <p className="text-sm text-gray-400 mt-3 leading-relaxed">
                Experience high-performance carbon protective shells, original GaN quick-chargers, magnetic armor stands, and high-responsiveness audio items.
              </p>
            </div>
            <a href="#shop-showcase" className="mt-8 text-xs font-bold font-mono tracking-widest text-pink-400 hover:text-white uppercase flex items-center gap-2 group/link">
              <span>Browse Accessories</span>
              <ArrowRight className="w-4 h-4 group-hover/link:translate-x-1.5 transition-transform" />
            </a>
          </motion.div>
        </div>
      </section>

      {/* DYNAMIC SERVICE CALCULATOR & MOCK BOOKING TICKET ENGINE */}
      <section className="py-20 px-4 sm:px-6 bg-gradient-to-b from-slate-950/80 via-slate-900/40 to-[#030712] relative" id="service-calculator">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-12">
          {/* Form Side */}
          <div className="w-full lg:w-7/12 flex flex-col justify-center">
            <span className="text-xs font-bold tracking-widest text-indigo-400 font-mono uppercase">Instant Cost Estimator</span>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-white mt-2">
              Book Your Repair Online
            </h2>
            <p className="text-gray-400 text-sm mt-3 leading-relaxed max-w-xl">
              Select your smartphone model and chosen service. Our smart matrix instantly drafts diagnostic duration, specialist allocation, and original-parts cost estimates.
            </p>

            <form onSubmit={handleBookingSubmit} className="mt-8 space-y-6">
              {/* Brand Selector */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {Object.keys(BRAND_MODELS).map((brand) => (
                  <button
                    key={brand}
                    type="button"
                    onClick={() => {
                      setSelectedBrand(brand);
                      setSelectedModel(BRAND_MODELS[brand][0]);
                    }}
                    className={`py-3.5 px-4 rounded-2xl font-bold text-sm tracking-wide transition-all border outline-none ${
                      selectedBrand === brand
                        ? 'bg-cyan-500/20 border-cyan-400 text-white shadow-[0_0_15px_rgba(6,182,212,0.15)]Scale'
                        : 'bg-white/[0.02] border-white/5 text-gray-400 hover:bg-white/5 hover:text-white'
                    }`}
                  >
                    {brand}
                  </button>
                ))}
              </div>

              {/* Model and Issue selections */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-bold font-mono tracking-wider uppercase text-gray-400 mb-2">Device Model</label>
                  <div className="relative">
                    <select
                      value={selectedModel}
                      onChange={(e) => setSelectedModel(e.target.value)}
                      className="w-full px-4 py-3.5 rounded-xl bg-slate-950 border border-white/10 text-white font-semibold text-sm appearance-none focus:border-cyan-400 outline-none"
                    >
                      {BRAND_MODELS[selectedBrand].map((model) => (
                        <option key={model} value={model}>
                          {model}
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="absolute right-4 top-4 w-4 h-4 text-gray-400 pointer-events-none" />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold font-mono tracking-wider uppercase text-gray-400 mb-2">Service Needed</label>
                  <div className="relative">
                    <select
                      value={selectedIssueId}
                      onChange={(e) => setSelectedIssueId(e.target.value)}
                      className="w-full px-4 py-3.5 rounded-xl bg-slate-950 border border-white/10 text-white font-semibold text-sm appearance-none focus:border-cyan-400 outline-none"
                    >
                      {REPAIR_SERVICES.map((srv) => (
                        <option key={srv.id} value={srv.id}>
                          {srv.title}
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="absolute right-4 top-4 w-4 h-4 text-gray-400 pointer-events-none" />
                  </div>
                </div>
              </div>

              {/* Customer quick contact fields */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-bold font-mono tracking-wider uppercase text-gray-400 mb-2">Your Full Name</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Kolawole Davies"
                    value={bookingName}
                    onChange={(e) => setBookingName(e.target.value)}
                    className="w-full px-4 py-3.5 rounded-xl bg-slate-950 border border-white/10 text-white text-sm focus:border-cyan-400 outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold font-mono tracking-wider uppercase text-gray-400 mb-2">Mobile Phone Number</label>
                  <input
                    type="tel"
                    required
                    placeholder="e.g. +234 803 123 4567"
                    value={bookingPhone}
                    onChange={(e) => setBookingPhone(e.target.value)}
                    className="w-full px-4 py-3.5 rounded-xl bg-slate-950 border border-white/10 text-white text-sm focus:border-cyan-400 outline-none"
                  />
                </div>
              </div>

              {/* Day and time slots */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-bold font-mono tracking-wider uppercase text-gray-400 mb-2">Preferred Reservation Date</label>
                  <input
                    type="date"
                    required
                    value={bookingDate}
                    onChange={(e) => setBookingDate(e.target.value)}
                    className="w-full px-4 py-3.5 rounded-xl bg-slate-950 border border-white/10 text-white text-sm focus:border-cyan-400 outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold font-mono tracking-wider uppercase text-gray-400 mb-2">Preferred Arrival Time</label>
                  <select
                    value={bookingTime}
                    onChange={(e) => setBookingTime(e.target.value)}
                    className="w-full px-4 py-3.5 rounded-xl bg-slate-950 border border-white/10 text-white font-semibold text-sm focus:border-cyan-400 outline-none"
                  >
                    <option value="09:00">09:00 AM (Early Booking)</option>
                    <option value="11:00">11:00 AM (Recommended)</option>
                    <option value="13:00">01:00 PM</option>
                    <option value="15:00">03:00 PM</option>
                    <option value="17:00">05:00 PM (Late Shift)</option>
                  </select>
                </div>
              </div>

              {/* Submit CTA */}
              <button
                type="submit"
                disabled={isSubmittingBooking}
                className="w-full py-4 rounded-xl font-bold bg-gradient-to-r from-indigo-500 via-cyan-500 to-teal-500 text-white transition-all cursor-pointer flex items-center justify-center gap-3 shadow-lg shadow-indigo-500/20 hover:scale-[1.01]"
              >
                {isSubmittingBooking ? (
                  <>
                    <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    <span>Synchronizing Secure Reservation...</span>
                  </>
                ) : (
                  <>
                    <Calendar className="w-5 h-5 text-amber-300" />
                    <span>Generate Repair Ticket & Secure Dispatch slot</span>
                  </>
                )}
              </button>
            </form>
          </div>

          {/* Ticket Receipt Visual Overlay */}
          <div className="w-full lg:w-5/12 flex items-start justify-center relative">
            <div className="absolute top-2 w-[85%] h-[95%] bg-indigo-500/5 rounded-3xl blur-3xl pointer-events-none" />

            {generatedTicket ? (
              /* REAL INTERACTIVE APPLE STORE CARD PREVIEW */
              <motion.div
                initial={{ rotate: -2, scale: 0.95, opacity: 0 }}
                animate={{ rotate: 1, scale: 1, opacity: 1 }}
                className="w-full max-w-[400px] bg-gradient-to-b from-gray-900 to-black rounded-3xl border border-cyan-400/40 p-6 shadow-2xl relative overflow-hidden"
              >
                {/* Simulated punch holes */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-40 h-5 bg-[#030712] rounded-b-xl border-x border-b border-white/10" />
                <div className="text-center pt-5">
                  <div className="text-2xl font-display font-black tracking-widest text-cyan-400">OLIT CONCEPT</div>
                  <span className="text-[10px] text-gray-500 font-mono tracking-widest uppercase">Repairs & Diagnostics Desk</span>
                </div>

                {/* Simulated barcode */}
                <div className="my-6 bg-white/5 p-4 rounded-2xl border border-white/10 text-center flex flex-col items-center">
                  <div className="text-[10px] text-cyan-400 font-mono tracking-widest uppercase mb-2">Reservation Token Secured</div>
                  <div className="font-mono text-xl font-extrabold text-white tracking-widest">{generatedTicket.id}</div>
                  {/* Generated mini Barcode rows for tech feeling */}
                  <div className="flex gap-[2px] h-10 mt-3 w-4/5 justify-center opacity-70">
                    {[1,2,1,4,2,3,1,2,4,2,1,3,1,1,2,3,4,1,2,1,2,4,2,1,1].map((w, idx) => (
                      <div key={idx} className="bg-white" style={{ width: `${w}px` }} />
                    ))}
                  </div>
                </div>

                <div className="space-y-4 text-xs font-mono">
                  <div className="flex justify-between border-b border-white/5 pb-2">
                    <span className="text-gray-400 uppercase">CLIENT:</span>
                    <span className="text-white font-bold">{generatedTicket.clientName}</span>
                  </div>
                  <div className="flex justify-between border-b border-white/5 pb-2">
                    <span className="text-gray-400 uppercase">PHONE:</span>
                    <span className="text-white font-bold">{generatedTicket.phone}</span>
                  </div>
                  <div className="flex justify-between border-b border-white/5 pb-2">
                    <span className="text-gray-400 uppercase">BRAND & MODEL:</span>
                    <span className="text-white font-bold">{generatedTicket.brand} {generatedTicket.model}</span>
                  </div>
                  <div className="flex justify-between border-b border-white/5 pb-2">
                    <span className="text-gray-400 uppercase">DIAGNOSIS TYPE:</span>
                    <span className="text-indigo-400 font-bold">{generatedTicket.serviceName}</span>
                  </div>
                  <div className="flex justify-between border-b border-white/5 pb-2">
                    <span className="text-gray-400 uppercase">ESTIMATED PRICE:</span>
                    <span className="text-amber-400 font-extrabold text-sm">₦{generatedTicket.priceEstimate.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between border-b border-white/5 pb-2">
                    <span className="text-gray-400 uppercase">DURATION MODE:</span>
                    <span className="text-green-400 font-bold">{generatedTicket.duration}</span>
                  </div>
                  <div className="flex justify-between border-b border-white/5 pb-2">
                    <span className="text-gray-400 uppercase">APPOINTMENT SLOT:</span>
                    <span className="text-white font-bold">{generatedTicket.date} @ {generatedTicket.time}</span>
                  </div>
                  <div className="flex justify-between border-b border-white/5 pb-2">
                    <span className="text-gray-400 uppercase">TECHNICIAN:</span>
                    <span className="text-cyan-300 font-bold">{generatedTicket.assignedTechnician}</span>
                  </div>
                </div>

                <div className="mt-6 p-3 rounded-xl bg-cyan-500/5 border border-cyan-500/20 text-center text-[10px] text-cyan-400 flex items-center justify-center gap-1.5 font-mono">
                  <CheckCircle2 className="w-5 h-5 shrink-0" />
                  <span>Bring this ticket code on screen for walk-in 10% discount!</span>
                </div>

                <div className="mt-4 flex gap-2">
                  <button
                    onClick={() => {
                      window.print();
                    }}
                    className="flex-1 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-white text-xs font-bold border border-white/10 transition-all cursor-pointer"
                  >
                    Print PDF
                  </button>
                  <button
                    onClick={() => setGeneratedTicket(null)}
                    className="flex-1 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-600 text-slate-950 font-bold text-xs transition-all cursor-pointer"
                  >
                    Book Another Device
                  </button>
                </div>
              </motion.div>
            ) : (
              /* IDLE STATE SPECIFICATION SLIDE */
              <div className="w-full max-w-[400px] rounded-3xl p-6 bg-slate-900/60 border border-white/5 flex flex-col justify-between h-full min-h-[420px]">
                <div className="space-y-4">
                  <span className="text-[10px] tracking-widest font-mono text-cyan-400 font-extrabold uppercase">Dynamic Live Diagnostics</span>
                  <h3 className="font-display font-bold text-2xl text-white">Olit Concept Repair Lab</h3>
                  <p className="text-xs text-gray-400 leading-relaxed">
                    Check screen components down to pixel brightness level. We employ dust-free chambers and high caliber microscope rigs for absolute electronic board repairs.
                  </p>

                  <div className="space-y-3 pt-4">
                    {REPAIR_SERVICES.map((srv) => (
                      <div
                        key={srv.id}
                        onClick={() => setSelectedIssueId(srv.id)}
                        className={`p-3 rounded-2xl border transition-all cursor-pointer flex items-center justify-between ${
                          selectedIssueId === srv.id
                            ? 'bg-cyan-500/10 border-cyan-400/40 text-white font-semibold'
                            : 'bg-white/[0.01] border-white/5 text-gray-400 hover:bg-white/[0.04]'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <div className={`p-2 rounded-lg ${selectedIssueId === srv.id ? 'bg-cyan-500/20 text-cyan-400' : 'bg-white/5 text-gray-400'}`}>
                            {srv.iconName === 'Smartphone' && <Smartphone className="w-4 h-4" />}
                            {srv.iconName === 'BatteryCharging' && <BatteryCharging className="w-4 h-4" />}
                            {srv.iconName === 'Droplet' && <Droplet className="w-4 h-4" />}
                            {srv.iconName === 'Cpu' && <Cpu className="w-4 h-4" />}
                            {srv.iconName === 'Zap' && <Zap className="w-4 h-4" />}
                          </div>
                          <div>
                            <p className="text-xs text-white leading-normal font-semibold">{srv.title}</p>
                            <p className="text-[10px] text-gray-400 font-mono">Estimate: {srv.estimatedTime}</p>
                          </div>
                        </div>
                        <span className="text-xs font-mono font-black text-cyan-400">₦{srv.basePrice.toLocaleString()}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="border-t border-white/5 pt-4 mt-6 flex justify-between items-center text-xs text-gray-400 bg-white/[0.01] p-3 rounded-xl border border-white/5">
                  <span>Selected Total Estimate:</span>
                  <span className="text-lg font-mono font-extrabold text-amber-400">₦{calculatedRepairCost.toLocaleString()}</span>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* FILTERABLE SHOP SHOWCASE AND ADD-TO-CART ENGINE */}
      <section className="py-20 px-4 sm:px-6 max-w-7xl mx-auto" id="shop-showcase">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-6">
          <div>
            <span className="text-xs font-bold tracking-widest text-cyan-400 font-mono uppercase">Premium Catalog</span>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-white mt-1">
              Shop Certified Devices & Gear
            </h2>
            <p className="text-gray-400 text-sm mt-2 max-w-xl">
              Strictly selected premium and unboxed smartphones, fast chargers, military standard MagSafe carbon shield armor, and exclusive bundles. Fully verified.
            </p>
          </div>

          {/* Filtering controls */}
          <div className="flex gap-2 p-1.5 rounded-full bg-slate-950 border border-white/5 shrink-0 self-start md:self-end">
            <button
              onClick={() => setActiveTab('all')}
              className={`px-5 py-2 rounded-full text-xs font-bold transition-all ${
                activeTab === 'all' ? 'bg-cyan-500 text-slate-950 shadow-md shadow-cyan-500/20' : 'text-gray-400 hover:text-white'
              }`}
            >
              All Items
            </button>
            <button
              onClick={() => setActiveTab('phone')}
              className={`px-5 py-2 rounded-full text-xs font-bold transition-all ${
                activeTab === 'phone' ? 'bg-cyan-500 text-slate-950 shadow-md shadow-cyan-500/20' : 'text-gray-400 hover:text-white'
              }`}
            >
              Certified Phones
            </button>
            <button
              onClick={() => setActiveTab('accessory')}
              className={`px-5 py-2 rounded-full text-xs font-bold transition-all ${
                activeTab === 'accessory' ? 'bg-cyan-500 text-slate-950 shadow-md shadow-cyan-500/20' : 'text-gray-400 hover:text-white'
              }`}
            >
              Tech Accessories
            </button>
          </div>
        </div>

        {/* Product Catalog Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {PRODUCTS.filter(p => activeTab === 'all' || p.category === activeTab).map((product) => (
            <motion.div
              key={product.id}
              layout
              whileHover={{ y: -6 }}
              className="rounded-3xl overflow-hidden glassmorphism-card card-3d border border-white/10 group transition-all duration-300 flex flex-col justify-between"
            >
              {/* Image box */}
              <div className="relative aspect-[4/3] bg-slate-900 overflow-hidden cursor-pointer" onClick={() => { setQuickViewProduct(product); setSelectedColor(''); }}>
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                
                {/* Image overlay with linear depth gradients */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/40 via-transparent to-transparent" />

                {/* Tags custom label */}
                {product.tag && (
                  <span className="absolute top-4 left-4 inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-black uppercase text-slate-950 font-mono tracking-wider bg-gradient-to-r from-amber-300 to-amber-500 shadow-md">
                    <Flame className="w-3.5 h-3.5" />
                    {product.tag}
                  </span>
                )}

                {/* Love and save buttons */}
                <button
                  onClick={(e) => toggleLike(product.id, e)}
                  className="absolute top-4 right-4 p-2.5 rounded-full bg-slate-950/75 backdrop-blur-md border border-white/10 text-gray-300 hover:text-red-400 transition-colors cursor-pointer"
                  title="Save item"
                >
                  <Heart className={`w-4 h-4 ${likedProducts.includes(product.id) ? 'fill-red-500 text-red-500' : ''}`} />
                </button>
              </div>

              {/* Product Specifications Content */}
              <div className="p-6 flex flex-col justify-between flex-1">
                <div>
                  {/* Category & stars */}
                  <div className="flex items-center justify-between text-xs text-gray-400 font-mono mb-2">
                    <span className="uppercase text-cyan-400 tracking-wider font-extrabold">{product.category}</span>
                    <div className="flex items-center gap-1 text-amber-400">
                      <Star className="w-3.5 h-3.5 fill-amber-400" />
                      <span className="font-bold text-white text-[11px]">{product.rating}</span>
                      <span className="text-gray-500 text-[10px]">({product.reviewCount})</span>
                    </div>
                  </div>

                  <h3 className="font-display font-semibold text-base text-white tracking-tight leading-snug group-hover:text-cyan-300 transition-colors line-clamp-2">
                    {product.name}
                  </h3>
                  
                  {/* Subtle features bullets */}
                  <ul className="text-[11px] text-gray-400 mt-3 space-y-1">
                    {product.features.slice(0, 3).map((f, idx) => (
                      <li key={idx} className="flex items-center gap-1.5">
                        <Check className="w-3.5 h-3.5 text-indigo-400 shrink-0" />
                        <span className="line-clamp-1">{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 pt-4 border-t border-white/5">
                  <div className="flex justify-between items-center mb-4">
                    <div className="flex flex-col">
                      {product.originalPrice && (
                        <span className="text-xs text-gray-500 line-through font-mono">
                          ₦{product.originalPrice.toLocaleString()}
                        </span>
                      )}
                      <span className="text-lg font-mono font-extrabold text-white tracking-tight">
                        ₦{product.price.toLocaleString()}
                      </span>
                    </div>
                    {product.colors && (
                      <div className="flex gap-1.5">
                        {product.colors.map(col => (
                          <span
                            key={col}
                            className="w-3.5 h-3.5 rounded-full border border-white/20"
                            style={{
                              backgroundColor: col === 'Titanium Gray' || col === 'Cyber Grey' ? '#6b7280' :
                                              col === 'Cyber Black' || col === 'Carbon Matte Black' ? '#111827' :
                                              col === 'Luxe Gold' || col === 'Aramid Gold Wave' ? '#fbbf24' :
                                              col === 'Titanium Yellow' ? '#eab308' : '#3b82f6'
                            }}
                            title={col}
                          />
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Add action */}
                  <button
                    onClick={() => addToCart(product)}
                    className="w-full py-3 rounded-2xl bg-white/5 hover:bg-cyan-500 hover:text-slate-950 font-bold text-xs tracking-wider uppercase border border-white/10 hover:border-transparent cursor-pointer flex items-center justify-center gap-2.5 transition-all text-white"
                  >
                    <ShoppingBag className="w-4 h-4 shrink-0" />
                    <span>Add to dispatch cart</span>
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* LUXURY BRANDS PARALLAX & TRUST BANNER */}
      <section className="py-20 px-4 sm:px-6 bg-slate-950/70 border-y border-white/[0.04]" id="trust-reasons">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5">
              <span className="text-xs font-bold tracking-widest text-cyan-400 font-mono uppercase">Uncompromising Standards</span>
              <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-white mt-1">
                The Olit Concept Craftsmanship Guarantee
              </h2>
              <p className="text-sm text-gray-400 leading-relaxed mt-4">
                We believe tech is an extension of style. We don't cut corners: no cheap glue, no generic components. All technicians are certified in micro-level operations.
              </p>

              <div className="mt-8 space-y-4">
                <div className="flex items-start gap-4">
                  <div className="bg-cyan-500/10 p-2 text-cyan-400 rounded-xl mt-1">
                    <CheckCircle className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-white">Full Face-ID & TrueTone Restore</h4>
                    <p className="text-xs text-gray-300 mt-1">Our certified tools restore native security sensors and screen color parameters. Zero error indicators.</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-indigo-500/10 p-2 text-indigo-400 rounded-xl mt-1">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-white">180d "Olit Shield" Absolute Guarantee</h4>
                    <p className="text-xs text-gray-300 mt-1">Covers display touches, chip signals, and fast charge operations. If any fault acts up, we fix it with zero costs.</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="bg-pink-500/10 p-2 text-pink-400 rounded-xl mt-1">
                    <Zap className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-white">Lagos Wide Secure Express Dispatch</h4>
                    <p className="text-xs text-gray-300 mt-1">Too busy in the office? Book a reservation and our bulletproof secure cycle rider will collect, track, custom fix, and dispatch back to you.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Micro-soldering graphic / workbench view of Olit */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="space-y-6">
                <div className="rounded-3xl overflow-hidden aspect-[4/3] relative border border-white/10 group">
                  <img
                    src="https://i.ibb.co/84PmF62k/IMG-20260602-WA0007.jpg"
                    alt="Precision workstation"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
                  <span className="absolute bottom-4 left-4 text-xs font-bold text-white drop-shadow">Micro-soldering Microscope Rig</span>
                </div>

                <div className="rounded-3xl overflow-hidden aspect-[4/5] relative border border-white/10 group">
                  <img
                    src="https://i.ibb.co/XZxWmTpq/IMG-20260602-WA0010.jpg"
                    alt="High end unboxed accessories bundle"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
                  <span className="absolute bottom-4 left-4 text-xs font-bold text-white drop-shadow">GaN High-Watt chargers</span>
                </div>
              </div>

              <div className="space-y-6 pt-0 sm:pt-10">
                <div className="rounded-3xl overflow-hidden aspect-[4/5] relative border border-white/10 group">
                  <img
                    src="https://i.ibb.co/cHzPLT9/IMG-20260602-WA0011.jpg"
                    alt="Pristine imported smart phone unboxing"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
                  <span className="absolute bottom-4 left-4 text-xs font-bold text-white drop-shadow">Double Verified Unboxing Stocks</span>
                </div>

                <div className="bg-gradient-to-br from-indigo-950 to-slate-950 rounded-3xl p-8 border border-indigo-500/25 flex flex-col justify-between aspect-[4/3] relative overflow-hidden">
                  <div className="absolute -top-10 -right-10 w-28 h-28 bg-indigo-500/10 rounded-full blur-2xl" />
                  <div>
                    <h3 className="font-display font-bold text-xl text-white">Need emergency consultation?</h3>
                    <p className="text-xs text-gray-400 mt-2">Chat with a repair technician in real-time or send a photo of your damage over WhatsApp.</p>
                  </div>
                  <a
                    href="https://wa.me/2348146265323"
                    target="_blank"
                    rel="noreferrer"
                    className="w-full py-3.5 rounded-2xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-black text-xs text-center flex items-center justify-center gap-2 mt-4"
                  >
                    <MessageSquare className="w-4 h-4 fill-slate-950" />
                    <span>WhatsApp Specialists</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SOCIAL PROOF / TIKTOK REEL SIMULATION GRID */}
      <section className="py-20 px-4 sm:px-6 max-w-7xl mx-auto" id="brand-showcase-social">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-bold tracking-widest text-pink-400 font-mono uppercase">Social Media Presence</span>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-white mt-2">
            Trending on TikTok & Instagram
          </h2>
          <p className="text-gray-400 text-sm mt-3 leading-relaxed">
            Follow our high-value unboxing videos, macro repair streams, and workspace vibes. Inspired by top-tier tech lifestyle creators.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {SOCIAL_GRID_POSTS.map((post) => (
            <motion.div
              key={post.id}
              whileHover={{ scale: 1.02 }}
              onClick={() => setSelectedSocialPost(post)}
              className="rounded-3xl overflow-hidden bg-slate-900 border border-white/5 cursor-pointer relative group aspect-[9/16]"
            >
              <img
                src={post.url}
                alt="Feed Post"
                className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-300"
                referrerPolicy="no-referrer"
              />
              {/* Overlays */}
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/35 opacity-90 transition-all" />

              <span className="absolute top-4 left-4 bg-black/60 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-mono tracking-widest inline-flex items-center gap-1.5 uppercase text-white border border-white/10">
                <Instagram className="w-3.5 h-3.5 text-pink-400" />
                {post.type}
              </span>

              {/* Central Dynamic Hover Play Trigger */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity">
                <div className="w-14 h-14 rounded-full bg-cyan-500 text-slate-950 flex items-center justify-center shadow-lg shadow-cyan-500/40">
                  <Flame className="w-6 h-6 fill-slate-950" />
                </div>
              </div>

              {/* Footer Engagement Metrics */}
              <div className="absolute bottom-4 inset-x-4 p-4 rounded-2xl glassmorphism border border-white/5 space-y-2">
                <div className="flex items-center justify-between text-xs font-mono font-bold text-white">
                  <span className="flex items-center gap-1">
                    <ThumbsUp className="w-3.5 h-3.5 text-cyan-400" /> {post.likes}
                  </span>
                  <span className="flex items-center gap-1">
                    <Eye className="w-3.5 h-3.5 text-indigo-400" /> {post.views}
                  </span>
                </div>
                <p className="text-[11px] text-gray-300 line-clamp-2 leading-snug">{post.caption}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* BRAND TESTIMONIALS */}
      <section className="py-20 px-4 sm:px-6 bg-slate-950/40 border-t border-white/[0.04]" id="brand-testimonials">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-bold tracking-widest text-cyan-400 font-mono uppercase">Verified Testimonials</span>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-white mt-1.5">
              Client Praises & Reviews
            </h2>
            <p className="text-sm text-gray-400 mt-2">
              See what top creators and business owners say about Olit Concept dispatch speeds and quality.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {CUSTOMER_REVIEWS.map((rev) => (
              <motion.div
                key={rev.id}
                whileHover={{ y: -5 }}
                className="p-8 rounded-3xl glassmorphism-card border border-white/10 relative flex flex-col justify-between"
              >
                <div>
                  {/* Rating Stars */}
                  <div className="flex gap-1 mb-5">
                    {[...Array(rev.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 text-amber-400 fill-amber-400" />
                    ))}
                  </div>
                  <p className="text-sm text-gray-300 italic leading-relaxed">
                    "{rev.comment}"
                  </p>
                </div>

                <div className="flex items-center gap-4 mt-8 pt-6 border-t border-white/5">
                  <img
                    src={rev.avatar}
                    alt={rev.author}
                    className="w-11 h-11 rounded-full object-cover border border-cyan-400/30"
                  />
                  <div>
                    <h4 className="text-sm font-bold text-white flex items-center gap-1.5">
                      {rev.author}
                      {rev.verified && (
                        <CheckCircle2 className="w-4 h-4 text-cyan-400 fill-cyan-405/10 shrink-0" />
                      )}
                    </h4>
                    <span className="text-[10px] text-gray-500 font-mono mt-0.5 block">{rev.socialHandle || 'Verified buyer'}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ SECTION Accordion */}
      <section className="py-20 px-4 sm:px-6 max-w-4xl mx-auto" id="brand-faqs">
        <div className="text-center mb-16">
          <span className="text-xs font-bold tracking-widest text-indigo-400 font-mono uppercase">Got Questions?</span>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-white mt-2">
            Frequently Asked Queries
          </h2>
        </div>

        <div className="space-y-4">
          <FAQItem
            question="Do you use genuine original components for repair services?"
            answer="Absolutely! We use original-grade parts sourced from verified chip processors. Every display we configure keeps native features active including TrueTone calibration, multi-touch precision, and security Face-ID logic."
          />
          <FAQItem
            question="How does your secure Lagos express rider dispatch operate?"
            answer="It is simple! Select your slot in our repairs booking engine. Once secured, our armored dispatch courier collects the device directly from your address, hands over an official receipt, monitors security tags, and safely delivers it back to you within hours."
          />
          <FAQItem
            question="Is there an upfront diagnostic payment?"
            answer="No upfront diagnostic cost is requested if you execute the actual repair service with us. If you only request diagnostics testing and inspection, we charge a flat modular inspection fee of ₦5,000."
          />
          <FAQItem
            question="Are refurbished smartphones unlocked and covered by warranties?"
            answer="Yes, all premium iPhones and Android items we sell are fully network unlocked globally. Each phone passes a strict 40-point quality test and is sealed with our authentic, reassuring 12-month Olit Armor Guarantee."
          />
        </div>
      </section>

      {/* NEWSLETTER MODULE */}
      <section className="py-16 px-4 sm:px-6 max-w-7xl mx-auto relative overflow-hidden z-10">
        <div className="rounded-3xl bg-gradient-to-tr from-indigo-950 via-slate-950 to-[#030712] border border-indigo-500/20 p-8 sm:p-12 lg:p-16 text-center relative flex flex-col items-center">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-80 h-80 bg-cyan-500/5 rounded-full blur-[90px] pointer-events-none" />

          <span className="text-xs font-bold tracking-widest text-cyan-400 font-mono uppercase">Join the Olit Elite Club</span>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl text-white mt-3.5 max-w-2xl leading-tight">
            Secure Member Only Discounts & VIP Tech Alerts
          </h2>
          <p className="text-gray-400 text-sm mt-3.5 max-w-lg">
            Subscribe to receive premium unboxed arrivals, same-day repair discounts, accessories promotions, and expert optimization tips.
          </p>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (newsletterEmail) {
                setNewsletterSubscribed(true);
                showToast('Welcome to the Olit Concept Elite Club! Check your inbox.');
              }
            }}
            className="mt-8 flex flex-col sm:flex-row items-stretch gap-3 w-full max-w-md"
          >
            {newsletterSubscribed ? (
              <span className="w-full text-center py-3.5 text-xs text-cyan-400 font-mono border border-cyan-400/30 bg-cyan-500/5 rounded-2xl flex items-center justify-center gap-2">
                <Check className="w-4 h-4 text-cyan-400" />
                <span>Subscribed Successfully. Welcome on board.</span>
              </span>
            ) : (
              <>
                <input
                  type="email"
                  required
                  placeholder="name@example.com"
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  className="flex-1 px-5 py-3.5 rounded-2xl bg-slate-950 border border-white/10 text-white text-xs sm:text-sm focus:border-cyan-400 outline-none"
                />
                <button
                  type="submit"
                  className="px-6 py-3.5 rounded-2xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-black text-xs font-mono uppercase tracking-widest flex items-center justify-center gap-2 cursor-pointer transition-all"
                >
                  <Send className="w-4 h-4 shrink-0" />
                  <span>Subscribe</span>
                </button>
              </>
            )}
          </form>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-slate-950/80 border-t border-white/5 py-16 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-12">
          {/* Logo Brand information */}
          <div className="md:col-span-4 space-y-6">
            <a href="#olit-root" className="flex items-center gap-3">
              <img
                src={BRAND_CONTACT.logo}
                alt="Olit Concept Footer Logo"
                className="w-12 h-12 rounded-full object-cover border border-cyan-500/40"
                referrerPolicy="no-referrer"
              />
              <div className="flex flex-col">
                <span className="font-display font-black text-xl tracking-wide text-white uppercase">
                  Olit Concept
                </span>
                <span className="text-[10px] text-gray-500 font-mono uppercase tracking-widest">Est. Quality Tech Boutique</span>
              </div>
            </a>
            <p className="text-gray-400 text-xs sm:text-sm leading-relaxed">
              We recreate visual tech aesthetics and provide high capability phone repair services. Certified premium products and customized micro-diagnostics.
            </p>
            {/* Contact details list */}
            <div className="space-y-3 text-xs text-gray-300 font-mono">
              <p className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-cyan-400 shrink-0" />
                <span>{BRAND_CONTACT.phone}</span>
              </p>
              <p className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-cyan-400 shrink-0" />
                <span>{BRAND_CONTACT.email}</span>
              </p>
              <p className="flex items-center gap-2.5">
                <MapPin className="w-4 h-4 text-cyan-400 shrink-0" />
                <span className="line-clamp-2">{BRAND_CONTACT.address}</span>
              </p>
              <p className="flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-cyan-400 shrink-0" />
                <span>{BRAND_CONTACT.workHours}</span>
              </p>
            </div>
          </div>

          {/* Quick Links navigation */}
          <div className="md:col-span-3 space-y-5">
            <h4 className="text-xs uppercase tracking-widest text-cyan-400 font-mono font-black">Main Services</h4>
            <div className="flex flex-col gap-3 text-sm text-gray-400">
              <a href="#service-calculator" className="hover:text-white transition-colors">Screen Replacement</a>
              <a href="#service-calculator" className="hover:text-white transition-colors">Battery Diagnostics</a>
              <a href="#service-calculator" className="hover:text-white transition-colors">Liquid Damage restoration</a>
              <a href="#service-calculator" className="hover:text-white transition-colors">Micro soldering motherboard</a>
              <a href="#service-calculator" className="hover:text-white transition-colors">System Software Overhauls</a>
            </div>
          </div>

          <div className="md:col-span-2 space-y-5">
            <h4 className="text-xs uppercase tracking-widest text-cyan-400 font-mono font-black">Online Store</h4>
            <div className="flex flex-col gap-3 text-sm text-gray-400">
              <a href="#shop-showcase" className="hover:text-white transition-colors">Certified Refurbished iPhone</a>
              <a href="#shop-showcase" className="hover:text-white transition-colors">Verified Samsung flagship</a>
              <a href="#shop-showcase" className="hover:text-white transition-colors">Carbon fiber cases</a>
              <a href="#shop-showcase" className="hover:text-white transition-colors">GaN Charging Accessories</a>
              <a href="#shop-showcase" className="hover:text-white transition-colors">Elite Creators Bundles</a>
            </div>
          </div>

          {/* Social connection channels */}
          <div className="md:col-span-3 space-y-5">
            <h4 className="text-xs uppercase tracking-widest text-cyan-400 font-mono font-black">Follow Our Reels</h4>
            <p className="text-xs text-gray-400 mt-2 leading-relaxed">
              Stay in constant tech loop. Watch high definition diagnostic loops, repairs, teardowns, and gadget unboxings.
            </p>
            <div className="flex items-center gap-3">
              <a
                href="https://instagram.com/olit.concept"
                target="_blank"
                rel="noreferrer"
                className="p-3 rounded-xl bg-white/5 hover:bg-gradient-to-tr hover:from-purple-600 hover:to-pink-600 border border-white/10 hover:border-transparent text-white transition-all scale-100 active:scale-95 cursor-pointer flex items-center justify-center gap-2 text-xs font-bold"
              >
                <Instagram className="w-4 h-4" />
                <span>Instagram Feed</span>
              </a>
              <a
                href="https://tiktok.com/@olit.concept"
                target="_blank"
                rel="noreferrer"
                className="p-3 rounded-xl bg-white/5 hover:bg-slate-900 border border-white/10 text-white transition-all scale-100 active:scale-95 cursor-pointer flex items-center justify-center gap-2 text-xs font-bold"
              >
                <span>🎵 TikTok</span>
              </a>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto border-t border-white/5 mt-16 pt-8 text-xs text-gray-500 font-mono flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex flex-wrap gap-4 sm:gap-6 justify-center sm:justify-start">
            <span className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">© 2026 OLIT CONCEPT</span>
            <span className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">REPAIR WITH PASSION</span>
          </div>
          <div className="flex items-center gap-6 justify-center sm:justify-end">
            <div className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></div>
              <span className="text-[10px] text-gray-400 font-medium">Service Status: Online</span>
            </div>
            <div className="flex items-center gap-1.5 bg-slate-900/40 px-3.5 py-1.5 rounded-full border border-white/5 text-[10px]">
              <Lock className="w-3.5 h-3.5 text-cyan-400" />
              <span>Diagnostic Sync: Secured</span>
            </div>
          </div>
        </div>
      </footer>

      {/* IMMERSIVE SHOPPING CART DRAWER */}
      <AnimatePresence>
        {cartOpen && (
          <div className="fixed inset-0 z-50 overflow-hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setCartOpen(false)}
              className="absolute inset-0 bg-slate-950/70 backdrop-blur-sm transition-opacity"
            />

            <div className="absolute inset-y-0 right-0 max-w-full flex">
              <motion.div
                initial={{ x: '100%' }}
                animate={{ x: 0 }}
                exit={{ x: '100%' }}
                transition={{ type: 'spring', damping: 25, stiffness: 220 }}
                className="w-screen max-w-md bg-gradient-to-b from-gray-950 to-[#030712] border-l border-white/10 shadow-2xl flex flex-col h-full overflow-y-auto"
              >
                {/* Cart Header */}
                <div className="p-6 border-b border-white/5 flex justify-between items-center bg-slate-950">
                  <div className="flex items-center gap-2 text-white">
                    <ShoppingBag className="w-5 h-5 text-cyan-400" />
                    <span className="font-display font-bold text-lg">Your Luxury Cart</span>
                    <span className="text-xs bg-cyan-500/10 text-cyan-400 px-2 py-0.5 rounded-full font-mono">
                      {cart.reduce((sum, item) => sum + item.quantity, 0)}
                    </span>
                  </div>
                  <button
                    onClick={() => setCartOpen(false)}
                    className="p-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-gray-400 hover:text-white cursor-pointer"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Cart Lists */}
                <div className="flex-1 py-6 px-4 space-y-6">
                  {cart.length === 0 ? (
                    <div className="h-full flex flex-col items-center justify-center p-8 text-center space-y-4">
                      <div className="w-16 h-16 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-gray-500 mb-2">
                        <ShoppingBag className="w-7 h-7" />
                      </div>
                      <h4 className="text-sm font-bold text-white uppercase tracking-wider">Your dispatch cart is empty</h4>
                      <p className="text-xs text-gray-400 max-w-xs">
                        Treat yourself to original carbon fiber cases or upgrade to our creator-certified unboxed smartphones.
                      </p>
                      <button
                        onClick={() => setCartOpen(false)}
                        className="px-6 py-3.5 rounded-xl bg-cyan-500 text-slate-950 text-xs font-black uppercase tracking-wider cursor-pointer font-mono"
                      >
                        Keep browsing
                      </button>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {cart.map((item, idx) => (
                        <div key={`${item.product.id}-${item.selectedColor}`} className="p-4 rounded-2xl glassmorphism border border-white/5 flex gap-4">
                          <img
                            src={item.product.image}
                            alt={item.product.name}
                            className="w-16 h-16 rounded-xl object-cover border border-white/15"
                            referrerPolicy="no-referrer"
                          />
                          <div className="flex-1 min-w-0">
                            <h4 className="text-xs font-bold text-white truncate">{item.product.name}</h4>
                            <p className="text-[10px] text-cyan-400 font-mono uppercase tracking-wider mt-0.5">Color: {item.selectedColor}</p>
                            
                            <div className="flex justify-between items-center mt-3">
                              <div className="flex items-center gap-1.5 bg-slate-950 px-2 rounded-lg border border-white/5">
                                <button
                                  onClick={() => updateCartQuantity(idx, -1)}
                                  className="p-1 text-gray-400 hover:text-white cursor-pointer"
                                >
                                  <Minus className="w-3.5 h-3.5" />
                                </button>
                                <span className="font-mono text-xs font-bold text-white px-1.5">{item.quantity}</span>
                                <button
                                  onClick={() => updateCartQuantity(idx, 1)}
                                  className="p-1 text-gray-400 hover:text-white cursor-pointer"
                                >
                                  <Plus className="w-3.5 h-3.5" />
                                </button>
                              </div>
                              <span className="font-mono text-xs font-bold text-white">₦{(item.product.price * item.quantity).toLocaleString()}</span>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Cart billing footer summary */}
                {cart.length > 0 && (
                  <div className="border-t border-white/10 p-6 bg-slate-950 space-y-4">
                    <div className="space-y-2 text-xs font-mono">
                      <div className="flex justify-between">
                        <span className="text-gray-400">BAG TOTAL:</span>
                        <span className="text-white font-bold">₦{getCartTotal().toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-400">DISPATCH ENVELOPE:</span>
                        <span className="text-green-400 font-bold uppercase">Free Insured</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-400">ESTIMATED SHIPPED OUT:</span>
                        <span className="text-cyan-400 font-bold">Same-Day Dispatch</span>
                      </div>
                    </div>

                    <div className="border-t border-white/5 pt-4 flex justify-between items-center font-mono">
                      <span className="text-xs font-bold text-white uppercase">TOTAL COST:</span>
                      <span className="text-lg font-black text-amber-400">₦{getCartTotal().toLocaleString()}</span>
                    </div>

                    <button
                      onClick={handleCheckoutSubmit}
                      className="w-full py-4 rounded-xl bg-gradient-to-r from-cyan-500 via-indigo-500 to-purple-600 text-slate-950 text-xs font-mono font-black uppercase tracking-widest text-center flex items-center justify-center gap-2 cursor-pointer text-white shadow-lg shadow-indigo-500/20"
                    >
                      <CheckCircle2 className="w-4 h-4 shrink-0 text-white fill-emerald-600" />
                      <span>Proceed with VIP Fast Checkout</span>
                    </button>
                    <p className="text-[10px] text-gray-400 text-center font-mono">No credit card upfront. Pay securely on parcel inspection.</p>
                  </div>
                )}
              </motion.div>
            </div>
          </div>
        )}
      </AnimatePresence>

      {/* DEEP INSTAGRAM/TIKTOK POST VIEWER DRAWER */}
      <AnimatePresence>
        {selectedSocialPost && (
          <div className="fixed inset-0 z-50 overflow-hidden flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedSocialPost(null)}
              className="absolute inset-0 bg-black/90 backdrop-blur-md"
            />

            <motion.div
              initial={{ scale: 0.95, y: 30 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 30 }}
              className="relative w-full max-w-4xl bg-slate-950 border border-white/10 rounded-2xl flex flex-col md:flex-row h-full max-h-[85vh] overflow-hidden shadow-2xl z-20"
            >
              {/* Media image container */}
              <div className="w-full md:w-3/5 bg-black flex items-center justify-center relative justify-items-center">
                <img
                  src={selectedSocialPost.url}
                  alt={selectedSocialPost.caption}
                  className="w-full h-full object-contain max-h-[50vh] md:max-h-full"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent pointer-events-none" />
                
                {/* central play simulation */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 rounded-full bg-cyan-500/95 flex items-center justify-center shadow-2xl shadow-cyan-500/30">
                  <Flame className="w-7 h-7 text-slate-950 fill-slate-950" />
                </div>
              </div>

              {/* Information sidebar container */}
              <div className="w-full md:w-2/5 p-6 flex flex-col justify-between h-full bg-slate-950">
                <div className="space-y-6">
                  <div className="flex justify-between items-center">
                    <div className="flex items-center gap-3">
                      <img
                        src={BRAND_CONTACT.logo}
                        alt="Creator Brand logo"
                        className="w-9 h-9 rounded-full object-cover border border-cyan-400/30"
                        referrerPolicy="no-referrer"
                      />
                      <div>
                        <h4 className="text-xs font-bold text-white flex items-center gap-1 uppercase tracking-tight">
                          OLIT CONCEPT
                          <CheckCircle className="w-3.5 h-3.5 text-cyan-400 fill-cyan-400/10 shrink-0" />
                        </h4>
                        <span className="text-[10px] text-gray-500 font-mono tracking-wide mt-0.5 inline-block">@olit.concept</span>
                      </div>
                    </div>
                    {/* Close action button */}
                    <button
                      onClick={() => setSelectedSocialPost(null)}
                      className="p-1.5 rounded-lg bg-white/5 border border-white/10 text-gray-400 hover:text-white cursor-pointer"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>

                  <hr className="border-white/5" />

                  {/* Reel details */}
                  <div className="space-y-3">
                    <div className="flex gap-4 text-xs font-mono">
                      <span className="px-3 py-1 rounded-full bg-white/5 border border-white/5 text-gray-300 font-bold">
                        🔥 Reel Views: {selectedSocialPost.views}
                      </span>
                      <span className="px-3 py-1 rounded-full bg-white/5 border border-white/5 text-gray-300 font-bold">
                        ♥ Likes: {selectedSocialPost.likes}
                      </span>
                    </div>

                    <p className="text-xs sm:text-sm text-gray-300 leading-relaxed font-normal">
                      {selectedSocialPost.caption}
                    </p>
                  </div>

                  {/* Simulated comments */}
                  <div className="space-y-4 pt-4 border-t border-white/5 max-h-[160px] overflow-y-auto pr-2">
                    <div className="text-[10px] font-mono uppercase tracking-wider text-cyan-400 font-black">Creator Discussion</div>
                    <div className="text-xs flex gap-2.5">
                      <strong className="text-blue-400 shrink-0">@tomiwa_luxe:</strong>
                      <span className="text-gray-300">That screen repair micro wire soldering looks incredible. Definitely visiting Victoria Island this Friday.</span>
                    </div>
                    <div className="text-xs flex gap-2.5">
                      <strong className="text-blue-400 shrink-0">@tay_shades:</strong>
                      <span className="text-gray-300">Fastest unboxing and immaculate packaging. Recommend 10/10.</span>
                    </div>
                  </div>
                </div>

                <div className="pt-6 border-t border-white/5 space-y-3 bg-slate-950 pb-4">
                  <a
                    href="https://instagram.com/olit.concept"
                    target="_blank"
                    rel="noreferrer"
                    className="w-full py-3.5 rounded-xl bg-gradient-to-tr from-purple-600 via-pink-600 to-amber-500 text-white font-bold text-xs font-mono uppercase tracking-wider text-center block"
                  >
                    Watch Full Video on IG
                  </a>
                  <button
                    onClick={() => {
                      navigator.clipboard.writeText(selectedSocialPost.caption);
                      showToast('Caption copied, ready to share on social.');
                    }}
                    className="w-full py-3.5 rounded-xl bg-white/5 hover:bg-white/10 text-white border border-white/10 font-bold text-xs"
                  >
                    Share with Friends
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* IMMERSIVE PRODUCT QUICK VIEW DIALOG SPLIT BOX */}
      <AnimatePresence>
        {quickViewProduct && (
          <div className="fixed inset-0 z-50 overflow-hidden flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setQuickViewProduct(null)}
              className="absolute inset-0 bg-slate-950/80 backdrop-blur-md"
            />

            <motion.div
              initial={{ scale: 0.95, y: 30 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 30 }}
              className="relative w-full max-w-3xl bg-slate-950 border border-white/10 rounded-3xl flex flex-col md:flex-row max-h-[90vh] md:max-h-full overflow-hidden shadow-2xl z-20"
            >
              {/* Product Close */}
              <button
                onClick={() => setQuickViewProduct(null)}
                className="absolute top-4 right-4 z-10 p-2.5 rounded-full bg-slate-950/75 backdrop-blur-md border border-white/10 text-gray-400 hover:text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Showcase Image screen */}
              <div className="w-full md:w-1/2 bg-slate-900 flex items-center justify-center relative aspect-[4/3] md:aspect-auto">
                <img
                  src={quickViewProduct.image}
                  alt={quickViewProduct.name}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Product metadata */}
              <div className="w-full md:w-1/2 p-6 md:p-8 flex flex-col justify-between overflow-y-auto">
                <div className="space-y-5">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-black uppercase text-cyan-400 font-mono tracking-widest bg-cyan-400/10 px-3 py-1 rounded-full border border-cyan-400/20">
                      {quickViewProduct.category}
                    </span>
                    {quickViewProduct.tag && (
                      <span className="text-[10px] font-black uppercase text-amber-400 font-mono tracking-widest bg-amber-400/10 px-3 py-1 rounded-full border border-amber-400/20">
                        {quickViewProduct.tag}
                      </span>
                    )}
                  </div>

                  <h3 className="font-display font-extrabold text-xl md:text-2xl text-white tracking-tight leading-snug">
                    {quickViewProduct.name}
                  </h3>

                  <div className="flex items-center gap-1.5 text-xs text-gray-400">
                    <div className="flex text-amber-400">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                      ))}
                    </div>
                    <span className="font-mono text-white text-xs font-bold ml-1">{quickViewProduct.rating}</span>
                    <span className="text-[11px]">({quickViewProduct.reviewCount} customer ratings)</span>
                  </div>

                  <p className="text-xs sm:text-sm text-gray-300 leading-relaxed font-light">
                    {quickViewProduct.description}
                  </p>

                  {/* Bullet Spec Checklist */}
                  <div className="space-y-2">
                    <span className="text-[10px] font-mono uppercase text-gray-400 tracking-wider font-extrabold">Technical checklist:</span>
                    <div className="grid grid-cols-1 gap-1.5 text-xs text-gray-300">
                      {quickViewProduct.features.map((feat, idx) => (
                        <div key={idx} className="flex items-center gap-2">
                          <Check className="w-4 h-4 text-cyan-400 shrink-0" />
                          <span>{feat}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Color selections */}
                  {quickViewProduct.colors && (
                    <div className="space-y-2">
                      <span className="text-[10px] font-mono uppercase text-gray-400 tracking-wider">Select Chassis Color:</span>
                      <div className="flex gap-2">
                        {quickViewProduct.colors.map(col => (
                          <button
                            key={col}
                            onClick={() => setSelectedColor(col)}
                            className={`px-3.5 py-1.5 text-xs font-mono rounded-xl border transition-all text-white ${
                              selectedColor === col || (!selectedColor && quickViewProduct.colors?.[0] === col)
                                ? 'bg-cyan-500/25 border-cyan-400 text-white'
                                : 'bg-white/5 border-white/5 hover:bg-white/10'
                            }`}
                          >
                            {col}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                <div className="mt-8 pt-6 border-t border-white/5">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs font-mono uppercase text-gray-400">Total Price:</span>
                    <span className="text-2xl font-mono font-black text-white">₦{quickViewProduct.price.toLocaleString()}</span>
                  </div>

                  <button
                    onClick={() => {
                      addToCart(quickViewProduct, selectedColor);
                      setQuickViewProduct(null);
                    }}
                    className="w-full py-4 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-black text-xs font-mono uppercase tracking-widest cursor-pointer text-center flex items-center justify-center gap-2"
                  >
                    <ShoppingBag className="w-4 h-4" />
                    <span>Secure & Dispatch Now</span>
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

// Sub Component: Accordion Accordion FAQ
function FAQItem({ question, answer }: { question: string; answer: string }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="rounded-2xl border border-white/5 bg-slate-950 px-5 sm:px-6 py-4 transition-all">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full text-left flex justify-between items-center bg-transparent cursor-pointer py-1"
      >
        <span className="font-display font-semibold text-sm sm:text-base text-white hover:text-cyan-300 transition-colors">
          {question}
        </span>
        <ChevronDown className={`w-5 h-5 text-gray-400 transition-transform duration-300 shrink-0 ${isOpen ? 'rotate-180 text-cyan-400' : ''}`} />
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0, marginTop: 0 }}
            animate={{ height: 'auto', opacity: 1, marginTop: 12 }}
            exit={{ height: 0, opacity: 0, marginTop: 0 }}
            transition={{ type: 'spring', damping: 25, stiffness: 220 }}
            className="overflow-hidden"
          >
            <p className="text-xs sm:text-sm text-gray-400 leading-relaxed border-t border-white/5 pt-3">
              {answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Sparkles,
  ShoppingBag,
  ArrowRight,
  Flame,
  Wind,
  ShieldCheck,
  Package,
  Clock,
  Navigation,
  Globe,
  Instagram,
  Compass,
  Menu,
  X,
  Plus,
  HelpCircle,
  MenuSquare,
  Droplet,
  ChevronRight,
  BookmarkCheck,
  Send
} from "lucide-react";

import { Product } from "./types";
import FloatingCard from "./components/FloatingCard";
import ParticleCanvas from "./components/ParticleCanvas";
import NotesVisualizer from "./components/NotesVisualizer";
import ReviewsCarousel from "./components/ReviewsCarousel";
import CustomCursor from "./components/CustomCursor";

// Import generated luxury assets
import royalOudImg from "./assets/images/aurescent_royal_oud_1779791494156.png";
import nuitBlancheImg from "./assets/images/aurescent_nuit_blanche_1779791515221.png";
import rougeSolaireImg from "./assets/images/aurescent_rouge_solaire_1779791535263.png";
import mystiqueMuskImg from "./assets/images/aurescent_mystique_musk_1779791557447.png";

// Extended state structure for customized sizing
interface LuxuryProduct extends Product {
  sizePrices: {
    "50ml": number;
    "100ml": number;
  };
}

const LUXURY_COLLECTION: LuxuryProduct[] = [
  {
    id: "royal-oud",
    name: "Royal Oud",
    tagline: "The sovereign presence",
    price: 165, // default
    size: "50ml",
    sizePrices: { "50ml": 165, "100ml": 245 },
    rating: 4.9,
    image: royalOudImg,
    category: "Men",
    notes: {
      top: ["Saffron Saffron", "Pink Pepper", "Calabrian Bergamot"],
      heart: ["Damascus Rose", "Aged Leather", "Warm Amber"],
      base: ["Cambodian Oud", "Sumatran Patchouli", "Sandalwood"]
    },
    theme: "gold",
    colors: {
      primary: "from-[#C5A880] to-[#8C6F48]",
      glow: "rgba(197, 168, 128, 0.25)",
      accent: "text-amber-400",
      badge: "bg-amber-500/10 text-amber-300 border-amber-500/20"
    },
    description: "An imperial masterpiece of rare resins. The formulation opens with intense Kashmir Saffron and citrus peels, melting into a majestic heart of hand-harvested Taif Rose, and anchored by highly-concentrated, multi-generational aged Cambodian Oud.",
    intensity: 5,
    longevity: "12+ Hours"
  },
  {
    id: "rouge-solaire",
    name: "Rouge Solaire",
    tagline: "A delicate crimson fire",
    price: 155,
    size: "50ml",
    sizePrices: { "50ml": 155, "100ml": 235 },
    rating: 4.8,
    image: rougeSolaireImg,
    category: "Women",
    notes: {
      top: ["Blackberry pulp", "Saffron Spark", "Mandarin Peels"],
      heart: ["Black Velvet Orchid", "Jasmine Absolute", "Cashmere Wood"],
      base: ["Sweet Madagascan Vanilla", "Ambergris", "White Cedarwood"]
    },
    theme: "burgundy",
    colors: {
      primary: "from-[#9B2C2C] to-[#5C1D1D]",
      glow: "rgba(155, 44, 44, 0.25)",
      accent: "text-rose-400",
      badge: "bg-rose-500/10 text-rose-300 border-rose-500/20"
    },
    description: "An intoxicating tribute to radiant, dark-rose sunsets. A sparkling cascade of deep berry extracts and golden spices dries down into a profound base of sweet Madagascar vanilla, forest ambergris, and soft velvety dark wood.",
    intensity: 4,
    longevity: "10-12 Hours"
  },
  {
    id: "nuit-blanche",
    name: "Nuit Blanche",
    tagline: "Liquid silver silk",
    price: 145,
    size: "50ml",
    sizePrices: { "50ml": 145, "100ml": 215 },
    rating: 4.9,
    image: nuitBlancheImg,
    category: "Unisex",
    notes: {
      top: ["Cool Spearmint", "Silver Pepper", "Bergamot Ice"],
      heart: ["French Lavender", "White Iris Flower", "Nutmeg Shaving"],
      base: ["Fluffy White Musk", "Silver Ambergris", "Tonka Bean Resin"]
    },
    theme: "silver",
    colors: {
      primary: "from-[#A0AEC0] to-[#4A5568]",
      glow: "rgba(223, 202, 171, 0.15)",
      accent: "text-sky-300",
      badge: "bg-sky-400/10 text-sky-200 border-sky-400/20"
    },
    description: "Cold, poetic, and entirely electric. Nuit Blanche replicates the crisp midnight atmosphere of Paris winter alleys using frosted mint leaf sparks, structured by a powdery white Iris heart, and set in long-lasting, comforting silver musk molecules.",
    intensity: 3,
    longevity: "8-10 Hours"
  },
  {
    id: "mystique-musk",
    name: "Mystique Musk",
    tagline: "The absolute shadow",
    price: 160,
    size: "50ml",
    sizePrices: { "50ml": 160, "100ml": 240 },
    rating: 4.7,
    image: mystiqueMuskImg,
    category: "Unisex",
    notes: {
      top: ["Obsidian Incense", "Pink Grapefruit", "Cardamom Seed"],
      heart: ["Midnight Cypress", "Smoky Cedarwood", "Black Tea Absolute"],
      base: ["Siberian Deer Musk (acc)", "Sweet Dry Moss", "Warm Galbanum"]
    },
    theme: "platinum",
    colors: {
      primary: "from-[#cbd5e1] to-[#64748b]",
      glow: "rgba(255, 255, 255, 0.18)",
      accent: "text-slate-300",
      badge: "bg-slate-400/10 text-slate-100 border-slate-400/20"
    },
    description: "An obsidian veil of quiet confidence. Formulated for scent purists, this blend combines sacred cathedral incense, raw cypress pine resins, and an ultra-concentrated cruelty-free Siberian musk synthetic base that transforms beautifully based on skin temperature.",
    intensity: 4,
    longevity: "10-12+ Hours"
  }
];

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState<"All" | "Men" | "Women" | "Unisex">("All");
  
  // Track selected sizes for each card id separately
  const [productSizes, setProductSizes] = useState<Record<string, "50ml" | "100ml">>({
    "royal-oud": "100ml", // default to luxurious size
    "rouge-solaire": "50ml",
    "nuit-blanche": "50ml",
    "mystique-musk": "100ml"
  });

  const [activeStoryIndex, setActiveStoryIndex] = useState(0);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [submittedNewsletter, setSubmittedNewsletter] = useState(false);
  const [activeFaq, setActiveFaq] = useState<number | null>(null);
  const [scrolled, setScrolled] = useState(false);

  // Monitor screen scrolling to update navbar visibility
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleSizeToggle = (productId: string, size: "50ml" | "100ml") => {
    setProductSizes((prev) => ({
      ...prev,
      [productId]: size
    }));
  };

  const getWhatsAppLink = (p: LuxuryProduct) => {
    const sizeVal = productSizes[p.id];
    const priceVal = p.sizePrices[sizeVal];
    // Phone number configured according to user specifications (wa.me/919XXXXXXXXX)
    const phoneNumber = "919000000000"; // Elegant default
    const message = `Hello AURÉSCENT, I want to order the luxurious fragrance "${p.name}" in size (${sizeVal}) priced at $${priceVal}. Please share the courier details!`;
    return `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
  };

  const getScentConsultationLink = () => {
    const phoneNumber = "919000000000";
    const message = `Hello AURÉSCENT, I would like to book a private fragrance consultation with the master perfumer to discover my signature scent sequence.`;
    return `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
  };

  const filteredCollection = LUXURY_COLLECTION.filter((item) => {
    if (selectedCategory === "All") return true;
    return item.category === selectedCategory;
  });

  const storySteps = [
    {
      title: "Artisanal Harvesting",
      text: "Every component is sustainably gathered across four continents. Our Kashmir saffron is gathered strictly during the cold autumn dawns, whereas the Taif rose is gathered only before the early sun vaporizes their organic oils, securing an unblemished fragrance profile.",
      stat: "100% Raw Ingredients"
    },
    {
      title: "Sovereign Scent-Molding",
      text: "We leverage a proprietary dual-induction extraction technique, which prevents delicate aromatic molecules from being scorched. This keeps top notes crisp and prevents base woods from clouding under pressure.",
      stat: "48-Hour Cold Cure"
    },
    {
      title: "Ultimate Concentration",
      text: "Standard eau de cologne has 5% oil concentration. AURÉSCENT is formulated as pure Extrait de Parfum at 30-38% concentration. This heavy loading is why our creations linger for days on skin and garments.",
      stat: "38% Sillage Concentrate"
    }
  ];

  const faqs = [
    {
      q: "What is Extrait de Parfum?",
      a: "It is the most concentrated, purest tier of fine fragrance. While standard Eau de Parfum holds 15-20% oil compounds, our Extraits range from 30-38% raw, rare essential oils, providing an extremely high longevity of 12+ hours with rich depth."
    },
    {
      q: "How does the WhatsApp order system work?",
      a: "When you click 'Order on WhatsApp', a customized booking sequence is automatically generated specifying the perfume name, size selected, and current quote. You will instantly chat with our brand team for discrete, contactless payment and priority dispatch routing."
    },
    {
      q: "Are the formulations cruelty-free?",
      a: "Absolutely. At AURÉSCENT, we never compromise on safety or ethic. For heavy structural base ingredients such as deer musk or absolute civet, we leverage award-winning synthetic biochemical molecules that match the organic, velvety quality perfectly."
    }
  ];

  return (
    <div className="relative min-h-screen bg-[#050505] text-gray-200 overflow-x-hidden selection:bg-[#D4AF37]/30 selection:text-white pb-0">
      {/* Ambient Background Glows */}
      <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-[#4A0E0E] rounded-full blur-[120px] opacity-35 pointer-events-none z-0" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[600px] h-[600px] bg-[#D4AF37] rounded-full blur-[150px] opacity-10 pointer-events-none z-0" />

      {/* Dynamic Background Particle System */}
      <ParticleCanvas />

      {/* Modern Cursor Tracking Trails on Desktops */}
      <CustomCursor />

      {/* HEADER / NAVIGATION BAR */}
      <header
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 border-b ${
          scrolled
            ? "bg-[#050505]/85 backdrop-blur-md py-4 border-white/5"
            : "bg-transparent py-6 border-transparent"
        }`}
        id="lux-header"
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
          {/* Logo Brand Title */}
          <a
            href="#"
            className="font-serif text-2xl tracking-[0.4em] text-[#D4AF37] hover:text-white transition-colors duration-300 relative group flex items-center gap-2 font-bold"
            id="logo-brand"
          >
            AURÉSCENT
            <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-[#D4AF37] group-hover:w-full transition-all duration-300" />
          </a>

          {/* Desktop Navigation Paths */}
          <nav className="hidden md:flex items-center gap-10 font-mono text-[10px] tracking-[0.2em] uppercase text-neutral-400">
            <a href="#hero-banner" className="hover:text-amber-200 transition-colors duration-300">Home</a>
            <a href="#signature-scents" className="hover:text-amber-200 transition-colors duration-300">Collection</a>
            <a href="#olfactory-pyramid" className="hover:text-amber-200 transition-colors duration-300">Scent Architecture</a>
            <a href="#brand-philosophy" className="hover:text-amber-200 transition-colors duration-300 font-medium">Philosophy</a>
            <a href="#critics-review-carousel" className="hover:text-amber-200 transition-colors duration-300">Reviews</a>
          </nav>

          {/* Action Call to Order */}
          <div className="hidden md:flex items-center gap-4">
            <a
              href={getScentConsultationLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2.5 rounded-full border border-white/10 text-[10px] font-mono tracking-widest uppercase hover:bg-white hover:text-black transition-all duration-500 hover:border-white cursor-pointer interactive-hover"
              id="nav-consultation-btn"
            >
              Consultation
            </a>
          </div>

          {/* Hamburger Trigger for Mobile screens */}
          <button
            onClick={() => setIsMobileMenuOpen(true)}
            className="md:hidden text-white p-2 hover:text-[#D4AF37] transition-colors cursor-pointer"
            aria-label="Open navigation menu"
            id="mobile-menu-trigger"
          >
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </header>

      {/* MOBILE OVERLAY NAVIGATION MODULE */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 180 }}
            className="fixed inset-0 z-[100] w-full h-full bg-[#050505] flex flex-col justify-between p-8"
            id="mobile-navigation-overlay"
          >
            <div className="flex justify-between items-center">
              <span className="font-serif text-xl tracking-[0.2em] text-white">AURÉSCENT</span>
              <button
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-white p-2 hover:text-[#D4AF37] cursor-pointer"
                aria-label="Close navigation menu"
                id="mobile-menu-close"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Menu Links */}
            <nav className="flex flex-col gap-8 my-auto font-serif text-3xl tracking-wide font-light text-neutral-300">
              <a
                href="#hero-banner"
                onClick={() => setIsMobileMenuOpen(false)}
                className="hover:text-white hover:translate-x-2 transition-all duration-300"
              >
                Home
              </a>
              <a
                href="#signature-scents"
                onClick={() => setIsMobileMenuOpen(false)}
                className="hover:text-white hover:translate-x-2 transition-all duration-300"
              >
                Collection
              </a>
              <a
                href="#olfactory-pyramid"
                onClick={() => setIsMobileMenuOpen(false)}
                className="hover:text-white hover:translate-x-2 transition-all duration-300"
              >
                Scent Architecture
              </a>
              <a
                href="#brand-philosophy"
                onClick={() => setIsMobileMenuOpen(false)}
                className="hover:text-white hover:translate-x-2 transition-all duration-300"
              >
                Philosophy
              </a>
              <a
                href="#critics-review-carousel"
                onClick={() => setIsMobileMenuOpen(false)}
                className="hover:text-white hover:translate-x-2 transition-all duration-300"
              >
                Reviews
              </a>
            </nav>

            {/* Micro Details in Footer of Menu */}
            <div className="border-t border-white/5 pt-6 flex flex-col gap-4">
              <p className="text-xs text-neutral-500 font-light">Discrete global express delivery. Formulated in Paris.</p>
              <a
                href={getScentConsultationLink()}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setIsMobileMenuOpen(false)}
                className="w-full text-center py-3.5 bg-[#D4AF37] text-black font-mono text-xs uppercase tracking-widest rounded-xl hover:bg-[#F3E5D0] transition-colors"
              >
                Private Consultation
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 1. HERO SECTION */}
      <section
        id="hero-banner"
        className="relative min-h-screen pt-32 pb-20 flex items-center justify-center luxury-grid px-6 md:px-12 z-20"
      >
        <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          {/* Scent statement on the Left */}
          <div className="lg:col-span-7 flex flex-col items-start" id="hero-statement-pane">
            {/* Glow Accent Badge */}
            <div className="flex items-center gap-2 px-3 py-1 bg-white/5 border border-white/10 rounded-full mb-6 relative overflow-hidden group">
              <span className="relative z-10 w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
              <span className="relative z-10 text-[9px] font-mono tracking-[0.25em] text-amber-200 uppercase">THE CROWN OF SILK AND OUD</span>
            </div>

            <h1 className="font-serif text-5xl sm:text-6xl xl:text-[5.5rem] leading-[1.05] tracking-tight text-white mb-6 font-light">
              Crafted for <br />
              <span className="relative inline-block font-style-italic font-semibold italic text-[#D4AF37] animate-luxury-glow">
                Presence
              </span>
            </h1>

            <p className="text-neutral-400 text-sm sm:text-base xl:text-lg max-w-2xl mb-10 leading-relaxed font-light">
              AURÉSCENT is an elegant laboratory compounding elite botanical oils, dark aged Agarwood, and crystallic spices. Designed to react with raw human temperature to forge a deep, custom aesthetic identity.
            </p>

            <div className="flex flex-wrap items-center gap-4 w-full sm:w-auto">
              <a
                href="#signature-scents"
                className="w-full sm:w-auto px-8 py-4 bg-[#D4AF37] text-black text-xs font-mono tracking-widest uppercase hover:bg-white hover:text-black transition-all duration-500 rounded-xl hover:shadow-[0_0_20px_rgba(212,175,55,0.4)] text-center font-bold"
                id="hero-cta-shop"
              >
                Shop Collection
              </a>
              <a
                href="#olfactory-pyramid"
                className="w-full sm:w-auto px-8 py-4 border border-white/10 text-white text-xs font-mono tracking-widest uppercase hover:bg-neutral-900 transition-all duration-500 rounded-xl text-center flex items-center justify-center gap-2 hover:border-white/20"
                id="hero-cta-discover"
              >
                Explore Scent Pyramid
                <ArrowRight className="w-4 h-4 text-[#D4AF37]" />
              </a>
            </div>

            {/* Visual Micro Stat indicators */}
            <div className="grid grid-cols-3 gap-8 mt-16 border-t border-white/5 pt-8 w-full max-w-lg select-none">
              <div className="flex flex-col">
                <span className="text-3xl font-serif text-white font-light">38%</span>
                <span className="text-[10px] text-neutral-500 font-mono tracking-wider mt-1 uppercase">Sillage Conc.</span>
              </div>
              <div className="flex flex-col">
                <span className="text-3xl font-serif text-white font-light">12h+</span>
                <span className="text-[10px] text-neutral-500 font-mono tracking-wider mt-1 uppercase">Longevity</span>
              </div>
              <div className="flex flex-col">
                <span className="text-3xl font-serif text-white font-light">48h</span>
                <span className="text-[10px] text-neutral-500 font-mono tracking-wider mt-1 uppercase">Aroma Aging</span>
              </div>
            </div>
          </div>

          {/* Cinematic Interactive Card Showcase on the right */}
          <div className="lg:col-span-5 flex justify-center w-full" id="hero-floating-showcase">
            <FloatingCard
              glowColor="rgba(212, 175, 55, 0.3)"
              className="w-full max-w-[360px] aspect-[0.75/1] p-6 flex flex-col justify-between border border-white/10 bg-neutral-950/60"
              id="hero-rotating-perfume"
            >
              {/* Product Card Top Header */}
              <div className="flex justify-between items-start">
                <span className="text-[9px] font-mono tracking-widest text-[#D4AF37] uppercase">Maison Signature</span>
                <div className="flex items-center gap-1.5 px-2 py-0.5 rounded border border-amber-500/10 bg-amber-500/5 text-amber-300 text-[10px] font-mono">
                  ★ 4.9
                </div>
              </div>

              {/* Floating Container (Img) */}
              <div className="relative w-full aspect-[1/1] my-4 flex items-center justify-center">
                {/* Smoky backdrop effect inside card */}
                <div className="absolute inset-0 bg-radial from-amber-500/20 via-transparent to-transparent opacity-60 filter blur-xl animate-pulse" />
                
                <img
                  src={royalOudImg}
                  alt="AURÉSCENT Royal Oud Signature"
                  referrerPolicy="no-referrer"
                  className="w-[85%] h-[85%] object-contain animate-floating z-10"
                />
              </div>

              {/* Product Card Footer */}
              <div className="pt-4 border-t border-white/5 flex flex-col">
                <span className="text-xs font-mono text-neutral-400">01 / ROYAL OUD</span>
                <div className="flex justify-between items-baseline mt-1">
                  <h2 className="font-serif text-2xl font-semibold text-white tracking-widest">ROYAL OUD</h2>
                  <span className="text-lg font-mono text-[#D4AF37]">$165</span>
                </div>
                <p className="text-[10px] text-neutral-500 font-light mt-1.5">Liquid golden saffron paired with ancient, high-concentration Cambodian Oud.</p>
              </div>
            </FloatingCard>
          </div>
        </div>
      </section>

      {/* 2 & 3. FEATURED & SIGNATURE COLLECTION */}
      <section
        id="signature-scents"
        className="relative py-28 border-t border-white/5 bg-[#050505]/40 z-20 px-6 md:px-12"
      >
        <div className="max-w-7xl mx-auto w-full">
          {/* Header titles */}
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6" id="collection-header-titles">
            <div>
              <span className="text-xs font-mono tracking-widest text-[#D4AF37] uppercase block mb-3">CURATED HARVESTS</span>
              <h2 className="font-serif text-3xl sm:text-5xl font-light tracking-wide text-white">
                Discover <span className="font-style-italic italic text-amber-100">Signature Collections</span>
              </h2>
            </div>

            {/* Filter buttons */}
            <div className="flex flex-wrap items-center gap-2 border border-white/5 bg-neutral-950 p-1.5 rounded-full z-20">
              {(["All", "Men", "Women", "Unisex"] as const).map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-5 py-2 rounded-full text-[10px] font-mono tracking-widest uppercase transition-all cursor-pointer ${
                    selectedCategory === cat
                      ? "bg-[#D4AF37] text-black font-semibold"
                      : "text-neutral-500 hover:text-white"
                  }`}
                  id={`cat-filter-${cat}`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Dynamic Interactive Catalog Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8" id="product-cards-grid">
            <AnimatePresence mode="popLayout">
              {filteredCollection.map((p) => {
                const currentSize = productSizes[p.id] || "50ml";
                const currentPrice = p.sizePrices[currentSize];

                return (
                  <motion.div
                    key={p.id}
                    layoutOnMount
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.4 }}
                    className="flex flex-col relative"
                  >
                    <FloatingCard
                      glowColor={p.colors.glow}
                      className="w-full aspect-[0.68/1] p-5 flex flex-col justify-between h-full bg-[#070707] border border-white/5 hover:border-white/10"
                      id={`p-card-${p.id}`}
                    >
                      {/* Top bar rating and label */}
                      <div className="flex justify-between items-center select-none">
                        <span className={`text-[9px] font-mono px-2 py-0.5 rounded border ${p.colors.badge} uppercase tracking-wider`}>
                          {p.category}
                        </span>
                        <div className="flex items-center gap-1 text-[10px] text-amber-300 font-mono">
                          <span>★</span>
                          <span>{p.rating}</span>
                        </div>
                      </div>

                      {/* Floating Product Image */}
                      <div className="relative w-full aspect-[1/1] overflow-hidden my-4 flex items-center justify-center">
                        {/* Dynamic backdrop relative to theme color */}
                        <div className="absolute inset-x-0 bottom-4 top-12 bg-radial from-white/[0.04] via-transparent to-transparent opacity-80 filter blur-xl" />
                        <img
                          src={p.image}
                          alt={p.name}
                          referrerPolicy="no-referrer"
                          className="w-[85%] h-[85%] object-contain group-hover:scale-110 transition-transform duration-700 select-none animate-floating"
                        />
                      </div>

                      {/* Meta titles details */}
                      <div>
                        <span className="text-[10px] font-mono text-neutral-500 uppercase tracking-widest">{p.tagline}</span>
                        <h3 className="font-serif text-2xl text-white tracking-wide mt-0.5 font-medium">{p.name}</h3>
                        
                        {/* Interactive Fragrance Notes badge list */}
                        <div className="flex flex-wrap gap-1.5 mt-2.5">
                          {p.notes.base.slice(0, 2).map((b) => (
                            <span key={b} className="text-[9px] font-mono px-2 py-0.5 rounded border border-neutral-800 bg-neutral-900/60 text-neutral-400">
                              {b}
                            </span>
                          ))}
                          <span className="text-[9px] font-mono px-2 py-0.5 rounded border border-neutral-800 bg-neutral-900/60 text-neutral-400">
                             + {p.notes.top[0]}
                          </span>
                        </div>

                        {/* Interactive Scent Drawer Accordion (Expand story) */}
                        <div className="mt-4 pt-3.5 border-t border-white/5 flex flex-col">
                          <label className="text-[9px] font-mono tracking-widest text-[#D4AF37]/70 uppercase mb-2">DECANT CAPACITY</label>
                          <div className="flex items-center gap-3 w-full">
                            {/* Sizing toggle options */}
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                handleSizeToggle(p.id, "50ml");
                              }}
                              className={`flex-1 text-center py-1.5 rounded text-[10px] font-mono transition-all border cursor-pointer ${
                                currentSize === "50ml"
                                  ? "bg-neutral-800 text-white border-neutral-600 font-bold"
                                  : "bg-transparent text-neutral-500 border-neutral-900 hover:text-neutral-300"
                              }`}
                              id={`toggle-${p.id}-50ml`}
                            >
                              50 ML
                            </button>
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                handleSizeToggle(p.id, "100ml");
                              }}
                              className={`flex-1 text-center py-1.5 rounded text-[10px] font-mono transition-all border cursor-pointer ${
                                currentSize === "100ml"
                                  ? "bg-neutral-800 text-white border-neutral-600 font-bold"
                                  : "bg-transparent text-neutral-500 border-neutral-900 hover:text-neutral-300"
                              }`}
                              id={`toggle-${p.id}-100ml`}
                            >
                              100 ML
                            </button>
                          </div>
                        </div>

                        {/* Interactive bottom order panel */}
                        <div className="mt-5 flex items-center justify-between gap-4 border-t border-white/5 pt-4">
                          <div className="flex flex-col">
                            <span className="text-[9px] font-mono text-neutral-500 uppercase tracking-wider">TOTAL INVOICE</span>
                            <span className="text-xl font-mono text-white mt-0.5 font-bold">${currentPrice}</span>
                          </div>

                          <a
                            href={getWhatsAppLink(p)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex-1 py-3 px-2 rounded-xl bg-[#D4AF37] text-black hover:bg-[#F3E5D0] text-[10px] font-mono font-bold uppercase tracking-wider text-center flex items-center justify-center gap-1.5 transition-colors cursor-pointer interactive-hover hover:shadow-[0_4px_15px_rgba(212,175,55,0.25)]"
                            onClick={(e) => e.stopPropagation()}
                            id={`wa-order-${p.id}`}
                          >
                            <ShoppingBag className="w-3.5 h-3.5 fill-black stroke-none shrink-0" />
                            Order 
                          </a>
                        </div>
                      </div>
                    </FloatingCard>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* NEW INTERACTIVE FEATURE: DYNAMIC SCENT COMBINATION EXPLORER */}
      <section className="relative py-24 z-20 px-6 md:px-12 bg-neutral-950/20 border-t border-white/5">
        <div className="max-w-4xl mx-auto w-full text-center">
          <span className="text-xs font-mono tracking-widest text-[#D4AF37] uppercase mb-3 block">SCENT COMBINATION ALCHEMY</span>
          <h2 className="font-serif text-3xl sm:text-5xl font-light tracking-wide text-white mb-6">
            Layer Your Atmosphere
          </h2>
          <p className="text-neutral-400 text-sm md:text-base leading-relaxed font-light max-w-2xl mx-auto mb-12">
            AURÉSCENT Extraits are engineered with complementary molecular weights. For an extremely deep presence, try layering a warm smoky base with a frosted silver mint crown. Discover your personalized fusion below.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left max-w-3xl mx-auto">
            {/* Combo Card 1 */}
            <div className="p-6 rounded-2xl border border-white/5 bg-neutral-950/60 backdrop-blur-md flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-[10px] font-mono text-amber-400 tracking-wider font-bold">THE EMERALD ROYALTY</span>
                  <span className="text-xs text-neutral-500 font-mono">Heavy Sillage</span>
                </div>
                <h4 className="font-serif text-xl text-white font-semibold mb-2">Royal Oud + Rouge Solaire</h4>
                <p className="text-xs text-neutral-400 leading-relaxed font-light">
                  Layering our Cambodian Oud base with the sweet crimson leather of blackberries and Damascus rose orchid. Yields an incredibly deep, royal resin aura that commands attention in any evening collection.
                </p>
              </div>
              <div className="mt-6 border-t border-white/5 pt-4 flex items-center justify-between">
                <span className="text-[10px] text-neutral-500 font-mono">Longevity: 15+ Hours</span>
                <a
                  href={`https://wa.me/919000000000?text=${encodeURIComponent("Hello AURÉSCENT, I want to inquire about the layered fragrance combination: Royal Oud + Rouge Solaire!")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-[#D4AF37] hover:text-white transition-colors font-mono flex items-center gap-1"
                >
                  Inquire Combo <ChevronRight className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Combo Card 2 */}
            <div className="p-6 rounded-2xl border border-white/5 bg-neutral-950/60 backdrop-blur-md flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-[10px] font-mono text-amber-400 tracking-wider font-bold">THE ELECTRIC CHILL</span>
                  <span className="text-xs text-neutral-500 font-mono">Moderate / Vibrant</span>
                </div>
                <h4 className="font-serif text-xl text-white font-semibold mb-2">Nuit Blanche + Mystique Musk</h4>
                <p className="text-xs text-neutral-400 leading-relaxed font-light">
                  Layering white musk molecules and midnight cypress incense with silver frosted spearmint elements. Fuses sweet and icy coordinates, leaving a incredibly clean, crisp profile optimal for corporate settings.
                </p>
              </div>
              <div className="mt-6 border-t border-white/5 pt-4 flex items-center justify-between">
                <span className="text-[10px] text-neutral-500 font-mono">Longevity: 10-12 Hours</span>
                <a
                  href={`https://wa.me/919000000000?text=${encodeURIComponent("Hello AURÉSCENT, I want to inquire about the layered fragrance combination: Nuit Blanche + Mystique Musk!")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-[#D4AF37] hover:text-white transition-colors font-mono flex items-center gap-1"
                >
                  Inquire Combo <ChevronRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. OLFACTORY PYRAMID DETAIL SECTION (Custom NotesVisualizer inside) */}
      <section
        id="pyramid-interactive"
        className="relative py-28 border-t border-white/5 bg-[#030303] z-20 px-6 md:px-12"
      >
        <div className="max-w-7xl mx-auto w-full">
          <NotesVisualizer />
        </div>
      </section>

      {/* 5. BRAND PHILOSOPHY STORYTELLING ELEMENT */}
      <section
        id="brand-philosophy"
        className="relative py-28 border-t border-white/5 bg-[#050505]/60 z-20 px-6 md:px-12"
      >
        <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          {/* Detailed Image/Illustration representation of brand story */}
          <div className="lg:col-span-5 flex flex-col items-center" id="philosophy-visual-block">
            <div className="relative w-full max-w-[380px] aspect-[0.8/1] rounded-2xl border border-white/5 bg-neutral-950 p-6 flex flex-col justify-between overflow-hidden">
              <div className="absolute inset-0 z-0 bg-gradient-to-t from-neutral-950 via-neutral-950/40 to-transparent pointer-events-none" />
              
              {/* Absorbent decorative circles representing gold/resin extraction */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 rounded-full border border-[#D4AF37]/10 bg-radial from-[#D4AF37]/5 to-transparent blur-xl animate-pulse" />

              <div className="flex justify-between items-start z-10 select-none">
                <span className="text-[10px] font-mono tracking-widest text-[#D4AF37] uppercase">Maison extraction labs</span>
                <Globe className="w-5 h-5 text-neutral-600" />
              </div>

              {/* Decorative chemistry botanical details */}
              <div className="z-10 bg-black/60 backdrop-blur border border-white/5 p-4 rounded-xl max-w-sm mt-auto select-none">
                <span className="text-[8px] font-mono text-amber-400 tracking-widest uppercase">LAB CRITICAL FACTOR</span>
                <h4 className="font-serif text-lg text-white font-medium mt-1">Sovereign Distillation Code</h4>
                <p className="text-[10px] text-neutral-400 font-light mt-1.5">Traditional iron and copper stills are micro-regulated to retain delicate damascene flower chains undamaged.</p>
              </div>
            </div>
          </div>

          {/* Scent story narratives */}
          <div className="lg:col-span-7 flex flex-col justify-center" id="philosophy-manifest-pane">
            <span className="text-xs font-mono tracking-widest text-[#D4AF37] uppercase block mb-3">FOUNDRY PRINCIPLES</span>
            <h2 className="font-serif text-4xl sm:text-5xl font-light tracking-wide text-white mb-8">
              Immortal Chemistry, <br />
              <span className="italic text-amber-100">Handcrafted Sillage</span>
            </h2>

            <p className="text-neutral-400 text-sm leading-relaxed mb-10 font-light max-w-xl">
              We reject modern commercial compromises where perfumes are heavily watered down. At AURÉSCENT, we harvest slow-growth woods, hand-squeeze orange blossom peels, and age Cambodian agarwood inside dark concrete cellars for three full summers before bottling.
            </p>

            {/* Carousel navigation of steps */}
            <div className="grid grid-cols-1 gap-6 mb-10">
              {storySteps.map((step, index) => (
                <div
                  key={step.title}
                  onClick={() => setActiveStoryIndex(index)}
                  className={`p-4 rounded-xl border cursor-pointer transition-all duration-300 flex items-center justify-between ${
                    activeStoryIndex === index
                      ? "bg-white/5 border-[#D4AF37]/30 shadow-[0_4px_25px_rgba(212,175,55,0.06)]"
                      : "bg-[#0b0b0b] border-white/5 hover:border-white/10"
                  }`}
                  id={`story-step-${index}`}
                >
                  <div className="flex items-center gap-4">
                    <span className="font-mono text-xs text-[#D4AF37] w-6">0{index + 1}</span>
                    <div>
                      <h4 className="font-serif text-lg text-white font-medium">{step.title}</h4>
                      {activeStoryIndex === index && (
                        <p className="text-xs text-neutral-400 font-light mt-1.5 leading-relaxed max-w-md">
                          {step.text}
                        </p>
                      )}
                    </div>
                  </div>
                  <span className="text-[10px] font-mono tracking-widest text-neutral-400 bg-neutral-900 border border-neutral-800 px-3 py-1 rounded">
                    {step.stat}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. WHY CHOOSE US (Luxury advantages) */}
      <section
        id="why-choose-us"
        className="relative py-28 border-t border-white/5 bg-[#030303] z-20 px-6 md:px-12"
      >
        <div className="max-w-7xl mx-auto w-full text-center">
          <span className="text-xs font-mono tracking-widest text-[#D4AF37] uppercase mb-3 block"> imperial benchmarks</span>
          <h2 className="font-serif text-3xl sm:text-5xl font-light tracking-wide text-white mb-16">
            The Auréscent <span className="italic text-amber-100">Distinction</span>
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 text-left" id="advantages-cards-grid">
            {/* Advantage 1 */}
            <div className="p-6 rounded-2xl border border-white/5 bg-neutral-950/60 flex flex-col justify-between hover:border-[#D4AF37]/20 transition-all group lg:min-h-[220px]">
              <div className="p-3.5 rounded-xl border border-white/10 w-fit bg-neutral-950 text-[#D4AF37] group-hover:bg-[#D4AF37] group-hover:text-black transition-colors duration-500 flex items-center justify-center">
                <Clock className="w-5 h-5" />
              </div>
              <div className="mt-8">
                <h4 className="font-serif text-xl text-white font-medium tracking-wide">Immortal Sillage</h4>
                <p className="text-xs text-neutral-400 leading-relaxed font-light mt-2">
                  Formulated at 38% concentration. A single morning application remains present onto your evening attire.
                </p>
              </div>
            </div>

            {/* Advantage 2 */}
            <div className="p-6 rounded-2xl border border-white/5 bg-neutral-950/60 flex flex-col justify-between hover:border-[#D4AF37]/20 transition-all group lg:min-h-[220px]">
              <div className="p-3.5 rounded-xl border border-white/10 w-fit bg-neutral-950 text-[#D4AF37] group-hover:bg-[#D4AF37] group-hover:text-black transition-colors duration-500 flex items-center justify-center">
                <Droplet className="w-5 h-5 animate-pulse" />
              </div>
              <div className="mt-8">
                <h4 className="font-serif text-xl text-white font-medium tracking-wide">Imported Rare Oils</h4>
                <p className="text-xs text-neutral-400 leading-relaxed font-light mt-2">
                  Pure Cambodian Agarwood extract and Taif rose absolutes integrated in limited, sequential editions.
                </p>
              </div>
            </div>

            {/* Advantage 3 */}
            <div className="p-6 rounded-2xl border border-white/5 bg-neutral-950/60 flex flex-col justify-between hover:border-[#D4AF37]/20 transition-all group lg:min-h-[220px]">
              <div className="p-3.5 rounded-xl border border-white/10 w-fit bg-neutral-950 text-[#D4AF37] group-hover:bg-[#D4AF37] group-hover:text-black transition-colors duration-500 flex items-center justify-center">
                <Package className="w-5 h-5" />
              </div>
              <div className="mt-8">
                <h4 className="font-serif text-xl text-white font-medium tracking-wide">Imperial Packaging</h4>
                <p className="text-xs text-neutral-400 leading-relaxed font-light mt-2">
                  Each frosted crystal vessel is aligned inside heavy structural, gold-embossed black volcanic drawers.
                </p>
              </div>
            </div>

            {/* Advantage 4 */}
            <div className="p-6 rounded-2xl border border-white/5 bg-neutral-950/60 flex flex-col justify-between hover:border-[#D4AF37]/20 transition-all group lg:min-h-[220px]">
              <div className="p-3.5 rounded-xl border border-white/10 w-fit bg-neutral-950 text-[#D4AF37] group-hover:bg-[#D4AF37] group-hover:text-black transition-colors duration-500 flex items-center justify-center">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div className="mt-8">
                <h4 className="font-serif text-xl text-white font-medium tracking-wide">Discrete Priority Courier</h4>
                <p className="text-xs text-neutral-400 leading-relaxed font-light mt-2">
                  Contactless payment with overnight high-priority shipping, tracked securely at every stage.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. CUSTOMER REVIEWS (Luxury Critics Testimonials) */}
      <section
        id="testimonials-opinions"
        className="relative py-28 border-t border-white/5 bg-[#050505]/40 z-20 px-6 md:px-12"
      >
        <div className="max-w-7xl mx-auto w-full flex flex-col items-center">
          <span className="text-xs font-mono tracking-widest text-[#D4AF37] uppercase mb-3 text-center"> GLOBAL CONNOISSEURS</span>
          <h2 className="font-serif text-3xl sm:text-5xl font-light tracking-wide text-white mb-16 text-center">
            The Scent <span className="italic text-amber-100">Critiques</span>
          </h2>

          <ReviewsCarousel />
        </div>
      </section>

      {/* RECEPTIVE HELP / CONTACT FAQ SECTION */}
      <section className="relative py-28 border-t border-white/5 bg-[#030303] z-20 px-6 md:px-12">
        <div className="max-w-4xl mx-auto w-full">
          <div className="text-center mb-16">
            <span className="text-xs font-mono tracking-widest text-[#D4AF37] uppercase mb-3 block">CONCIERGE INQUIRIES</span>
            <h2 className="font-serif text-3xl sm:text-4xl text-white font-light tracking-wide">Acquisition & Delivery</h2>
            <p className="text-neutral-500 text-xs mt-2 font-mono">Frequently Asked Questions</p>
          </div>

          <div className="flex flex-col gap-4 max-w-3xl mx-auto" id="acquisition-faq-parent">
            {faqs.map((faq, idx) => (
              <div
                key={idx}
                className="rounded-xl border border-white/5 bg-neutral-950/50 overflow-hidden transition-colors"
                id={`faq-item-${idx}`}
              >
                <button
                  onClick={() => setActiveFaq(activeFaq === idx ? null : idx)}
                  className="w-full flex justify-between items-center p-5 text-left text-white hover:text-[#D4AF37] transition-colors cursor-pointer"
                >
                  <span className="font-serif text-base md:text-lg font-medium">{faq.q}</span>
                  <Plus className={`w-5 h-5 text-[#D4AF37] transition-transform duration-300 ${activeFaq === idx ? "rotate-45" : ""}`} />
                </button>
                <AnimatePresence>
                  {activeFaq === idx && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="border-t border-white/5 bg-neutral-950/80"
                    >
                      <p className="p-5 text-xs md:text-sm text-neutral-400 leading-relaxed font-light">
                        {faq.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MODISH NEWSLETTER SUBSCRIPTION FOR THE PRIVATE SOCIETY */}
      <section className="relative py-28 border-t border-white/5 bg-[#050505]/75 z-20 px-6 sm:px-12">
        <div className="max-w-3xl mx-auto w-full text-center relative p-8 sm:p-12 rounded-3xl border border-white/5 bg-neutral-950/40 backdrop-blur-md overflow-hidden">
          {/* Subtle concentric details */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full border border-white/[0.0125] pointer-events-none select-none" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] rounded-full border border-white/[0.02] pointer-events-none select-none" />

          <span className="text-[10px] font-mono tracking-widest text-[#D4AF37] uppercase mb-4 block">THE PRIVATE RESERVE SOCIETY</span>
          <h2 className="font-serif text-3xl sm:text-4xl text-white font-light tracking-wide mb-4">Privé Announcements</h2>
          <p className="text-neutral-400 text-xs sm:text-sm max-w-lg mx-auto mb-8 font-light leading-relaxed">
            Register your coordinates to receive early invitations for limited-run extraits, exclusive batch codes, and seasonal harvests.
          </p>

          <AnimatePresence mode="wait">
            {!submittedNewsletter ? (
              <motion.form
                key="form"
                initial={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onSubmit={(e) => {
                  e.preventDefault();
                  if (newsletterEmail) setSubmittedNewsletter(true);
                }}
                className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto z-20 relative"
              >
                <input
                  type="email"
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  placeholder="Enter your email coordinates"
                  required
                  className="flex-1 py-3 px-4 rounded-xl border border-white/10 bg-black text-white text-xs font-mono placeholder:text-neutral-600 focus:outline-none focus:border-[#D4AF37]/60 transition-colors"
                />
                <button
                  type="submit"
                  className="py-3 px-6 rounded-xl bg-[#D4AF37] text-black text-xs font-mono font-bold tracking-widest uppercase hover:bg-[#F3E5D0] transition-colors flex items-center justify-center gap-2 cursor-pointer interactive-hover"
                >
                  Confirm Coordinates
                  <Send className="w-3 h-3 text-black fill-none shrink-0" />
                </button>
              </motion.form>
            ) : (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center gap-3 py-4 max-w-sm mx-auto"
              >
                <div className="w-10 h-10 rounded-full border border-emerald-500/20 bg-emerald-500/10 text-emerald-400 flex items-center justify-center">
                  <BookmarkCheck className="w-5 h-5" />
                </div>
                <h4 className="font-serif text-lg text-white font-medium">Inscribed Successfully</h4>
                <p className="text-[11px] text-neutral-400 font-mono">You will receive the Batch 01 digest shortly.</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* 9. BRAND FOOTER WRAPPER */}
      <footer className="relative bg-[#020202] text-[#8e8e8e] pt-16 pb-12 border-t border-white/5 z-20 px-6 md:px-12">
        <div className="max-w-7xl mx-auto w-full flex flex-col gap-12">
          
          {/* Main Footer blocks */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12" id="footer-blocks-grid">
            {/* Column 1 - Brand description */}
            <div className="flex flex-col gap-4">
              <span className="font-serif text-xl tracking-[0.25em] text-white">AURÉSCENT</span>
              <p className="text-xs text-neutral-500 leading-relaxed font-light">
                An elite laboratory crafting high-concentration boutique extraits de parfum. Blended for sillage, longevity, and discrete presence.
              </p>
              <div className="flex items-center gap-4 mt-2">
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-full border border-white/5 bg-neutral-950/60 hover:text-white hover:border-[#D4AF37]/40 transition-all text-[#D4AF37] cursor-pointer"
                  aria-label="Follow us on Instagram"
                >
                  <Instagram className="w-4 h-4" />
                </a>
                <a
                  href="https://twitter.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-full border border-white/5 bg-neutral-950/60 hover:text-white hover:border-[#D4AF37]/40 transition-all text-[#D4AF37] cursor-pointer"
                  aria-label="Consult us on Twitter"
                >
                  <Compass className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Column 2 - Links */}
            <div className="flex flex-col gap-4">
              <h5 className="text-[10px] font-mono tracking-widest text-[#D4AF37] uppercase">Maison Collections</h5>
              <div className="flex flex-col gap-2 font-mono text-[10px] tracking-wider uppercase text-neutral-500">
                <a href="#signature-scents" className="hover:text-white transition-colors">Royal Oud Signature</a>
                <a href="#signature-scents" className="hover:text-white transition-colors">Rouge Solaire Absolute</a>
                <a href="#signature-scents" className="hover:text-white transition-colors">Nuit Blanche Silver</a>
                <a href="#signature-scents" className="hover:text-white transition-colors">Mystique Musk Obsidian</a>
              </div>
            </div>

            {/* Column 3 - Corporate */}
            <div className="flex flex-col gap-4">
              <h5 className="text-[10px] font-mono tracking-widest text-[#D4AF37] uppercase">Scent Concierge</h5>
              <div className="flex flex-col gap-2 font-mono text-[10px] tracking-wider uppercase text-neutral-500">
                <a href={getScentConsultationLink()} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">Private Booking</a>
                <a href="#why-choose-us" className="hover:text-white transition-colors">Shipment Coordinates</a>
                <a href="#acquisition-faq-parent" className="hover:text-white transition-colors">Acquisition FAQ</a>
                <span className="text-[#8e8e8e]/55">Wholesale coordinates by invitation only</span>
              </div>
            </div>

            {/* Column 4 - Contact coordinates */}
            <div className="flex flex-col gap-4">
              <h5 className="text-[10px] font-mono tracking-widest text-[#D4AF37] uppercase">Maison Coordinates</h5>
              <p className="text-xs text-neutral-500 leading-relaxed font-light">
                Maison Auréscent Labs,<br />
                Place de la Concorde, 75008 Paris, France.<br />
                <span className="text-[#D4AF37]/70 font-mono text-[10px] font-medium block mt-2">concierge@aurescent.com</span>
              </p>
            </div>
          </div>

          <div className="border-t border-white/5 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-[10px] font-mono tracking-wider uppercase">
            <span>© 2026 AURÉSCENT PARFUMERY. All rights reserved.</span>
            <div className="flex gap-6 text-neutral-600">
              <span className="hover:text-white transition-colors cursor-help">Terms of Reserve</span>
              <span className="hover:text-white transition-colors cursor-help">Discrete Data Privacy</span>
            </div>
          </div>
        </div>
      </footer>

      {/* 8. FLOATING WHATSAPP BUTTON WITH PULSE ANIMATION */}
      <a
        href={getScentConsultationLink()}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 p-4 rounded-full bg-[#25D366] text-white hover:bg-emerald-400 transition-all cursor-pointer shadow-[0_0_20px_rgba(37,211,102,0.4)] flex items-center justify-center hover:scale-110 interactive-hover group"
        aria-label="Order and chat on WhatsApp Support"
        id="floating-whatsapp-trigger"
      >
        {/* Pulsing ring */}
        <span className="absolute inset-0 rounded-full bg-[#25D366]/40 filter blur-sm animate-ping pointer-events-none" />
        
        {/* Custom luxury messaging tooltip */}
        <span className="absolute right-14 top-1/2 -translate-y-1/2 px-3 py-1.5 rounded-lg bg-black/95 text-white border border-[#D4AF37]/20 text-[9px] font-mono tracking-wider uppercase opacity-0 group-hover:opacity-100 transition-all duration-300 pointer-events-none whitespace-nowrap hidden sm:inline-block">
          Scent Consultations
        </span>

        <svg
          viewBox="0 0 24 24"
          className="w-6 h-6 fill-white stroke-none shrink-0"
        >
          <path d="M12.004 2C6.51 2 2.014 6.5 2.014 12c0 1.892.536 3.66 1.46 5.176L2 22l4.98-.124c1.458.825 3.125 1.29 4.908 1.29 5.49 0 9.99-4.5 9.99-10S17.49 2 12.004 2zm0 1.662c4.542 0 8.27 3.738 8.27 8.318s-3.727 8.32-8.27 8.32c-1.543 0-2.986-.427-4.227-1.17l-.304-.176-2.93.072.76-2.834-.2-.315a8.156 8.156 0 0 1-1.37-4.577c0-4.58 3.73-8.318 8.27-8.318zm-3.6 2.923c-.15 0-.34.062-.497.234-.157.173-.61.597-.61 1.458s.625 1.69.712 1.812c.088.12.195.275.485.426.792.41 1.396.653 2.052.884.282.1.58.114.773.084.21-.033.61-.25.696-.492.086-.242.086-.45.06-.492s-.1-.08-.223-.146c-.126-.062-.712-.352-.823-.393-.11-.04-.19-.06-.273.063s-.313.394-.383.475c-.07.08-.14.093-.263.03s-.52-.19-.99-.61c-.366-.327-.613-.73-.685-.853s-.008-.19.053-.25c.056-.056.126-.145.19-.21.062-.07.08-.12.12-.196.04-.078.02-.142-.01-.205s-.273-.66-.375-.902c-.097-.24-.2-.2-.273-.2z" />
        </svg>
      </a>
    </div>
  );
}

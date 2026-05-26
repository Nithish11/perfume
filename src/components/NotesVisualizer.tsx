import { useState, ComponentType } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Flame, Wind, Sparkles, Compass, AlertCircle } from "lucide-react";

interface NoteIngredient {
  name: string;
  source: string;
  desc: string;
  intensity: number; // 1-100%
  rarity: "Exotic" | "Rare" | "Artisanal" | "Wild-Harvested";
}

interface PyramidalNote {
  title: string;
  subtitle: string;
  duration: string;
  icon: ComponentType<{ className?: string }>;
  description: string;
  notes: NoteIngredient[];
}

const PYRAMID_DATA: Record<string, PyramidalNote> = {
  top: {
    title: "Top Notes",
    subtitle: "The Immediate Prelude",
    duration: "First 15 Minutes",
    icon: Wind,
    description: "Vibrant, fleeting essences that greet your senses instantly upon dispersion. These top notes set the atmosphere of the fragrance, representing the initial luxurious introduction.",
    notes: [
      { name: "Saffron Crocus", source: "Kashmir, India", desc: "Golden strands of precious saffron providing a bittersweet, leathery metallic prologue.", intensity: 85, rarity: "Rare" },
      { name: "Calabrian Bergamot", source: "Calabria, Italy", desc: "Sun-ripened, sparkling green peel extract offering a crisp, citrus-floral complexity.", intensity: 78, rarity: "Artisanal" },
      { name: "Pink Peppercorn", source: "Madagascar", desc: "Spiced, rosy-tinged berries adding a vibrant, dry-woody spark of electric sharpness.", intensity: 70, rarity: "Wild-Harvested" },
    ],
  },
  middle: {
    title: "Heart Notes",
    subtitle: "The Core Identity",
    duration: "2 - 4 Hours",
    icon: Flame,
    description: "As the top notes disperse, the core of the fragrance blooms. Warm, opulent, and elegant, these full-bodied heart notes bind the composition and formulate the perfume's true character.",
    notes: [
      { name: "Damascus Rose", source: "Taif, Saudi Arabia", desc: "Hand-picked at dawn, yielding an ultra-rich, honeyed, velvety floral absolute.", intensity: 92, rarity: "Exotic" },
      { name: "Black Orchid", source: "Fujian, China", desc: "Rare, deep, dark forest orchid providing a sweet, dark, slightly earthy velvet sensuality.", intensity: 84, rarity: "Exotic" },
      { name: "Sumatran Patchouli", source: "Sumatra, Indonesia", desc: "Aged iron-distilled leaves offering a deeply aromatic, woody, dark chocolate nuance.", intensity: 80, rarity: "Artisanal" },
    ],
  },
  base: {
    title: "Base Notes",
    subtitle: "The Lasting Memory",
    duration: "8 - 12+ Hours",
    icon: Sparkles,
    description: "The magnificent, resonant anchor of the creation. Rich oils, heavy resins, and premium musk molecules fuse with your skin chemistry, lingering as a deep signature scent trail.",
    notes: [
      { name: "Cambodi Oud", source: "Ancient Pailin, Cambodia", desc: "Ultra-aged wild-forest agarwood. Deeply complex, animalic, sweet, and smoky resinous majesty.", intensity: 98, rarity: "Exotic" },
      { name: "Dark Madagascar Vanilla", source: "Sava Region, Madagascar", desc: "Slow-cured black vanilla pods producing a deep, balsamic, smoky-sweet comfort.", intensity: 88, rarity: "Rare" },
      { name: "Siberian Deer Musk (Synthetic)", source: "Siberia (Cruelty-Free)", desc: "Warm, velvety cosmic absolute bridging the entire fragrance seamlessly with skin warmth.", intensity: 90, rarity: "Artisanal" },
    ],
  },
};

export default function NotesVisualizer() {
  const [activeLayer, setActiveLayer] = useState<"top" | "middle" | "base">("middle");
  const [hoveredIngredient, setHoveredIngredient] = useState<NoteIngredient | null>(null);

  const selectedData = PYRAMID_DATA[activeLayer];

  return (
    <div className="w-full flex flex-col md:flex-row gap-12 items-center" id="olfactory-pyramid">
      {/* Interactive Pyramid Design Grid */}
      <div className="w-full md:w-1/2 flex flex-col items-center select-none">
        <span className="text-xs font-mono tracking-widest text-[#C5A880] mb-3">EXPERIENCE THE ARCHITECTURE</span>
        <h3 className="font-serif text-2xl lg:text-3xl text-white mb-10 tracking-wide">Olfactory Pyramid</h3>
        
        <div className="relative w-full max-w-[420px] aspect-[1.15/1] flex flex-col gap-2 justify-end">
          {/* Top Layer */}
          <button
            onClick={() => {
              setActiveLayer("top");
              setHoveredIngredient(null);
            }}
            className={`w-[45%] mx-auto h-20 transition-all duration-500 flex flex-col items-center justify-center relative cursor-pointer group rounded-md border-t border-x ${
              activeLayer === "top"
                ? "bg-amber-400/10 border-amber-400/40 text-amber-300 shadow-[0_0_20px_rgba(197,168,128,0.15)]"
                : "bg-[#0b0b0b] border-white/5 text-gray-500 hover:text-white hover:bg-neutral-900/60"
            }`}
            style={{ clipPath: "polygon(50% 0%, 100% 100%, 0% 100%)" }}
            id="pyramid-layer-top"
          >
            <div className="absolute bottom-2 flex flex-col items-center justify-center">
              <Wind className={`w-4 h-4 mb-0.5 transition-transform group-hover:scale-125 ${activeLayer === "top" ? "text-amber-400" : "text-gray-500"}`} />
              <span className="text-[10px] uppercase font-mono tracking-widest">TOP</span>
            </div>
            
            {/* Ambient smoke puffs coming off active top */}
            {activeLayer === "top" && (
              <motion.div
                className="absolute inset-0 z-0 bg-gradient-to-t from-amber-400/20 to-transparent flex justify-center items-center pointer-events-none"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
              >
                <div className="absolute top-1 w-2 h-2 rounded-full bg-amber-400/40 filter blur-sm animate-ping" />
              </motion.div>
            )}
          </button>

          {/* Middle Layer */}
          <button
            onClick={() => {
              setActiveLayer("middle");
              setHoveredIngredient(null);
            }}
            className={`w-[75%] mx-auto h-24 transition-all duration-500 flex flex-col items-center justify-center relative cursor-pointer group rounded-md border-t border-x ${
              activeLayer === "middle"
                ? "bg-rose-500/10 border-rose-500/40 text-rose-300 shadow-[0_0_20px_rgba(244,63,94,0.15)]"
                : "bg-[#0b0b0b] border-white/5 text-gray-500 hover:text-white hover:bg-neutral-900/60"
            }`}
            style={{ clipPath: "polygon(17% 0%, 83% 0%, 100% 100%, 0% 100%)" }}
            id="pyramid-layer-heart"
          >
            <div className="absolute bottom-4 flex flex-col items-center justify-center">
              <Flame className={`w-4 h-4 mb-1 transition-transform group-hover:scale-125 ${activeLayer === "middle" ? "text-rose-400" : "text-gray-500"}`} />
              <span className="text-[10px] uppercase font-mono tracking-widest">HEART</span>
            </div>

            {activeLayer === "middle" && (
              <motion.div
                className="absolute inset-0 z-0 bg-gradient-to-t from-rose-500/20 to-transparent flex justify-center items-center pointer-events-none"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
              >
                <div className="absolute top-2 w-3 h-3 rounded-full bg-rose-500/40 filter blur-sm animate-ping" />
              </motion.div>
            )}
          </button>

          {/* Base Layer */}
          <button
            onClick={() => {
              setActiveLayer("base");
              setHoveredIngredient(null);
            }}
            className={`w-full h-28 transition-all duration-500 flex flex-col items-center justify-center relative cursor-pointer group rounded-md border-t border-x ${
              activeLayer === "base"
                ? "bg-slate-400/10 border-slate-400/35 text-slate-300 shadow-[0_0_20px_rgba(148,163,184,0.15)]"
                : "bg-[#0b0b0b] border-white/5 text-gray-500 hover:text-white hover:bg-neutral-900/60"
            }`}
            style={{ clipPath: "polygon(14% 0%, 86% 0%, 100% 100%, 0% 100%)" }}
            id="pyramid-layer-base"
          >
            <div className="absolute bottom-6 flex flex-col items-center justify-center">
              <Sparkles className={`w-4 h-4 mb-1 transition-transform group-hover:scale-125 ${activeLayer === "base" ? "text-slate-400" : "text-gray-500"}`} />
              <span className="text-[10px] uppercase font-mono tracking-widest">BASE</span>
            </div>

            {activeLayer === "base" && (
              <motion.div
                className="absolute inset-0 z-0 bg-gradient-to-t from-slate-400/20 to-transparent flex justify-center items-center pointer-events-none"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
              >
                <div className="absolute top-2 w-4 h-4 rounded-full bg-slate-400/30 filter blur-sm animate-ping" />
              </motion.div>
            )}
          </button>
        </div>
      </div>

      {/* Description Panel */}
      <div className="w-full md:w-1/2 flex flex-col" id="olfactory-ingredient-details">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeLayer}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.4 }}
            className="flex flex-col h-full justify-between"
          >
            {/* Notes Headers */}
            <div className="mb-6 flex items-start gap-4 h-auto">
              <div className="p-3.5 rounded-xl border border-white/10 bg-neutral-950 flex items-center justify-center">
                <selectedData.icon className="w-6 h-6 text-[#C5A880]" />
              </div>
              <div>
                <h4 className="font-serif text-3xl font-semibold text-white tracking-wide">{selectedData.title}</h4>
                <div className="flex items-center gap-3.5 mt-1">
                  <span className="text-xs font-mono text-[#C5A880] tracking-widest uppercase">{selectedData.subtitle}</span>
                  <span className="w-1.5 h-1.5 rounded-full bg-neutral-800" />
                  <span className="text-xs text-neutral-400">{selectedData.duration}</span>
                </div>
              </div>
            </div>

            <p className="text-neutral-400 text-sm leading-relaxed mb-8 font-light">
              {selectedData.description}
            </p>

            {/* List of Ingredients */}
            <div className="grid grid-cols-1 gap-3.5">
              <h5 className="text-[11px] font-mono tracking-widest text-[#C5A880]/75 uppercase mb-1">SELECTED NOBLE ESSENCES (HOVER FOR SOURCE DETAILS)</h5>
              {selectedData.notes.map((ing) => (
                <div
                  key={ing.name}
                  onMouseEnter={() => setHoveredIngredient(ing)}
                  className={`p-4 rounded-xl border transition-all duration-300 cursor-help flex flex-col justify-between ${
                    hoveredIngredient?.name === ing.name
                      ? "bg-white/5 border-[#C5A880]/40 shadow-[0_4px_20px_rgba(197,168,128,0.06)]"
                      : "bg-[#0b0b0b] border-white/5 hover:border-[#C5A880]/15"
                  }`}
                >
                  <div className="flex justify-between items-center w-full">
                    <div className="flex items-center gap-3">
                      <div className="w-2.5 h-2.5 rounded-full bg-[#C5A880]/80 animate-pulse" />
                      <span className="font-serif text-lg text-white font-medium">{ing.name}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded border border-neutral-800 bg-neutral-900 text-neutral-400">{ing.rarity}</span>
                      <span className="font-mono text-xs text-[#C5A880] w-12 text-right">{ing.intensity}% Int</span>
                    </div>
                  </div>

                  {/* Intensity Bar */}
                  <div className="w-full bg-neutral-950 h-[2px] mt-3 rounded-full overflow-hidden">
                    <motion.div
                      className="bg-gradient-to-r from-amber-600 to-[#C5A880] h-full"
                      initial={{ width: 0 }}
                      animate={{ width: `${ing.intensity}%` }}
                      transition={{ duration: 1, ease: "easeOut" }}
                    />
                  </div>
                </div>
              ))}
            </div>

            {/* Detailed Hover Card Drawer */}
            <div className="min-h-[105px] mt-6 relative">
              <AnimatePresence mode="wait">
                {hoveredIngredient ? (
                  <motion.div
                    key={hoveredIngredient.name}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="p-4 rounded-xl border border-[#C5A880]/20 bg-neutral-950/80 backdrop-blur-md flex items-start gap-3.5"
                  >
                    <div className="p-2 bg-[#C5A880]/5 rounded border border-[#C5A880]/10 flex items-center justify-center shrink-0">
                      <Compass className="w-5 h-5 text-[#C5A880]" />
                    </div>
                    <div>
                      <span className="text-[10px] font-mono text-amber-300 font-bold tracking-wider uppercase flex items-center gap-1.5 mb-0.5">
                        <span className="w-1 h-1 rounded-full bg-green-400 inline-block" /> Sourced from: {hoveredIngredient.source}
                      </span>
                      <p className="text-xs text-neutral-300 leading-relaxed font-light">{hoveredIngredient.desc}</p>
                    </div>
                  </motion.div>
                ) : (
                  <motion.div
                    key="placeholder"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 0.5 }}
                    exit={{ opacity: 0 }}
                    className="p-4 rounded-xl border border-white/5 border-dashed flex items-center justify-center gap-2 text-neutral-500 h-full select-none"
                  >
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span className="text-xs font-mono tracking-wide">Hover over any precious note above to inspect raw harvest stories.</span>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

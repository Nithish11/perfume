import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Star, MessageSquareCode, ArrowLeft, ArrowRight } from "lucide-react";
import { Review } from "../types";

const REVIEWS_DATA: Review[] = [
  {
    id: "1",
    name: "Arthur de Châtillon",
    role: "Senior Fragrance Editor at 'Nez'",
    text: "Auréscent Royal Oud is an unrivaled sensory masterpiece. The traditional smokiness of Cambodia Oud is refined here by Calabria bergamot, bringing an unprecedented modernity. An absolute presence.",
    rating: 5,
    date: "14 May 2026",
    fragrance: "Royal Oud",
  },
  {
    id: "2",
    name: "Elena Rostova",
    role: "Haute Couture Stylist",
    text: "Nuit Blanche is frosted perfection. It behaves like heavy silver satin on the skin—cold yet intoxicating. I wore it for our Summer runway show and received constant inquires. It stays present for days.",
    rating: 5,
    date: "28 April 2026",
    fragrance: "Nuit Blanche",
  },
  {
    id: "3",
    name: "Marcus Vance",
    role: "Aroma Curator, London",
    text: "The sillage of Rouge Solaire is warm gold and dark rose fire. The Damascus rose behaves beautifully with saffron—it creates a majestic crimson-leather trail that is highly addictive.",
    rating: 5,
    date: "09 April 2026",
    fragrance: "Rouge Solaire",
  },
  {
    id: "4",
    name: "Sophia Sterling",
    role: "Scent Connoisseur",
    text: "Obsidian luxury in a bottle. Mystique Musk smells incredibly clean but with a rich, smoky undertone that makes you feel immediately sophisticated. Best unisex daily wear I've ever owned.",
    rating: 5,
    date: "22 May 2026",
    fragrance: "Mystique Musk",
  },
  {
    id: "5",
    name: "Dimitri Moretti",
    role: "Fine Perfume Enthusiast",
    text: "Ordering on WhatsApp was extremely seamless and fast. The premium black packaging is a collector piece. The oil quality is exceptional—highly concentrated and leaves a gorgeous trail.",
    rating: 5,
    date: "18 May 2026",
    fragrance: "Royal Oud",
  },
];

export default function ReviewsCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isAutoScrolling, setIsAutoScrolling] = useState(true);
  const autoScrollTimer = useRef<NodeJS.Timeout | null>(null);

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % REVIEWS_DATA.length);
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + REVIEWS_DATA.length) % REVIEWS_DATA.length);
  };

  useEffect(() => {
    if (isAutoScrolling) {
      autoScrollTimer.current = setInterval(() => {
        handleNext();
      }, 5000);
    }
    return () => {
      if (autoScrollTimer.current) {
        clearInterval(autoScrollTimer.current);
      }
    };
  }, [isAutoScrolling]);

  return (
    <div
      className="w-full flex flex-col items-center"
      id="critics-review-carousel"
      onMouseEnter={() => setIsAutoScrolling(false)}
      onMouseLeave={() => setIsAutoScrolling(true)}
    >
      <div className="relative w-full max-w-4xl h-[330px] md:h-[260px] flex items-center justify-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeIndex}
            initial={{ opacity: 0, scale: 0.95, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -15 }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
            className="absolute inset-0 w-full h-full flex flex-col md:flex-row gap-6 md:gap-8 p-6 md:p-8 rounded-2xl border border-white/5 bg-neutral-950/40 backdrop-blur-md glass-panel relative"
          >
            {/* Quote watermark */}
            <div className="absolute right-6 top-6 text-neutral-900 z-0">
              <MessageSquareCode className="w-24 h-24 stroke-[0.3]" />
            </div>

            {/* Main content */}
            <div className="relative z-10 flex-1 flex flex-col justify-between">
              <div>
                {/* Stars and Fragrance */}
                <div className="flex flex-wrap items-center gap-3 mb-4">
                  <div className="flex gap-1">
                    {[...Array(REVIEWS_DATA[activeIndex].rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-[#C5A880] text-[#C5A880]" />
                    ))}
                  </div>
                  <span className="text-neutral-500 text-xs font-mono">•</span>
                  <span className="text-[10px] font-mono tracking-widest text-[#C5A880] uppercase bg-[#C5A880]/5 px-2.5 py-0.5 rounded border border-[#C5A880]/15">
                     Purchased: {REVIEWS_DATA[activeIndex].fragrance}
                  </span>
                </div>

                {/* Review Text */}
                <p className="text-neutral-300 text-sm md:text-base leading-relaxed font-light italic">
                  "{REVIEWS_DATA[activeIndex].text}"
                </p>
              </div>

              {/* Author Footer */}
              <div className="mt-6 flex justify-between items-end border-t border-white/5 pt-4">
                <div>
                  <h4 className="font-serif text-lg text-white font-medium tracking-wide">
                    {REVIEWS_DATA[activeIndex].name}
                  </h4>
                  <p className="text-xs text-[#C5A880] mt-0.5 font-light">{REVIEWS_DATA[activeIndex].role}</p>
                </div>
                <span className="text-[10px] text-neutral-600 font-mono tracking-widest">
                  {REVIEWS_DATA[activeIndex].date}
                </span>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Control Dots & Arrow Buttons */}
      <div className="flex items-center gap-6 mt-8 z-20">
        <button
          onClick={handlePrev}
          className="p-2 rounded-full border border-white/5 bg-neutral-950/60 text-[#C5A880] hover:text-white hover:bg-neutral-900 hover:border-white/20 transition-all cursor-pointer"
          aria-label="Previous Review"
          id="btn-prev-review"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>

        {/* Carousel indicator dots */}
        <div className="flex gap-2">
          {REVIEWS_DATA.map((rev, index) => (
            <button
              key={rev.id}
              onClick={() => setActiveIndex(index)}
              className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                activeIndex === index ? "w-8 bg-[#C5A880]" : "w-2 bg-neutral-800 hover:bg-neutral-700"
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>

        <button
          onClick={handleNext}
          className="p-2 rounded-full border border-white/5 bg-neutral-950/60 text-[#C5A880] hover:text-white hover:bg-neutral-900 hover:border-white/20 transition-all cursor-pointer"
          aria-label="Next Review"
          id="btn-next-review"
        >
          <ArrowRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}

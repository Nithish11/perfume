export interface OlfactoryNotes {
  top: string[];
  heart: string[];
  base: string[];
}

export interface Product {
  id: string;
  name: string;
  tagline: string;
  price: number;
  size: string; // e.g. "100 ml"
  rating: number;
  image: string;
  category: "Men" | "Women" | "Unisex";
  notes: OlfactoryNotes;
  theme: "gold" | "silver" | "burgundy" | "platinum";
  colors: {
    primary: string; // e.g. "from-[#C5A880]"
    glow: string;    // e.g. "shadow-[0_0_30px_rgba(197,168,128,0.3)]"
    accent: string;  // e.g. "text-amber-400"
    badge: string;   // e.g. "bg-amber-500/10 text-amber-300 border-amber-500/20"
  };
  description: string;
  intensity: number; // 1 to 5
  longevity: string; // e.g. "10-12 Hours"
}

export interface Review {
  id: string;
  name: string;
  role: string;
  text: string;
  rating: number;
  date: string;
  fragrance: string;
}

export interface Feature {
  id: string;
  title: string;
  description: string;
}

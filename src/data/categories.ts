export interface CategoryItem {
  id: string;
  name: string;
  slug: string;
  description: string;
  image: string;
  itemCount: number;
  highlightText: string;
}

export interface CraftStory {
  id: string;
  name: string;
  region: string;
  history: string;
  shortDesc: string;
  image: string;
  garments: string[];
}

export const CATEGORIES: CategoryItem[] = [
  {
    id: "sarees",
    name: "Sarees",
    slug: "sarees",
    description: "Six yards of woven poetry featuring Banarasi, Kanjivaram, Chanderi, and Tussar silks.",
    image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=800&q=80",
    itemCount: 42,
    highlightText: "Handloom Heritage"
  },
  {
    id: "kurtas",
    name: "Kurtas & Kurtis",
    slug: "kurtas",
    description: "Graceful silhouettes adorned with delicate Chikankari, Ajrakh prints, and intricate zari.",
    image: "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=800&q=80",
    itemCount: 38,
    highlightText: "Timeless Comfort"
  },
  {
    id: "lehengas",
    name: "Lehengas",
    slug: "lehengas",
    description: "Opulent royal bridal and festive ensembles detailed with zardozi, gotapatti, and velvet.",
    image: "https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?auto=format&fit=crop&w=800&q=80",
    itemCount: 24,
    highlightText: "Royal Festivities"
  },
  {
    id: "salwar-suits",
    name: "Salwar Suits",
    slug: "salwar-suits",
    description: "Tailored Anarkalis, sharara sets, and straight suits woven from chanderi and silk blends.",
    image: "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&w=800&q=80",
    itemCount: 29,
    highlightText: "Everyday Royalty"
  },
  {
    id: "dupattas",
    name: "Dupattas & Stoles",
    slug: "dupattas",
    description: "Hand-tied Bandhani, Pen Kalamkari, and organza wraps to elevate any ethnic silhouette.",
    image: "https://images.unsplash.com/photo-1609357605129-26f69add5d6e?auto=format&fit=crop&w=800&q=80",
    itemCount: 31,
    highlightText: "Artisanal Drapes"
  },
  {
    id: "mens-ethnic",
    name: "Men's Ethnic Wear",
    slug: "mens-ethnic",
    description: "Regal bandhgalas, raw silk kurta sets, and hand-embroidered Nehru jackets for connoisseurs.",
    image: "https://images.unsplash.com/photo-1622519407650-3df9883f76a5?auto=format&fit=crop&w=800&q=80",
    itemCount: 26,
    highlightText: "Regal Elegance"
  },
  {
    id: "accessories",
    name: "Heritage Accessories",
    slug: "accessories",
    description: "Zardozi batwas, velvet potlis, antique brooch accents, and handcrafted temple stoles.",
    image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=800&q=80",
    itemCount: 19,
    highlightText: "Finishing Accents"
  }
];

export const CRAFT_STORIES: CraftStory[] = [
  {
    id: "banarasi",
    name: "Banarasi",
    region: "Varanasi, Uttar Pradesh",
    history: "Rooted in the ancient ghats of Kashi, Banarasi weaves incorporate fine gold and silver zari threads into opulent pure silk, celebrated across centuries of royalty.",
    shortDesc: "Gilded brocades with Mughal floral jali motifs and kadhwa weave craftsmanship.",
    image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=600&q=80",
    garments: ["Gulab Banarasi Silk Saree", "Banarasi Tanchoi Zari Stole"]
  },
  {
    id: "chikankari",
    name: "Chikankari",
    region: "Lucknow, Uttar Pradesh",
    history: "A 400-year-old Nawabi shadow-embroidery craft perfected by master artisans, rendering subtle floral poetry onto airy mulmul, georgette, and chanderi.",
    shortDesc: "Intricate shadow-work needlecraft featuring delicate bakhiya and phanda stitches.",
    image: "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=600&q=80",
    garments: ["Noor Chikankari Kurta Set", "Sitara Embroidered Sharara"]
  },
  {
    id: "bandhani",
    name: "Bandhani",
    region: "Kutch & Jamnagar, Gujarat",
    history: "The ancient tie-dye art of pulling fine pinches of cloth with fingernails and tying them with thread before dyeing in brilliant organic shades of vermilion and turmeric.",
    shortDesc: "Micro tie-and-dye clusters celebrating festive joy, Gharchola, and Rajasthani heritage.",
    image: "https://images.unsplash.com/photo-1609357605129-26f69add5d6e?auto=format&fit=crop&w=600&q=80",
    garments: ["Sitara Bandhani Dupatta", "Rangrez Bandhani Silk Saree"]
  },
  {
    id: "kalamkari",
    name: "Kalamkari",
    region: "Srikalahasti, Andhra Pradesh",
    history: "Meaning 'pen craftsmanship', Kalamkari involves hand-drawing spiritual and floral narratives using a bamboo kalam and fermented organic mineral dyes.",
    shortDesc: "Hand-painted narratives drawn with natural tamarind-twink pens and botanical pigments.",
    image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=600&q=80",
    garments: ["Kalamkari Pen-painted Tussar Dupatta", "Madhubani Cotton Saree"]
  },
  {
    id: "ajrakh",
    name: "Ajrakh",
    region: "Ajrakhpur, Gujarat",
    history: "A complex 16-stage hand-block printing tradition on cotton and modal using indigo, madder, and natural resist pastes that mirror celestial star geometries.",
    shortDesc: "Geometric block-prints in indigo, deep crimson, and earthy iron tones.",
    image: "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&w=600&q=80",
    garments: ["Neel Ajrakh Cotton Kurta", "Kutch Ajrakh Indigo Stole"]
  },
  {
    id: "kanjivaram",
    name: "Kanjivaram",
    region: "Kanchipuram, Tamil Nadu",
    history: "Woven on three-shuttle looms with mulberry silk and dipped in pure silver zari, Kanjivaram sarees represent the immortal architectural motifs of temple pillars.",
    shortDesc: "Heavier silk weaves with contrasting temple border designs and korvai interlocking.",
    image: "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=600&q=80",
    garments: ["Kanjivaram Temple Border Silk Saree"]
  },
  {
    id: "pochampally",
    name: "Pochampally Ikat",
    region: "Bhoodan Pochampally, Telangana",
    history: "Famous for 'tie and dye' geometric clarity on warp and weft before weaving, creating hypnotic diamond and wave patterns revered worldwide.",
    shortDesc: "Double Ikat resist-dyed geometric patterns woven on heirloom pit looms.",
    image: "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&w=600&q=80",
    garments: ["Padma Pochampally Ikat Saree"]
  },
  {
    id: "kantha",
    name: "Kantha",
    region: "Bolpur, West Bengal",
    history: "An expressive rural embroidery tradition where running stitches craft undulating textures, folk flora, and sacred peacocks across layers of pure tussar.",
    shortDesc: "Artisanal running-stitch needlework with organic folk storytelling motifs.",
    image: "https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?auto=format&fit=crop&w=600&q=80",
    garments: ["Bengal Kantha Tussar Silk Dupatta"]
  }
];

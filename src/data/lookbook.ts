export interface LookbookStory {
  id: string;
  title: string;
  subtitle: string;
  season: string;
  description: string;
  coverImage: string;
  palette: string[];
  featuredGarments: string[];
  gallery: string[];
}

export const LOOKBOOK_STORIES: LookbookStory[] = [
  {
    id: "royal-wedding-edit",
    title: "The Royal Wedding Edit",
    subtitle: "A Celebration of Sacred Vows & Imperial Grandeur",
    season: "Winter Festive",
    description: "Capturing the magnificent courtyards of Rajasthan, this collection pairs hand-embroidered raw silk lehengas, heavy Banarasi kadhwa brocades, and structured Jodhpur bandhgalas.",
    coverImage: "https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?auto=format&fit=crop&w=1200&q=85",
    palette: ["#702B35", "#B08A52", "#B64A32", "#30483A"],
    featuredGarments: ["Mehr Zari Embroidered Lehenga", "Roohi Raw Silk Bridal Lehenga", "Gulab Banarasi Silk Saree", "Jodhpur Silk Bandhgala Jacket"],
    gallery: [
      "https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?auto=format&fit=crop&w=1000&q=85",
      "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=1000&q=85",
      "https://images.unsplash.com/photo-1622519407650-3df9883f76a5?auto=format&fit=crop&w=1000&q=85"
    ]
  },
  {
    id: "everyday-heritage",
    title: "Everyday Ethnic Elegance",
    subtitle: "Breathable Poetics in Handloom Cotton & Chanderi",
    season: "Spring / Summer",
    description: "Unstructured luxury for everyday living. Airy Chikankari needlework, breathable Ajrakh natural resist-dyed cottons, and feather-light Pochampally double ikats.",
    coverImage: "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=1200&q=85",
    palette: ["#F6F0E6", "#2D3A56", "#C86446", "#EDE1CF"],
    featuredGarments: ["Noor Chikankari Kurta Set", "Neel Ajrakh Cotton Kurta", "Madhubani Printed Cotton Saree", "Gulmohar Kali Kurti"],
    gallery: [
      "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=1000&q=85",
      "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=1000&q=85",
      "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&w=1000&q=85"
    ]
  },
  {
    id: "colours-of-rajasthan",
    title: "Colours of Rajasthan",
    subtitle: "Sun-Drenched Hues of Desert Joy & Tie-Dye Fervour",
    season: "Festive Monsoon",
    description: "An explosion of vermilion, saffron, and lapis lazuli in traditional Bandhani tie-dye and bagru block prints under the warm desert sunlight.",
    coverImage: "https://images.unsplash.com/photo-1609357605129-26f69add5d6e?auto=format&fit=crop&w=1200&q=85",
    palette: ["#B64A32", "#D4AF37", "#30483A", "#76543D"],
    featuredGarments: ["Sitara Bandhani Silk Dupatta", "Kesar Hand-block Anarkali Suit", "Shahi Tussar Angrakha Kurta"],
    gallery: [
      "https://images.unsplash.com/photo-1609357605129-26f69add5d6e?auto=format&fit=crop&w=1000&q=85",
      "https://images.unsplash.com/photo-1622519407650-3df9883f76a5?auto=format&fit=crop&w=1000&q=85",
      "https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?auto=format&fit=crop&w=1000&q=85"
    ]
  },
  {
    id: "the-silk-stories",
    title: "The Silk Stories",
    subtitle: "Heirloom Silks of Varanasi, Kanchipuram & Chanderi",
    season: "All Season Heirlooms",
    description: "An archival tribute to India's sacred weaving sanctuaries. Mulberry threads interlocked with tested gold and silver zari for timeless milestones.",
    coverImage: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=1200&q=85",
    palette: ["#B08A52", "#702B35", "#EDE1CF", "#211B18"],
    featuredGarments: ["Kanjivaram Temple Border Silk Saree", "Chanderi Tissue Zari Saree", "Banarasi Tanchoi Zari Stole"],
    gallery: [
      "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=1000&q=85",
      "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&w=1000&q=85"
    ]
  }
];

export interface DemoTestimonial {
  id: string;
  name: string;
  location: string;
  productName: string;
  rating: number;
  review: string;
  date: string;
}

export const DEMO_TESTIMONIALS: DemoTestimonial[] = [
  {
    id: "t1",
    name: "Dr. Ananya Sen",
    location: "Kolkata, West Bengal",
    productName: "Gulab Banarasi Silk Saree",
    rating: 5,
    review: "The drape and weight of the Banarasi silk took my breath away. You can feel the generations of craftsmanship in the soft kadhwa zari weave. It felt like wearing an heirloom piece handed down with immense pride.",
    date: "Demonstration Review • Verified Festive Buyer"
  },
  {
    id: "t2",
    name: "Vikramaditya Rathore",
    location: "Jaipur, Rajasthan",
    productName: "Jodhpur Silk Bandhgala Jacket",
    rating: 5,
    review: "The silhouette of the bandhgala is aristocratic yet remarkably comfortable throughout an entire evening reception. The antique metal buttons and matka silk texture were admired by all our guests.",
    date: "Demonstration Review • Verified Occasion Buyer"
  },
  {
    id: "t3",
    name: "Meera Krishnan",
    location: "Chennai, Tamil Nadu",
    productName: "Noor Chikankari Kurta Set",
    rating: 5,
    review: "The shadow needlework on the mulmul fabric is genuinely exquisite. Soft as a whisper against the skin, and the delicate floral jali stitches show meticulous devotion to Lucknowi heritage.",
    date: "Demonstration Review • Verified Everyday Buyer"
  }
];

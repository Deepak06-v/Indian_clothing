export interface Product {
  id: string;
  name: string;
  slug: string;
  category: "sarees" | "kurtas" | "lehengas" | "salwar-suits" | "dupattas" | "mens-ethnic" | "accessories";
  categoryLabel: string;
  price: number;
  originalPrice?: number;
  inStock: boolean;
  featured: boolean;
  newArrival: boolean;
  rating: number;
  reviewCount: number;
  primaryImage: string;
  gallery: string[];
  sizes: string[];
  colors: { name: string; hex: string }[];
  fabric: string;
  craft: string;
  craftRegion: string;
  occasion: string;
  shortDescription: string;
  longDescription: string;
  details: string[];
  careInstructions: string[];
}

export const PRODUCTS: Product[] = [
  {
    id: "p1",
    name: "Gulab Banarasi Silk Saree",
    slug: "gulab-banarasi-silk-saree",
    category: "sarees",
    categoryLabel: "Sarees",
    price: 8499,
    originalPrice: 11999,
    inStock: true,
    featured: true,
    newArrival: false,
    rating: 4.9,
    reviewCount: 38,
    primaryImage: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=1000&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=1000&q=85",
      "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=1000&q=85",
      "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&w=1000&q=85"
    ],
    sizes: ["Free Size (6.3m with blouse)"],
    colors: [
      { name: "Deep Gulabi Pink", hex: "#9E3D52" },
      { name: "Royal Maroon", hex: "#702B35" },
      { name: "Emerald Kashi", hex: "#30483A" }
    ],
    fabric: "Pure Katan Silk Blend with Tested Zari",
    craft: "Banarasi Kadhwa Weave",
    craftRegion: "Varanasi, Uttar Pradesh",
    occasion: "Festive / Wedding",
    shortDescription: "An elegant expression of traditional Banarasi weaving, featuring intricate floral jaal motifs dipped in antique gold zari and a graceful festive drape.",
    longDescription: "Woven by generational artisans along the spiritual banks of Varanasi, the Gulab Banarasi Saree is celebrated for its intricate kadhwa bootas and shimmering pallu. The fine silk blend retains the historic body and drape of heirloom drapes while ensuring comfortable wear through lengthy celebratory evenings.",
    details: [
      "Authentic Banarasi kadhwa floral motifs across the body",
      "Richly embellished zari pallu with traditional paisley kalga borders",
      "Includes 80cm unstitched matching blouse piece with sleeve border",
      "Fall & pico finish pre-completed with hand-tied tassels"
    ],
    careInstructions: [
      "Dry clean only by heritage garment specialists",
      "Store wrapped in pure muslin or cotton cloth",
      "Avoid direct spraying of perfumes or harsh liquids onto zari borders",
      "Iron on low heat setting under protective cotton cloth"
    ]
  },
  {
    id: "p2",
    name: "Noor Chikankari Kurta Set",
    slug: "noor-chikankari-kurta-set",
    category: "kurtas",
    categoryLabel: "Kurtas & Kurtis",
    price: 3299,
    originalPrice: 4499,
    inStock: true,
    featured: true,
    newArrival: false,
    rating: 4.8,
    reviewCount: 42,
    primaryImage: "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=1000&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=1000&q=85",
      "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=1000&q=85",
      "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&w=1000&q=85"
    ],
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    colors: [
      { name: "Ivory Pearl", hex: "#F6F0E6" },
      { name: "Powder Blue", hex: "#B8C9D9" },
      { name: "Dusty Rose", hex: "#C7939A" }
    ],
    fabric: "Mulmul Cotton with Cotton Silk Inner Slip",
    craft: "Lucknowi Chikankari",
    craftRegion: "Lucknow, Uttar Pradesh",
    occasion: "Everyday Elegance / Festive Day",
    shortDescription: "Hand-embroidered Lucknowi Chikankari kurta set adorned with delicate Bakhiya and Phanda needlecraft stitches on feather-light mulmul.",
    longDescription: "Brought to life by the master craftswomen of Awadh, this ensemble harmonizes timeless elegance and breathable ease. The kurta is complemented by tailored cigarette pants with matching floral lace hem and a diaphanous organza dupatta with scalloped edges.",
    details: [
      "Features 32 unique artisanal needle stitches including Murri and Jaali",
      "Calf-length straight cut silhouette with round notched keyhole neckline",
      "Includes separate pure cotton inner slip for complete opacity",
      "Paired with elasticated ankle-grazing trousers and scalloped dupatta"
    ],
    careInstructions: [
      "Hand wash gently in cold water with mild detergent",
      "Do not wring or soak for extended periods",
      "Dry in shade to preserve pure natural cotton sheen",
      "Steam iron or warm reverse iron"
    ]
  },
  {
    id: "p3",
    name: "Mehr Zari Embroidered Lehenga",
    slug: "mehr-zari-embroidered-lehenga",
    category: "lehengas",
    categoryLabel: "Lehengas",
    price: 12999,
    originalPrice: 17999,
    inStock: true,
    featured: true,
    newArrival: false,
    rating: 5.0,
    reviewCount: 29,
    primaryImage: "https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?auto=format&fit=crop&w=1000&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?auto=format&fit=crop&w=1000&q=85",
      "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=1000&q=85",
      "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&w=1000&q=85"
    ],
    sizes: ["S", "M", "L", "XL", "Semi-Stitched"],
    colors: [
      { name: "Deep Vermilion", hex: "#B64A32" },
      { name: "Royal Maroon", hex: "#702B35" },
      { name: "Antique Gold", hex: "#B08A52" }
    ],
    fabric: "Raw Silk with Micro-CanCan Lining",
    craft: "Zardozi & Gota Patti",
    craftRegion: "Jaipur, Rajasthan",
    occasion: "Royal Wedding / Sangeet",
    shortDescription: "A regal raw silk lehenga set intricately hand-embroidered with antique copper-gold zardozi, badla wirework, and glistening gota borders.",
    longDescription: "Inspired by the royal courts of Rajputana, the Mehr Lehenga features 16 flared kalis embroidered with peacock and blooming lotus crests. Accompanied by a sweetheart neckline blouse and two dupattas: a dense velvet shoulder drape and a lightweight tissue head veil.",
    details: [
      "Full 6-meter flared skirt with dual-layer structured cancan underskirt",
      "Padded blouse with tie-back dori and handcrafted potli latkans",
      "Dual dupatta ensemble: Tissue veil with Kiran trim + silk drape",
      "Custom drawstring waist with adjustable jeweled tassels"
    ],
    careInstructions: [
      "Strictly dry clean only by luxury bridal textile dry cleaners",
      "Hang on padded satin hanger inside garment bag",
      "Avoid perfume contact directly on hand-knotted zardozi wire",
      "Re-fold periodically to prevent creases along metallic embroidery"
    ]
  },
  {
    id: "p4",
    name: "Neel Ajrakh Cotton Kurta",
    slug: "neel-ajrakh-cotton-kurta",
    category: "kurtas",
    categoryLabel: "Kurtas & Kurtis",
    price: 2199,
    originalPrice: 2899,
    inStock: true,
    featured: true,
    newArrival: false,
    rating: 4.7,
    reviewCount: 31,
    primaryImage: "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&w=1000&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&w=1000&q=85",
      "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=1000&q=85"
    ],
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: [
      { name: "Indigo Blue", hex: "#2D3A56" },
      { name: "Madder Red", hex: "#8A3324" }
    ],
    fabric: "100% Hand-spun Organic Slub Cotton",
    craft: "Ajrakh Hand-block Print",
    craftRegion: "Kutch, Gujarat",
    occasion: "Everyday Elegance / Casual Ethnic",
    shortDescription: "Crafted through 16 stages of artisanal block-printing with natural indigo, madder root, and iron resist dyes in classic celestial geometries.",
    longDescription: "Ajrakh, meaning 'today' in Arabic or 'keep it for the day', is an ode to patience and harmony with the desert elements. The breathable slub cotton ensures day-long ease while the authentic geometric symmetry communicates thousands of years of Indus Valley printing tradition.",
    details: [
      "Double-sided hand-block printed using wooden teakwood blocks",
      "Mandarin collar with coconut-shell buttoned front placket",
      "Deep dual side pockets for contemporary functionality",
      "Straight fit with breathable side slits"
    ],
    careInstructions: [
      "Hand wash separately in cold water using rock salt during initial wash",
      "Plant dyes may bleed naturally in initial cycles, adding to character",
      "Dry in partial shade; do not dry under harsh direct sunlight",
      "Warm iron on reverse side"
    ]
  },
  {
    id: "p5",
    name: "Sitara Bandhani Silk Dupatta",
    slug: "sitara-bandhani-silk-dupatta",
    category: "dupattas",
    categoryLabel: "Dupattas & Stoles",
    price: 1499,
    originalPrice: 1999,
    inStock: true,
    featured: true,
    newArrival: false,
    rating: 4.8,
    reviewCount: 54,
    primaryImage: "https://images.unsplash.com/photo-1609357605129-26f69add5d6e?auto=format&fit=crop&w=1000&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1609357605129-26f69add5d6e?auto=format&fit=crop&w=1000&q=85",
      "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=1000&q=85"
    ],
    sizes: ["Length: 2.5m x Width: 1m"],
    colors: [
      { name: "Vermilion Red", hex: "#B64A32" },
      { name: "Mustard Gold", hex: "#D4AF37" },
      { name: "Emerald Green", hex: "#30483A" }
    ],
    fabric: "Gaji Silk with Fine Gota Patti Borders",
    craft: "Kutch Bandhani Tie-Dye",
    craftRegion: "Jamnagar, Gujarat",
    occasion: "Festive / Celebration",
    shortDescription: "Hand-pinched fine bandhani dots across lustrous gaji silk, edged with golden gota lace and delicate mirrorwork tassels.",
    longDescription: "Each dot is meticulously tied by hand with cotton thread before immersing in vibrant organic dyes. The crinkled texture reveals thousands of white and yellow star-like specks on rich crimson, transforming even the simplest kurta into a festive showstopper.",
    details: [
      "Authentic micro-knotted bandhej texture (preserved unironed)",
      "Adorned with handmade gotta lace and dangling cowrie shells",
      "Substantial 2.5 meter drape length with lustrous silk sheen",
      "Versatile drape compatible with lehengas, kurtas, and dresses"
    ],
    careInstructions: [
      "Dry clean only to preserve natural bandhej crinkles",
      "Do not steam press directly; light roller iron if flatter drape preferred",
      "Store twisted in a muslin pouch"
    ]
  },
  {
    id: "p6",
    name: "Rajwada Men's Kurta Set",
    slug: "rajwada-mens-kurta-set",
    category: "mens-ethnic",
    categoryLabel: "Men's Ethnic Wear",
    price: 3799,
    originalPrice: 4999,
    inStock: true,
    featured: true,
    newArrival: false,
    rating: 4.9,
    reviewCount: 22,
    primaryImage: "https://images.unsplash.com/photo-1622519407650-3df9883f76a5?auto=format&fit=crop&w=1000&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1622519407650-3df9883f76a5?auto=format&fit=crop&w=1000&q=85",
      "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&w=1000&q=85"
    ],
    sizes: ["38 (S)", "40 (M)", "42 (L)", "44 (XL)", "46 (XXL)"],
    colors: [
      { name: "Antique Cream", hex: "#EDE1CF" },
      { name: "Forest Green", hex: "#30483A" },
      { name: "Midnight Navy", hex: "#1D2A44" }
    ],
    fabric: "Raw Silk Blend with Fine Tussar Weave",
    craft: "Resham Embroidery & Threadwork",
    craftRegion: "Varanasi, Uttar Pradesh",
    occasion: "Royal Wedding / Festive Evening",
    shortDescription: "A regal men's occasion-wear ensemble comprising a structured raw silk kurta with resham mandarin collar and tailored churidar pants.",
    longDescription: "Reflecting the aristocratic panache of royal Indian durbars, this set features fine threadwork along the collar, concealed placket, and cuffs. The rich textured weave pairs royal heritage with comfortable contemporary tailoring.",
    details: [
      "Classic mandarin high collar with delicate zari and resham motifs",
      "Concealed button placket with ornamental top metal button",
      "Includes tailored cotton-silk churidar with drawstrings",
      "Deep bilateral utility pockets"
    ],
    careInstructions: [
      "Dry clean recommended for initial cleaning",
      "Mild hand wash in lukewarm water thereafter",
      "Medium heat steam iron with pressing cloth"
    ]
  },
  {
    id: "p7",
    name: "Padma Pochampally Ikat Saree",
    slug: "padma-pochampally-ikat-saree",
    category: "sarees",
    categoryLabel: "Sarees",
    price: 6499,
    originalPrice: 8200,
    inStock: true,
    featured: false,
    newArrival: true,
    rating: 4.9,
    reviewCount: 19,
    primaryImage: "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&w=1000&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&w=1000&q=85",
      "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=1000&q=85"
    ],
    sizes: ["Free Size (6.2m with blouse)"],
    colors: [
      { name: "Sunset Ochre & Maroon", hex: "#B64A32" },
      { name: "Teal Green", hex: "#30483A" }
    ],
    fabric: "Pure Mercerized Handloom Cotton Silk",
    craft: "Pochampally Double Ikat",
    craftRegion: "Bhoodan Pochampally, Telangana",
    occasion: "Cultural Ceremonies / Office Connoisseur",
    shortDescription: "Geometric double ikat diamond motifs woven with surgical precision on traditional pit looms in heritage Pochampally clusters.",
    longDescription: "Recognized as a UNESCO World Heritage craft cluster, Pochampally double ikat aligns warp and weft dyed yarns before weaving to produce distinct blurred geometric diamond and chevron silhouettes. Breathable, crisp, and timeless.",
    details: [
      "Handloom Mark certified genuine Pochampally weave",
      "Contrasting maroon temple zari border and pallu",
      "Includes running blouse fabric with ikat sleeve accents",
      "Featherweight breathable drape ideal for all seasons"
    ],
    careInstructions: [
      "Hand wash in cold water using gentle shampoo or dry clean",
      "Do not wring or spin; flat dry in shaded breeze",
      "Warm iron"
    ]
  },
  {
    id: "p8",
    name: "Kesar Hand-block Anarkali Suit",
    slug: "kesar-hand-block-anarkali-suit",
    category: "salwar-suits",
    categoryLabel: "Salwar Suits",
    price: 4599,
    originalPrice: 5999,
    inStock: true,
    featured: false,
    newArrival: true,
    rating: 4.8,
    reviewCount: 27,
    primaryImage: "https://images.unsplash.com/photo-1609357605129-26f69add5d6e?auto=format&fit=crop&w=1000&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1609357605129-26f69add5d6e?auto=format&fit=crop&w=1000&q=85",
      "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=1000&q=85"
    ],
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: [
      { name: "Kesar Mustard", hex: "#C5A059" },
      { name: "Gulabi Terracotta", hex: "#C86446" }
    ],
    fabric: "Chanderi Silk with Mulmul Cotton Lining",
    craft: "Bagru Hand-block Printing & Gota Work",
    craftRegion: "Bagru, Rajasthan",
    occasion: "Festive Day / Haldi & Mehendi",
    shortDescription: "A voluminous 24-kali flared Anarkali kurta accented with heritage Bagru botanical block-prints, gota borders, and matching churidar.",
    longDescription: "Dipped in warm saffron and earth pigments, this 3-piece Anarkali silhouette spins with royal grace. The bodice is enriched with metallic gota patti lace, while the sheer Kota Doria dupatta features hand-tasseled edges.",
    details: [
      "24-kali flared silhouette with dramatic circular fall",
      "Lined with soft mulmul for supreme day-long comfort",
      "Includes semi-elasticated churidar trousers",
      "Includes hand-block printed Kota Doria dupatta with gota accents"
    ],
    careInstructions: [
      "Gentle cold hand wash or dry clean",
      "Do not scrub printed surfaces",
      "Iron on reverse with low steam"
    ]
  },
  {
    id: "p9",
    name: "Kanjivaram Temple Border Silk Saree",
    slug: "kanjivaram-temple-border-silk-saree",
    category: "sarees",
    categoryLabel: "Sarees",
    price: 14499,
    originalPrice: 18999,
    inStock: true,
    featured: true,
    newArrival: true,
    rating: 5.0,
    reviewCount: 36,
    primaryImage: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=1000&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=1000&q=85",
      "https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?auto=format&fit=crop&w=1000&q=85"
    ],
    sizes: ["Free Size (6.3m with blouse)"],
    colors: [
      { name: "Temple Vermilion & Antique Gold", hex: "#702B35" },
      { name: "Peacock Blue", hex: "#2D3A56" }
    ],
    fabric: "Pure Mulberry Silk with Tested Zari",
    craft: "Kanchipuram Korvai Weave",
    craftRegion: "Kanchipuram, Tamil Nadu",
    occasion: "Weddings / Grand Celebrations",
    shortDescription: "Heavy three-ply mulberry silk woven with pure silver-dipped zari, showcasing architectural temple gopuram motifs along interlocking borders.",
    longDescription: "The korvai technique requires two weavers at adjacent sides of the pit loom to interlock the contrasting body and border with razor-sharp temple spires. A statement bridal heirloom destined to be handed down through generations.",
    details: [
      "Authentic Korvai interlocking temple spires along borders",
      "Dense zari pallu depicting mythical yali and hamsa motifs",
      "Silk Mark certified pure mulberry silk warp and weft",
      "Includes 85cm contrasting grand blouse piece"
    ],
    careInstructions: [
      "Dry clean exclusively by experienced silk dry-cleaners",
      "Fold with muslin cloth layers between folds to avoid friction",
      "Aerate twice yearly in gentle shade"
    ]
  },
  {
    id: "p10",
    name: "Sitara Embroidered Sharara Set",
    slug: "sitara-embroidered-sharara-set",
    category: "salwar-suits",
    categoryLabel: "Salwar Suits",
    price: 5299,
    originalPrice: 6999,
    inStock: true,
    featured: false,
    newArrival: true,
    rating: 4.8,
    reviewCount: 23,
    primaryImage: "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=1000&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=1000&q=85",
      "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&w=1000&q=85"
    ],
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: [
      { name: "Champagne Ivory", hex: "#EDE1CF" },
      { name: "Dusty Plum", hex: "#5C2C3E" }
    ],
    fabric: "Viscose Georgette with Shantoon Lining",
    craft: "Mukaish & Resham Threadwork",
    craftRegion: "Lucknow, Uttar Pradesh",
    occasion: "Festive Evening / Sangeet",
    shortDescription: "A flared tiered sharara ensemble illuminated with hand-hammered mukaish metallic dots and tonal resham florals.",
    longDescription: "Featuring a mid-thigh peplum tunic and a generous tiered sharara that flows like liquid silk as you move. The ensemble is topped with a featherlight organza dupatta adorned with hand-stitched badla fringes.",
    details: [
      "Peplum tunic with sweetheart neck and scallop hem",
      "Triple-tiered voluminous sharara with elastic waistband",
      "Encrusted with genuine hand-hammered mukaish metal dots",
      "Organza dupatta with micro-pearl borders"
    ],
    careInstructions: [
      "Dry clean only",
      "Do not iron directly over mukaish metallic specks",
      "Store hanging inside a protective fabric bag"
    ]
  },
  {
    id: "p11",
    name: "Kalamkari Pen-painted Tussar Dupatta",
    slug: "kalamkari-pen-painted-tussar-dupatta",
    category: "dupattas",
    categoryLabel: "Dupattas & Stoles",
    price: 2499,
    originalPrice: 3200,
    inStock: true,
    featured: false,
    newArrival: false,
    rating: 4.9,
    reviewCount: 18,
    primaryImage: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=1000&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=1000&q=85"
    ],
    sizes: ["Length: 2.5m x Width: 0.9m"],
    colors: [
      { name: "Earthy Terracotta & Indigo", hex: "#C86446" },
      { name: "Antique Ecru", hex: "#EDE1CF" }
    ],
    fabric: "Raw Tussar Ghicha Silk",
    craft: "Srikalahasti Freehand Kalamkari",
    craftRegion: "Srikalahasti, Andhra Pradesh",
    occasion: "Artisanal Soirees / Cultural Events",
    shortDescription: "Hand-drawn botanical vignettes and tree-of-life motifs painted using natural tamarind bamboo pens and organic plant dyes.",
    longDescription: "True Sri Kalahasti Kalamkari is an unhurried sacred art form where every outline is hand-drawn without stencils. The textured raw tussar base adds rich textural dimension that complements single-tone silk and linen ensembles effortlessly.",
    details: [
      "Authentic hand-painted freehand art — no screen or machine prints",
      "100% natural vegetable dyes derived from madder, indigo, and myrobalan",
      "Hand-knotted raw silk fringes along both ends",
      "One-of-a-kind collector piece"
    ],
    careInstructions: [
      "Dry clean recommended to preserve organic vegetable dyes",
      "Keep away from direct acidic substances",
      "Store folded in porous cotton wrapping"
    ]
  },
  {
    id: "p12",
    name: "Jodhpur Silk Bandhgala Jacket",
    slug: "jodhpur-silk-bandhgala-jacket",
    category: "mens-ethnic",
    categoryLabel: "Men's Ethnic Wear",
    price: 6999,
    originalPrice: 8999,
    inStock: true,
    featured: true,
    newArrival: false,
    rating: 4.9,
    reviewCount: 15,
    primaryImage: "https://images.unsplash.com/photo-1622519407650-3df9883f76a5?auto=format&fit=crop&w=1000&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1622519407650-3df9883f76a5?auto=format&fit=crop&w=1000&q=85"
    ],
    sizes: ["38", "40", "42", "44", "46"],
    colors: [
      { name: "Imperial Deep Forest", hex: "#30483A" },
      { name: "Royal Maroon", hex: "#702B35" },
      { name: "Raw Tussar Gold", hex: "#B08A52" }
    ],
    fabric: "Matka Silk with Bemberg Satin Lining",
    craft: "Hand-tailored Rajputana Jodhpur Cut",
    craftRegion: "Jodhpur, Rajasthan",
    occasion: "Wedding Reception / Formal Durbar",
    shortDescription: "An impeccably structured bandhgala tailored in rich Matka silk, accented with antique brass filigree buttons and welt pockets.",
    longDescription: "The quintessence of aristocratic Indian menswear. Engineered with precise shoulder padding, a structured mandarin collar, and bespoke handcrafted metal buttons that honour Jodhpur's royal tailoring heritage.",
    details: [
      "Tailored internal canvas construction for durable sharp silhouette",
      "Set of 7 antique metal crested buttons with matching cuff buttons",
      "Includes chest pocket suitable for pocket square and dual flap pockets",
      "Double back vents for dignified posture and seating ease"
    ],
    careInstructions: [
      "Strictly dry clean only by luxury suit specialist",
      "Store on contoured wooden suit hanger with garment dust cover"
    ]
  },
  {
    id: "p13",
    name: "Rani Royal Potli with Zardozi Work",
    slug: "rani-royal-potli-with-zardozi-work",
    category: "accessories",
    categoryLabel: "Heritage Accessories",
    price: 1899,
    originalPrice: 2499,
    inStock: true,
    featured: false,
    newArrival: true,
    rating: 4.9,
    reviewCount: 33,
    primaryImage: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=1000&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=1000&q=85"
    ],
    sizes: ["One Size (Height: 22cm, Diameter: 16cm)"],
    colors: [
      { name: "Deep Maroon Velvet", hex: "#702B35" },
      { name: "Antique Gold", hex: "#B08A52" },
      { name: "Forest Green", hex: "#30483A" }
    ],
    fabric: "Pure Micro-velvet with Brocade Inner",
    craft: "Zardozi & Dabka Needlework",
    craftRegion: "Bareilly, Uttar Pradesh",
    occasion: "Weddings / Festive Celebrations",
    shortDescription: "A luxurious velvet drawstring batwa potli hand-embroidered with floral dabka coils, pearls, and heavy gold braided handles.",
    longDescription: "Designed to hold your modern smartphone and essentials while maintaining historic royal grace. Featuring hand-turned beaded tassels and an ornate braided metallic dori handle.",
    details: [
      "Hand-stitched dabka metallic wirework with micro seed pearls",
      "Braided metallic wristlet handle and braided drawstring cinch",
      "Roomy interior lined in matching golden jacquard silk",
      "Holds large mobile phones, lipstick, and festive essentials easily"
    ],
    careInstructions: [
      "Spot clean with dry cotton cloth only",
      "Store filled with butter paper to retain rounded batwa shape"
    ]
  },
  {
    id: "p14",
    name: "Chanderi Tissue Zari Saree",
    slug: "chanderi-tissue-zari-saree",
    category: "sarees",
    categoryLabel: "Sarees",
    price: 7999,
    originalPrice: 9999,
    inStock: true,
    featured: true,
    newArrival: false,
    rating: 4.9,
    reviewCount: 26,
    primaryImage: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=1000&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=1000&q=85"
    ],
    sizes: ["Free Size (6.3m with blouse)"],
    colors: [
      { name: "Molten Gold Tissue", hex: "#B08A52" },
      { name: "Rose Gold Blush", hex: "#C7939A" }
    ],
    fabric: "Chanderi Silk Tissue with Real Zari Interweave",
    craft: "Chanderi Handloom Weaving",
    craftRegion: "Chanderi, Madhya Pradesh",
    occasion: "Festive Evening / Cocktails",
    shortDescription: "A luminous molten-gold tissue saree handwoven in historic Chanderi, capturing subtle amber light with ethereal weightlessness.",
    longDescription: "The legendary Chanderi tissue weaves pure silk warp with fine metallic weft to create a fluid, shimmering gold halo. Accented with subtle meenakari motifs across the border.",
    details: [
      "Ultra-fine gossamer texture with rich metallic luminescence",
      "Handloom certified from Madhya Pradesh craft clusters",
      "Includes self-embellished matching tissue blouse piece",
      "Lightweight and breathable despite dense metallic shine"
    ],
    careInstructions: [
      "Dry clean only",
      "Store wrapped in breathable cotton cloth",
      "Do not fold along same crease lines continuously"
    ]
  },
  {
    id: "p15",
    name: "Neelkanth Linen Bundi & Kurta",
    slug: "neelkanth-linen-bundi-kurta",
    category: "mens-ethnic",
    categoryLabel: "Men's Ethnic Wear",
    price: 4999,
    originalPrice: 6499,
    inStock: true,
    featured: false,
    newArrival: true,
    rating: 4.8,
    reviewCount: 17,
    primaryImage: "https://images.unsplash.com/photo-1622519407650-3df9883f76a5?auto=format&fit=crop&w=1000&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1622519407650-3df9883f76a5?auto=format&fit=crop&w=1000&q=85"
    ],
    sizes: ["38 (S)", "40 (M)", "42 (L)", "44 (XL)"],
    colors: [
      { name: "Indigo Blue & Cream", hex: "#2D3A56" },
      { name: "Sandstone Earth", hex: "#E2D7C5" }
    ],
    fabric: "100% Pure Organic European Linen & Slub Cotton",
    craft: "Kantha Stitched Nehru Waistcoat",
    craftRegion: "Bolpur, West Bengal",
    occasion: "Daytime Weddings / Sangeet Brunches",
    shortDescription: "A sophisticated 3-piece linen bundi waistcoat featuring artisanal kantha running stitches paired with crisp ivory kurta and churidar.",
    longDescription: "Designed for discerning gentlemen who value breathable fabrics and artisanal nuances. The linen bundi jacket provides structured posture while keeping you effortlessly cool during daytime festivities.",
    details: [
      "Hand-quilted kantha running needlework on pure linen waistcoat",
      "Includes crisp pure cotton full-sleeve long kurta",
      "Includes matching ivory drawstring cotton churidar",
      "Natural horn button closures"
    ],
    careInstructions: [
      "Gentle dry clean or cold gentle machine wash for kurta",
      "Dry clean recommended for the kantha bundi jacket"
    ]
  },
  {
    id: "p16",
    name: "Roohi Raw Silk Bridal Lehenga",
    slug: "roohi-raw-silk-bridal-lehenga",
    category: "lehengas",
    categoryLabel: "Lehengas",
    price: 18999,
    originalPrice: 24999,
    inStock: true,
    featured: true,
    newArrival: true,
    rating: 5.0,
    reviewCount: 41,
    primaryImage: "https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?auto=format&fit=crop&w=1000&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?auto=format&fit=crop&w=1000&q=85",
      "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=1000&q=85"
    ],
    sizes: ["Custom Stitched", "S", "M", "L", "XL"],
    colors: [
      { name: "Kashmiri Crimson", hex: "#702B35" },
      { name: "Gulab Rose", hex: "#9E3D52" }
    ],
    fabric: "Pure Katan Raw Silk with Silk Tissue Dupatta",
    craft: "Heritage Zardozi & Marodi Needlework",
    craftRegion: "Delhi & Jaipur",
    occasion: "Grand Bridal / Pheras",
    shortDescription: "A timeless bridal masterpiece featuring 24 kalis encrusted with antique dabka, marodi embroidery, pearls, and royal architectural arches.",
    longDescription: "Representing over 320 artisan hours of meticulous hand-embroidery, the Roohi bridal lehenga commands reverence. Comes with dual dupattas: a grand raw silk shoulder drape and a delicate sheer net veil with scalloped matha patti borders.",
    details: [
      "Over 300 hours of hand-embroidery by master zardozi craftsmen",
      "Includes heavily embroidered bridal blouse with back tie latkans",
      "Double dupatta set with matha patti scallop border",
      "Complimentary matching zardozi bridal potli pouch included"
    ],
    careInstructions: [
      "Strictly dry clean only by premier bridal specialists",
      "Store flat in complimentary heirloom wooden storage chest"
    ]
  },
  {
    id: "p17",
    name: "Madhubani Printed Cotton Saree",
    slug: "madhubani-printed-cotton-saree",
    category: "sarees",
    categoryLabel: "Sarees",
    price: 3499,
    originalPrice: 4200,
    inStock: true,
    featured: false,
    newArrival: false,
    rating: 4.7,
    reviewCount: 28,
    primaryImage: "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&w=1000&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&w=1000&q=85"
    ],
    sizes: ["Free Size (6.3m with blouse)"],
    colors: [
      { name: "Sandstone Ochre", hex: "#EDE1CF" },
      { name: "Terracotta Earth", hex: "#C86446" }
    ],
    fabric: "Pure Handloom Malmal Cotton",
    craft: "Mithila Madhubani Folk Art",
    craftRegion: "Madhubani, Bihar",
    occasion: "Poetic Gatherings / Casual Culture",
    shortDescription: "Narrative folk storytelling celebrating peacocks, fish, and lotus motifs printed on super-soft breathable handloom malmal cotton.",
    longDescription: "Mithila painting, preserved through centuries by women artists of Bihar, features vivid geometric cross-hatching and symbolic nature motifs that bring joyful cultural warmth to everyday styling.",
    details: [
      "Traditional Mithila narrative pallu portraying lotus pond flora",
      "Contrasting geometric tribal border",
      "Hand-spun organic cotton with incredible breathability",
      "Includes matching printed blouse fabric"
    ],
    careInstructions: [
      "Cold water wash with mild detergent",
      "Dry in shade inside out"
    ]
  },
  {
    id: "p18",
    name: "Nazneen Velvet Salwar Suit",
    slug: "nazneen-velvet-salwar-suit",
    category: "salwar-suits",
    categoryLabel: "Salwar Suits",
    price: 6899,
    originalPrice: 8999,
    inStock: true,
    featured: false,
    newArrival: true,
    rating: 4.9,
    reviewCount: 16,
    primaryImage: "https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?auto=format&fit=crop&w=1000&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?auto=format&fit=crop&w=1000&q=85"
    ],
    sizes: ["S", "M", "L", "XL"],
    colors: [
      { name: "Deep Royal Maroon", hex: "#702B35" },
      { name: "Imperial Emerald", hex: "#30483A" }
    ],
    fabric: "Silk Micro-velvet with Organza Dupatta",
    craft: "Tilla & Kashmiri Aari Embroidery",
    craftRegion: "Srinagar, Kashmir",
    occasion: "Winter Weddings / Royal Evenings",
    shortDescription: "Opulent silk micro-velvet straight suit embellished with glistening golden tilla wirework, paired with scalloped organza dupatta.",
    longDescription: "Evoking the regal winters of the Mughal valley, the Nazneen ensemble envelopes you in comforting velvet luxury. Intricate tilla paisley motifs frame the jewel neckline and sleeves.",
    details: [
      "Plush silk micro-velvet with smooth thermal drape",
      "Hand-guided tilla metallic thread embroidery on neckline & cuffs",
      "Paired with velvet straight pants with slit detailing",
      "Tissue organza dupatta with tilla scalloped edges"
    ],
    careInstructions: [
      "Dry clean only",
      "Steam iron on reverse; do not press iron on velvet pile"
    ]
  },
  {
    id: "p19",
    name: "Banarasi Tanchoi Zari Stole",
    slug: "banarasi-tanchoi-zari-stole",
    category: "dupattas",
    categoryLabel: "Dupattas & Stoles",
    price: 1999,
    originalPrice: 2600,
    inStock: true,
    featured: false,
    newArrival: false,
    rating: 4.8,
    reviewCount: 30,
    primaryImage: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=1000&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=1000&q=85"
    ],
    sizes: ["Length: 2.2m x Width: 0.7m"],
    colors: [
      { name: "Old Gold & Olive", hex: "#B08A52" },
      { name: "Deep Ruby", hex: "#702B35" }
    ],
    fabric: "Pure Silk Tanchoi Weave",
    craft: "Tanchoi Weaving",
    craftRegion: "Varanasi, Uttar Pradesh",
    occasion: "Evening Soiree / Layering Accent",
    shortDescription: "A satin-smooth Tanchoi silk stole woven with raised floral motifs, soft metallic zari sheen, and hand-twisted fringe details.",
    longDescription: "Tanchoi weaving produces an embossed, satin-like relief without loose floats on the reverse side. Perfect to drape over contemporary dresses, sarees, or tailored jackets.",
    details: [
      "Subtle dual-tone hue with iridescent shimmer",
      "Reversible finish with clean woven back",
      "Finished with hand-rolled silk tassels"
    ],
    careInstructions: [
      "Dry clean only",
      "Iron on low heat"
    ]
  },
  {
    id: "p20",
    name: "Shahi Tussar Angrakha Kurta",
    slug: "shahi-tussar-angrakha-kurta",
    category: "mens-ethnic",
    categoryLabel: "Men's Ethnic Wear",
    price: 4299,
    originalPrice: 5499,
    inStock: true,
    featured: false,
    newArrival: true,
    rating: 4.9,
    reviewCount: 14,
    primaryImage: "https://images.unsplash.com/photo-1622519407650-3df9883f76a5?auto=format&fit=crop&w=1000&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1622519407650-3df9883f76a5?auto=format&fit=crop&w=1000&q=85"
    ],
    sizes: ["38", "40", "42", "44"],
    colors: [
      { name: "Raw Tussar Gold", hex: "#EDE1CF" },
      { name: "Muted Terracotta", hex: "#C86446" }
    ],
    fabric: "Raw Tussar Silk with Cotton Lining",
    craft: "Rajputana Asymmetric Angrakha Cut",
    craftRegion: "Jaipur, Rajasthan",
    occasion: "Festive Puja / Royal Ceremony",
    shortDescription: "An overlapping asymmetric Angrakha silhouette cut from textured raw tussar silk, fastened with ornamental braided doris and metal eyelets.",
    longDescription: "Reviving historical court attire, the Angrakha overlap creates a stately diagonal drape across the chest. Complemented by contrasting piping and comfortable cotton churidar trousers.",
    details: [
      "Traditional side-tie overlapping Angrakha placket",
      "Hand-braided silk cord fasteners with antique coin latkans",
      "Includes tailored off-white cotton churidar",
      "Natural slub texture of wild tussar silk"
    ],
    careInstructions: [
      "Dry clean only",
      "Steam iron with protective cotton cloth"
    ]
  },
  {
    id: "p21",
    name: "Meenakari Embroidered Velvet Clutch",
    slug: "meenakari-embroidered-velvet-clutch",
    category: "accessories",
    categoryLabel: "Heritage Accessories",
    price: 2199,
    originalPrice: 2899,
    inStock: true,
    featured: false,
    newArrival: false,
    rating: 4.9,
    reviewCount: 25,
    primaryImage: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=1000&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=1000&q=85"
    ],
    sizes: ["Length: 20cm x Height: 12cm"],
    colors: [
      { name: "Emerald Green", hex: "#30483A" },
      { name: "Royal Maroon", hex: "#702B35" }
    ],
    fabric: "Fine Velvet with Metal Hardware & Detachable Chain",
    craft: "Meenakari Enamel & Zardozi Frame",
    craftRegion: "Jaipur, Rajasthan",
    occasion: "Festive Parties / Receptions",
    shortDescription: "A structured box clutch framed with hand-enameled antique brass clasp and embroidered with peacock and flora in gold thread.",
    longDescription: "The crown jewel for your festive evening look. Fitted with a sculpted peacock clasp detailed with hand-painted meenakari enameling and an antique gold snake chain.",
    details: [
      "Hand-sculpted brass frame with meenakari peacock push lock",
      "Includes detachable 120cm antique brass sling chain",
      "Satin lined interior with card holder slip pocket",
      "Fits standard smartphones up to 6.7 inches"
    ],
    careInstructions: [
      "Store in soft dust bag provided",
      "Keep away from water, perfume, and harsh solvents"
    ]
  },
  {
    id: "p22",
    name: "Gulmohar Kali Kurti",
    slug: "gulmohar-kali-kurti",
    category: "kurtas",
    categoryLabel: "Kurtas & Kurtis",
    price: 2599,
    originalPrice: 3299,
    inStock: true,
    featured: false,
    newArrival: true,
    rating: 4.8,
    reviewCount: 20,
    primaryImage: "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=1000&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=1000&q=85"
    ],
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: [
      { name: "Terracotta Rust", hex: "#C86446" },
      { name: "Ivory", hex: "#F6F0E6" }
    ],
    fabric: "Chanderi Cotton Silk",
    craft: "Dabu Mud Resist Block Print",
    craftRegion: "Akola, Rajasthan",
    occasion: "Festive Lunch / Cultural Gatherings",
    shortDescription: "An airy multi-kali flared kurti created using ancestral mud-resist Dabu printing, finished with delicate gota lace edging.",
    longDescription: "Dabu printing uses a paste of black clay, lime, and gound to resist dyes on fabric, creating organic organic craquelure lines. This 12-kali flared silhouette moves with breezy grace.",
    details: [
      "12-kali flared cut with graceful hemline flare",
      "V-neckline accented with thin antique gota lace",
      "Breathable lightweight Chanderi blend",
      "Pairs effortlessly with palazzos, skirts, or denim"
    ],
    careInstructions: [
      "Hand wash cold with mild detergent",
      "Dry in shade"
    ]
  },
  {
    id: "p23",
    name: "Noorani Organza Foil Lehenga",
    slug: "noorani-organza-foil-lehenga",
    category: "lehengas",
    categoryLabel: "Lehengas",
    price: 10499,
    originalPrice: 13999,
    inStock: true,
    featured: false,
    newArrival: true,
    rating: 4.9,
    reviewCount: 18,
    primaryImage: "https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?auto=format&fit=crop&w=1000&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?auto=format&fit=crop&w=1000&q=85"
    ],
    sizes: ["S", "M", "L", "XL"],
    colors: [
      { name: "Blush Champagne", hex: "#EDE1CF" },
      { name: "Powder Blue", hex: "#B8C9D9" }
    ],
    fabric: "Featherweight Silk Organza with Satin Lining",
    craft: "Foil Floral Printing & Mirror Lace",
    craftRegion: "Surat & Mumbai",
    occasion: "Sangeet / Bridesmaid Glamour",
    shortDescription: "Dreamy diaphanous silk organza lehenga set with metallic foil floral scatter, mirror-work borders, and a padded embroidered choli.",
    longDescription: "For modern celebrations where comfort meets ethereal glamour. The lightweight organza layers catch the light with subtle metallic glints without the heavy drag of traditional bridal wear.",
    details: [
      "Multi-layered organza skirt with light cancan inner structure",
      "Padded bustier choli with pearl drop fringe along hem",
      "Organza dupatta with ruffled border detailing",
      "Adjustable drawstring waist with pearl latkans"
    ],
    careInstructions: [
      "Dry clean only",
      "Steam iron delicately on lowest setting"
    ]
  },
  {
    id: "p24",
    name: "Antique Zari Festive Stole",
    slug: "antique-zari-festive-stole",
    category: "accessories",
    categoryLabel: "Heritage Accessories",
    price: 1699,
    originalPrice: 2199,
    inStock: true,
    featured: false,
    newArrival: false,
    rating: 4.8,
    reviewCount: 39,
    primaryImage: "https://images.unsplash.com/photo-1609357605129-26f69add5d6e?auto=format&fit=crop&w=1000&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1609357605129-26f69add5d6e?auto=format&fit=crop&w=1000&q=85"
    ],
    sizes: ["Length: 2.1m x Width: 0.65m"],
    colors: [
      { name: "Antique Gold", hex: "#B08A52" },
      { name: "Crimson Maroon", hex: "#702B35" }
    ],
    fabric: "Tissue Silk with Tested Zari Weft",
    craft: "Surat Zari Brocade",
    craftRegion: "Surat, Gujarat",
    occasion: "Festive & Wedding Gifting",
    shortDescription: "A versatile unisex heirloom stole with antique gold zari paisley corners and hand-twisted silk fringes.",
    longDescription: "Crafted to complement sherwanis, kurtas, or evening gowns. Its compact drape and regal antique shimmer bring instant dignity to any ensemble.",
    details: [
      "Unisex festive styling for both men and women",
      "Corner paisley kalga brocade motifs",
      "Ideal luxury gift presented in branded keepsake packaging"
    ],
    careInstructions: [
      "Dry clean only",
      "Store rolled to avoid creasing"
    ]
  }
];

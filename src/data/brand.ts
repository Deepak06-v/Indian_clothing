export interface BrandConfig {
  name: string;
  tagline: string;
  founded: string;
  artisanPartners: number;
  craftClusters: number;
  announcement: string;
  supportPhone: string;
  supportEmail: string;
  currency: string;
  currencySymbol: string;
}

export const BRAND: BrandConfig = {
  name: "Rajalaxmi Showroom",
  tagline: "Rooted in Tradition. Woven for Today.",
  founded: "1994",
  artisanPartners: 1400,
  craftClusters: 18,
  announcement: "Celebrating Indian Craftsmanship | Complimentary Shipping on Orders Above ₹2,999",
  supportPhone: "+91 (0) 11 4982 7200",
  supportEmail: "care@rajalaxmishowroom.com",
  currency: "INR",
  currencySymbol: "₹",
};

import React from 'react';
import { Link } from 'react-router-dom';
import { BrandLogo, OrnamentalDivider } from '../common/HeritageMotifs';
import { BRAND } from '../../data/brand';
import { Compass, ShieldCheck, Truck, RefreshCw, Sparkles } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#4E1B24] text-[#EDE1CF] border-t-2 border-[#B08A52] relative overflow-hidden">
      {/* Decorative top pattern border */}
      <div className="h-2 bg-gradient-to-r from-[#B08A52]/20 via-[#B08A52] to-[#B08A52]/20" />

      {/* Trust Badges Bar */}
      <div className="border-b border-[#B08A52]/20 bg-[#3C131A] py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-6 text-center">
          <div className="flex flex-col items-center">
            <Sparkles className="text-[#D4AF37] mb-2" size={24} />
            <h4 className="font-serif-heritage text-lg text-[#F6F0E6]">100% Handcrafted Traditions</h4>
            <p className="text-xs text-[#EDE1CF]/70 mt-1 max-w-[200px]">Honouring 18 craft clusters across regional India</p>
          </div>
          <div className="flex flex-col items-center">
            <Truck className="text-[#D4AF37] mb-2" size={24} />
            <h4 className="font-serif-heritage text-lg text-[#F6F0E6]">Complimentary Shipping</h4>
            <p className="text-xs text-[#EDE1CF]/70 mt-1 max-w-[200px]">Across all Indian pin codes on orders above ₹2,999</p>
          </div>
          <div className="flex flex-col items-center">
            <RefreshCw className="text-[#D4AF37] mb-2" size={24} />
            <h4 className="font-serif-heritage text-lg text-[#F6F0E6]">Artisan Guarantee</h4>
            <p className="text-xs text-[#EDE1CF]/70 mt-1 max-w-[200px]">7-day hassle-free size exchanges & personal fitting assistance</p>
          </div>
          <div className="flex flex-col items-center">
            <ShieldCheck className="text-[#D4AF37] mb-2" size={24} />
            <h4 className="font-serif-heritage text-lg text-[#F6F0E6]">Secure Demo Checkout</h4>
            <p className="text-xs text-[#EDE1CF]/70 mt-1 max-w-[200px]">Demonstration frontend e-commerce portfolio experience</p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          
          {/* Brand Info & Mission */}
          <div className="lg:col-span-2 space-y-4">
            <div className="inline-block">
              <BrandLogo size="lg" light={true} />
            </div>
            <p className="text-sm text-[#EDE1CF]/80 leading-relaxed font-sans max-w-md pt-2">
              At Rajalaxmi Showroom, we revive and celebrate centuries of Indian textile excellence. 
              From the celestial kadhwa looms of Varanasi to the delicate shadow needlecraft 
              of Awadh, we craft timeless silhouettes designed for the connoisseurs of today.
            </p>
            <div className="flex items-center space-x-3 pt-2">
              <a href="#instagram" className="w-9 h-9 rounded-full border border-[#B08A52]/40 flex items-center justify-center text-[#EDE1CF] hover:text-[#D4AF37] hover:border-[#D4AF37] transition-colors" aria-label="Instagram">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
              </a>
              <a href="#facebook" className="w-9 h-9 rounded-full border border-[#B08A52]/40 flex items-center justify-center text-[#EDE1CF] hover:text-[#D4AF37] hover:border-[#D4AF37] transition-colors" aria-label="Facebook">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
              </a>
              <a href="#pinterest" className="w-9 h-9 rounded-full border border-[#B08A52]/40 flex items-center justify-center text-[#EDE1CF] hover:text-[#D4AF37] hover:border-[#D4AF37] transition-colors" aria-label="Pinterest">
                <Compass size={16} />
              </a>
            </div>
          </div>

          {/* Shop Column */}
          <div>
            <h3 className="font-serif-heritage text-lg font-semibold tracking-wider text-[#F6F0E6] mb-4 flex items-center gap-2">
              <span>Silhouettes</span>
              <span className="w-6 h-[1px] bg-[#B08A52]/50" />
            </h3>
            <ul className="space-y-2.5 text-xs tracking-wider font-sans text-[#EDE1CF]/80">
              <li><Link to="/shop?category=sarees" className="hover:text-[#D4AF37] transition-colors">Banarasi & Kanjivaram Sarees</Link></li>
              <li><Link to="/shop?category=kurtas" className="hover:text-[#D4AF37] transition-colors">Chikankari & Ajrakh Kurtas</Link></li>
              <li><Link to="/shop?category=lehengas" className="hover:text-[#D4AF37] transition-colors">Zari Bridal Lehengas</Link></li>
              <li><Link to="/shop?category=salwar-suits" className="hover:text-[#D4AF37] transition-colors">Anarkali & Sharara Sets</Link></li>
              <li><Link to="/shop?category=dupattas" className="hover:text-[#D4AF37] transition-colors">Bandhani & Kalamkari Dupattas</Link></li>
              <li><Link to="/shop?category=mens-ethnic" className="hover:text-[#D4AF37] transition-colors">Men's Bandhgalas & Kurta Sets</Link></li>
              <li><Link to="/shop?category=accessories" className="hover:text-[#D4AF37] transition-colors">Embroidered Velvet Potlis</Link></li>
            </ul>
          </div>

          {/* About Column */}
          <div>
            <h3 className="font-serif-heritage text-lg font-semibold tracking-wider text-[#F6F0E6] mb-4 flex items-center gap-2">
              <span>Heritage</span>
              <span className="w-6 h-[1px] bg-[#B08A52]/50" />
            </h3>
            <ul className="space-y-2.5 text-xs tracking-wider font-sans text-[#EDE1CF]/80">
              <li><Link to="/heritage" className="hover:text-[#D4AF37] transition-colors">The Rajalaxmi Showroom Story</Link></li>
              <li><Link to="/heritage#crafts" className="hover:text-[#D4AF37] transition-colors">18 Craft Clusters</Link></li>
              <li><Link to="/heritage#artisans" className="hover:text-[#D4AF37] transition-colors">Artisan Guild Partnerships</Link></li>
              <li><Link to="/lookbook" className="hover:text-[#D4AF37] transition-colors">Fashion Lookbook</Link></li>
              <li><Link to="/shop?featured=true" className="hover:text-[#D4AF37] transition-colors">The Atelier Edits</Link></li>
            </ul>
          </div>

          {/* Customer Care Column */}
          <div>
            <h3 className="font-serif-heritage text-lg font-semibold tracking-wider text-[#F6F0E6] mb-4 flex items-center gap-2">
              <span>Customer Care</span>
              <span className="w-6 h-[1px] bg-[#B08A52]/50" />
            </h3>
            <ul className="space-y-2.5 text-xs tracking-wider font-sans text-[#EDE1CF]/80">
              <li><span className="cursor-pointer hover:text-[#D4AF37] transition-colors">Shipping & Delivery Policies</span></li>
              <li><span className="cursor-pointer hover:text-[#D4AF37] transition-colors">Returns & Artisan Exchange</span></li>
              <li><span className="cursor-pointer hover:text-[#D4AF37] transition-colors">Ethnic Garment Size Guide</span></li>
              <li><span className="cursor-pointer hover:text-[#D4AF37] transition-colors">Silk & Fabric Care Manual</span></li>
              <li><span className="cursor-pointer hover:text-[#D4AF37] transition-colors">Heirloom Preservation FAQs</span></li>
              <li className="pt-2 text-[11px] text-[#B08A52]">Support: {BRAND.supportPhone}</li>
            </ul>
          </div>

        </div>

        <OrnamentalDivider className="my-10" color="#B08A52" />

        {/* Bottom Bar: Copyright & Dummy Payment Methods */}
        <div className="flex flex-col sm:flex-row items-center justify-between text-xs text-[#EDE1CF]/60 gap-4">
          <p>© {new Date().getFullYear()} {BRAND.name} Atelier. All rights reserved. Crafted with devotion to Indian Textile Heritage.</p>

          <div className="flex items-center gap-3">
            <span className="text-[10px] uppercase tracking-widest text-[#B08A52]">Demonstration Payment Badges:</span>
            <div className="flex items-center gap-2">
              <span className="px-2 py-0.5 bg-[#F6F0E6]/10 border border-[#B08A52]/30 rounded text-[10px] text-[#EDE1CF]">UPI</span>
              <span className="px-2 py-0.5 bg-[#F6F0E6]/10 border border-[#B08A52]/30 rounded text-[10px] text-[#EDE1CF]">VISA</span>
              <span className="px-2 py-0.5 bg-[#F6F0E6]/10 border border-[#B08A52]/30 rounded text-[10px] text-[#EDE1CF]">MASTERCARD</span>
              <span className="px-2 py-0.5 bg-[#F6F0E6]/10 border border-[#B08A52]/30 rounded text-[10px] text-[#EDE1CF]">RUPAY</span>
              <span className="px-2 py-0.5 bg-[#F6F0E6]/10 border border-[#B08A52]/30 rounded text-[10px] text-[#EDE1CF]">NET BANKING</span>
            </div>
          </div>
        </div>

      </div>
    </footer>
  );
};

import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles } from 'lucide-react';
import { PaisleyIcon, LotusMotif } from '../common/HeritageMotifs';

export const HeroSection: React.FC = () => {
  return (
    <section className="relative min-h-[85vh] lg:min-h-[90vh] flex items-center bg-[#F6F0E6] overflow-hidden">
      {/* Subtle traditional jaali background pattern overlay */}
      <div className="absolute inset-0 bg-jaali-pattern opacity-60 pointer-events-none" />

      {/* Decorative Gold Radial Glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-[#B08A52]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          
          {/* Left Editorial Content (7 cols) */}
          <div className="lg:col-span-7 space-y-6 text-left">
            
            {/* Eyebrow with Paisley & Stars */}
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#EDE1CF] border border-[#B08A52]/40 text-[#702B35]">
              <Sparkles size={13} className="text-[#B08A52]" />
              <span className="text-[11px] font-sans font-semibold uppercase tracking-[0.25em]">
                The Art of Indian Heritage
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-[#B08A52]" />
              <span className="text-[11px] text-[#76543D] tracking-wider hidden sm:inline">Handloom Atelier</span>
            </div>

            {/* Main Editorial Heading */}
            <div className="relative">
              <h1 className="font-serif-heritage text-4xl sm:text-6xl lg:text-7xl font-medium tracking-tight text-[#2C221E] leading-[1.08]">
                Tradition, <br />
                <span className="italic font-normal text-[#702B35]">Woven Into Every</span> <br />
                <span className="relative inline-block text-[#2C221E]">
                  Thread.
                  <svg className="absolute -bottom-2 left-0 w-full h-3 text-[#B08A52]/60" viewBox="0 0 200 12" fill="none" preserveAspectRatio="none">
                    <path d="M0,7 Q100,0 200,7" stroke="currentColor" strokeWidth="2.5" fill="none" />
                  </svg>
                </span>
              </h1>
            </div>

            {/* Supporting Text */}
            <p className="text-base sm:text-lg text-[#554035] font-sans font-normal max-w-xl leading-relaxed pt-2">
              Discover timeless Indian silhouettes, handcrafted textiles, and stories woven through generations. From celestial Banarasi silks to whisper-soft Lucknowi Chikankari.
            </p>

            {/* Call To Action Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-4">
              <Link
                to="/shop"
                className="px-8 py-4 bg-[#702B35] hover:bg-[#8A3340] text-[#F6F0E6] text-xs uppercase tracking-[0.25em] font-semibold rounded-sm shadow-md hover:shadow-xl transition-all duration-300 flex items-center justify-center gap-3 group border border-[#B08A52]/30"
              >
                <span>Explore Collection</span>
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </Link>

              <Link
                to="/heritage"
                className="px-7 py-4 bg-[#EDE1CF]/70 hover:bg-[#EDE1CF] text-[#702B35] text-xs uppercase tracking-[0.25em] font-semibold rounded-sm border border-[#B08A52]/50 hover:border-[#702B35] transition-all duration-300 text-center flex items-center justify-center gap-2"
              >
                <span>Discover Our Story</span>
              </Link>
            </div>

            {/* Heritage Trust Marks */}
            <div className="pt-6 border-t border-[#B08A52]/25 grid grid-cols-3 gap-4 max-w-lg">
              <div>
                <span className="block font-serif-heritage text-2xl lg:text-3xl font-bold text-[#702B35]">1,400+</span>
                <span className="text-[11px] text-[#76543D] uppercase tracking-wider font-sans">Artisan Weavers</span>
              </div>
              <div>
                <span className="block font-serif-heritage text-2xl lg:text-3xl font-bold text-[#702B35]">18</span>
                <span className="text-[11px] text-[#76543D] uppercase tracking-wider font-sans">Craft Clusters</span>
              </div>
              <div>
                <span className="block font-serif-heritage text-2xl lg:text-3xl font-bold text-[#702B35]">100%</span>
                <span className="text-[11px] text-[#76543D] uppercase tracking-wider font-sans">Artisanal Integrity</span>
              </div>
            </div>

          </div>

          {/* Right Editorial Hero Imagery (5 cols) */}
          <div className="lg:col-span-5 relative">
            
            {/* Background Decorative Gold Frame */}
            <div className="absolute -inset-3 sm:-inset-4 border-2 border-[#B08A52]/40 jharokha-arch translate-x-2 translate-y-2 pointer-events-none" />

            {/* Main Arch-Shaped Hero Image */}
            <div className="relative aspect-[3/4.2] overflow-hidden jharokha-arch shadow-2xl bg-[#EDE1CF] border-2 border-[#B08A52]">
              <img
                src="https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=1200&q=85"
                alt="Rajalaxmi Showroom Traditional Indian Heritage Silk Saree Editorial"
                className="w-full h-full object-cover object-center scale-102 hover:scale-105 transition-transform duration-1000"
              />
              
              {/* Bottom Gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#4E1B24]/80 via-transparent to-transparent flex flex-col justify-end p-6 text-white text-left">
                <span className="text-[10px] uppercase tracking-[0.25em] text-[#D4AF37] font-sans font-semibold">
                  Handloom Sanctum • Varanasi
                </span>
                <h3 className="font-serif-heritage text-xl sm:text-2xl font-bold text-[#F6F0E6]">
                  Gulab Banarasi Silk
                </h3>
                <p className="text-xs text-[#EDE1CF]/80 font-sans mt-0.5">
                  Woven with pure silver-tested zari along the ancient ghats
                </p>
              </div>
            </div>

            {/* Floating Editorial Badge (Left bottom corner) */}
            <div className="absolute -bottom-5 -left-4 sm:-left-8 bg-[#F6F0E6] p-3.5 sm:p-4 rounded-sm shadow-xl border border-[#B08A52] max-w-[210px] hidden sm:block animate-in fade-in duration-700">
              <div className="flex items-center gap-2 mb-1">
                <PaisleyIcon size={20} color="#702B35" />
                <span className="font-serif-heritage text-xs font-bold text-[#702B35] tracking-wider uppercase">
                  Royal Heritage
                </span>
              </div>
              <p className="text-[10px] text-[#554035] leading-snug">
                Each motif reflects 500+ years of royal Rajputana & Mughal court embroidery.
              </p>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};

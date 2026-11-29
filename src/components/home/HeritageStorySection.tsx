import React from 'react';
import { Link } from 'react-router-dom';
import { OrnamentalDivider, PaisleyIcon, LotusMotif } from '../common/HeritageMotifs';
import { ArrowRight, Sparkles } from 'lucide-react';

export const HeritageStorySection: React.FC = () => {
  return (
    <section className="py-24 bg-[#F6F0E6] relative overflow-hidden">
      {/* Decorative Traditional Border at top */}
      <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-transparent via-[#B08A52]/40 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Editorial Visual (5 cols) */}
          <div className="lg:col-span-5 relative">
            <div className="relative aspect-[4/5] overflow-hidden rounded-sm shadow-2xl border-2 border-[#B08A52]/50 bg-[#EDE1CF]">
              <img
                src="https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=1000&q=85"
                alt="Master Artisan Crafting Traditional Indian Textiles"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 text-[#F6F0E6] text-left">
                <span className="text-[10px] uppercase tracking-[0.25em] text-[#D4AF37] font-sans font-semibold">
                  Generational Artistry
                </span>
                <p className="font-serif-heritage text-base italic text-[#EDE1CF]">
                  "We do not merely weave cloth; we bind memory, devotion, and sacred beauty into every yarn."
                </p>
              </div>
            </div>

            {/* Accent Small Overlay Card */}
            <div className="absolute -bottom-6 -right-4 sm:-right-8 bg-[#4E1B24] text-[#F6F0E6] p-4 rounded-sm shadow-xl border border-[#B08A52] max-w-[200px] hidden sm:block">
              <span className="text-[10px] uppercase tracking-widest text-[#D4AF37] block font-semibold">
                Ethical Atelier
              </span>
              <p className="text-xs text-[#EDE1CF]/85 mt-1 leading-snug">
                100% fair artisan compensation and preservation of endangered weaving techniques.
              </p>
            </div>
          </div>

          {/* Editorial Story Layout (7 cols) */}
          <div className="lg:col-span-7 space-y-6 text-left">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.25em] text-[#B08A52]">
              <Sparkles size={14} className="text-[#B08A52]" />
              <span>The Soul of Rajalaxmi Showroom</span>
            </div>

            <h2 className="font-serif-heritage text-3xl sm:text-5xl lg:text-6xl font-medium text-[#2C221E] leading-[1.15]">
              Every Thread <br />
              <span className="italic text-[#702B35]">Holds a Story.</span>
            </h2>

            <OrnamentalDivider className="justify-start my-4 max-w-sm" />

            <div className="space-y-4 text-sm sm:text-base text-[#554035] font-sans leading-relaxed">
              <p>
                India’s heritage lives in its colours, its textiles, and the hands that bring them to life. 
                At Rajalaxmi Showroom, we celebrate the beauty of traditional craftsmanship by bringing timeless Indian 
                clothing into the wardrobes of today.
              </p>
              <p className="text-xs sm:text-sm text-[#76543D]">
                Whether it is the rhythmic clatter of pit looms in Varanasi, the meditative silence of 
                needlewomen in Awadh, or the celestial star geometries of Kutch block-printers—each garment 
                is a living bridge connecting ancestral royalty with modern elegance.
              </p>
            </div>

            {/* Highlights Grid */}
            <div className="grid grid-cols-2 gap-4 py-4 border-y border-[#B08A52]/20">
              <div className="space-y-1">
                <h4 className="font-serif-heritage text-lg font-semibold text-[#702B35]">Noble Silks & Muslins</h4>
                <p className="text-xs text-[#76543D]">Mulberry katan, chanderi tissue, tussar ghicha, and feather-light mulmul.</p>
              </div>
              <div className="space-y-1">
                <h4 className="font-serif-heritage text-lg font-semibold text-[#702B35]">Tested Zari & Metalwork</h4>
                <p className="text-xs text-[#76543D]">Real silver and gold electroplated badla wirework that endures across generations.</p>
              </div>
            </div>

            <div className="pt-2">
              <Link
                to="/heritage"
                className="inline-flex items-center gap-3 px-8 py-3.5 bg-[#702B35] hover:bg-[#8A3340] text-[#F6F0E6] text-xs uppercase tracking-[0.25em] font-semibold rounded-sm shadow hover:shadow-lg transition-all group"
              >
                <span>Discover Our Heritage</span>
                <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};

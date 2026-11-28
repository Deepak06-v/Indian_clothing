import React from 'react';
import { Link } from 'react-router-dom';
import { CATEGORIES } from '../../data/categories';
import { OrnamentalDivider } from '../common/HeritageMotifs';
import { ArrowUpRight } from 'lucide-react';

export const CategorySection: React.FC = () => {
  return (
    <section className="py-20 bg-[#F6F0E6] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto">
          <span className="text-xs uppercase tracking-[0.25em] text-[#B08A52] font-semibold">
            Heirloom Silhouettes
          </span>
          <h2 className="font-serif-heritage text-3xl sm:text-5xl font-medium text-[#2C221E] mt-2">
            Discover Your Tradition
          </h2>
          <p className="text-sm sm:text-base text-[#76543D] mt-3 font-sans">
            An expression of culture, colour, and craftsmanship.
          </p>
          <OrnamentalDivider className="my-6" />
        </div>

        {/* Category Cards Grid with Architectural Arches */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-10">
          {CATEGORIES.map((cat, index) => {
            // First item (Sarees) or featured item can span 2 cols on lg if desired, or uniform curated grid
            return (
              <Link
                key={cat.id}
                to={`/shop?category=${cat.slug}`}
                className="group relative flex flex-col bg-[#EDE1CF]/40 border border-[#B08A52]/30 hover:border-[#702B35] rounded-sm p-3 transition-all duration-300 hover:shadow-xl"
              >
                {/* Image Container with subtle Indian arch styling */}
                <div className="relative aspect-[3/4] overflow-hidden jharokha-arch bg-[#EDE1CF] border border-[#B08A52]/20">
                  <img
                    src={cat.image}
                    alt={cat.name}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-700 ease-out"
                  />
                  
                  {/* Subtle vignette overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />

                  {/* Top-Right Badge */}
                  <div className="absolute top-3 right-3 bg-[#F6F0E6]/90 backdrop-blur-xs text-[#702B35] text-[10px] uppercase tracking-wider font-semibold px-2 py-0.5 rounded-full border border-[#B08A52]/30">
                    {cat.itemCount} Styles
                  </div>

                  {/* Bottom Text inside Image */}
                  <div className="absolute bottom-3 left-3 right-3 text-white">
                    <span className="text-[10px] uppercase tracking-[0.2em] text-[#D4AF37] font-medium block">
                      {cat.highlightText}
                    </span>
                    <h3 className="font-serif-heritage text-xl sm:text-2xl font-bold text-[#F6F0E6] group-hover:text-[#D4AF37] transition-colors">
                      {cat.name}
                    </h3>
                  </div>
                </div>

                {/* Card Bottom Meta */}
                <div className="pt-3 pb-1 px-1 flex items-center justify-between">
                  <p className="text-xs text-[#554035] line-clamp-1 flex-1 pr-2">
                    {cat.description}
                  </p>
                  <div className="w-7 h-7 rounded-full bg-[#EDE1CF] group-hover:bg-[#702B35] group-hover:text-white text-[#702B35] flex items-center justify-center transition-colors shrink-0">
                    <ArrowUpRight size={14} />
                  </div>
                </div>

              </Link>
            );
          })}
        </div>

      </div>
    </section>
  );
};

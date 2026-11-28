import React from 'react';
import { Link } from 'react-router-dom';
import { CRAFT_STORIES } from '../../data/categories';
import { OrnamentalDivider } from '../common/HeritageMotifs';
import { ArrowRight } from 'lucide-react';

export const CraftSection: React.FC = () => {
  return (
    <section className="py-20 bg-[#EDE1CF]/50 relative border-t border-b border-[#B08A52]/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto">
          <span className="text-xs uppercase tracking-[0.25em] text-[#B08A52] font-semibold">
            Centuries of Weaving & Needlecraft
          </span>
          <h2 className="font-serif-heritage text-3xl sm:text-5xl font-medium text-[#2C221E] mt-2">
            Shop by Craft Traditions
          </h2>
          <p className="text-sm sm:text-base text-[#76543D] mt-3 font-sans">
            Explore India's sacred textile sanctuaries, each preserving an irreplaceable artisanal voice.
          </p>
          <OrnamentalDivider className="my-6" />
        </div>

        {/* 8 Crafts Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-10">
          {CRAFT_STORIES.map((craft) => (
            <div
              key={craft.id}
              className="bg-[#F6F0E6] border border-[#B08A52]/30 rounded-sm p-4 flex flex-col justify-between hover:border-[#702B35] transition-all duration-300 hover:shadow-md group"
            >
              <div>
                <div className="aspect-[4/3] overflow-hidden rounded-sm bg-[#EDE1CF] mb-3 relative">
                  <img
                    src={craft.image}
                    alt={craft.name}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent flex items-end p-2.5">
                    <span className="text-[10px] text-[#D4AF37] tracking-wider uppercase font-sans font-semibold">
                      {craft.region}
                    </span>
                  </div>
                </div>

                <h3 className="font-serif-heritage text-xl font-bold text-[#702B35] group-hover:text-[#8A3340] transition-colors">
                  {craft.name}
                </h3>
                <p className="text-xs text-[#554035] mt-1.5 leading-relaxed line-clamp-3">
                  {craft.shortDesc}
                </p>
              </div>

              <div className="pt-4 mt-3 border-t border-[#EDE1CF]">
                <Link
                  to={`/shop?craft=${craft.name.toLowerCase()}`}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#702B35] hover:text-[#B64A32] uppercase tracking-wider group-hover:translate-x-1 transition-all"
                >
                  <span>Explore {craft.name}</span>
                  <ArrowRight size={13} />
                </Link>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

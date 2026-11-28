import React from 'react';
import { Link } from 'react-router-dom';
import { LOOKBOOK_STORIES } from '../../data/lookbook';
import { ArrowRight } from 'lucide-react';
import { OrnamentalDivider } from '../common/HeritageMotifs';

export const EditorialLookbookSection: React.FC = () => {
  return (
    <section className="py-24 bg-[#4E1B24] text-[#EDE1CF] relative overflow-hidden">
      {/* Delicate background motif */}
      <div className="absolute inset-0 bg-jaali-pattern opacity-10 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs uppercase tracking-[0.25em] text-[#D4AF37] font-semibold">
            Fashion Editorial
          </span>
          <h2 className="font-serif-heritage text-3xl sm:text-5xl font-medium text-[#F6F0E6] mt-2">
            Stories in Every Silhouette
          </h2>
          <p className="text-sm sm:text-base text-[#EDE1CF]/80 mt-3 font-sans">
            Curated chapters of regal romance, festive joy, and everyday poetics.
          </p>
          <OrnamentalDivider className="my-6" color="#D4AF37" />
        </div>

        {/* 4 Lookbook Campaigns Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {LOOKBOOK_STORIES.map((story) => (
            <div
              key={story.id}
              className="group relative overflow-hidden rounded-sm bg-[#3C131A] border border-[#B08A52]/40 shadow-2xl transition-all duration-500 hover:border-[#D4AF37]"
            >
              {/* Image Frame with Aspect Ratio */}
              <div className="aspect-[16/10] sm:aspect-[16/11] overflow-hidden relative">
                <img
                  src={story.coverImage}
                  alt={story.title}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#200A0E] via-[#200A0E]/30 to-transparent" />
              </div>

              {/* Editorial Text Overlay */}
              <div className="p-6 sm:p-8 space-y-3 relative -mt-16 sm:-mt-20 bg-gradient-to-t from-[#200A0E] via-[#200A0E]/95 to-transparent">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-[11px] uppercase tracking-[0.2em] text-[#D4AF37] font-semibold">
                    {story.season}
                  </span>
                  <div className="flex gap-1.5">
                    {story.palette.map((hex, i) => (
                      <span key={i} className="w-2.5 h-2.5 rounded-full border border-white/20" style={{ backgroundColor: hex }} />
                    ))}
                  </div>
                </div>

                <h3 className="font-serif-heritage text-2xl sm:text-3xl font-bold text-[#F6F0E6] group-hover:text-[#D4AF37] transition-colors">
                  {story.title}
                </h3>
                
                <p className="text-xs sm:text-sm text-[#EDE1CF]/80 line-clamp-2 font-sans leading-relaxed">
                  {story.description}
                </p>

                <div className="pt-2">
                  <Link
                    to="/lookbook"
                    className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] font-semibold text-[#D4AF37] hover:text-[#F6F0E6] transition-colors"
                  >
                    <span>View Campaign Lookbook</span>
                    <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Explore Lookbook CTA */}
        <div className="mt-12 text-center">
          <Link
            to="/lookbook"
            className="inline-block px-8 py-3.5 bg-[#B08A52] hover:bg-[#C5A059] text-[#2C221E] text-xs uppercase tracking-[0.25em] font-bold rounded-sm shadow-lg transition-all"
          >
            Explore Complete Fashion Lookbook
          </Link>
        </div>

      </div>
    </section>
  );
};

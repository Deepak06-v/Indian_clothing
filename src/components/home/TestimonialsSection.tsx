import React from 'react';
import { DEMO_TESTIMONIALS } from '../../data/lookbook';
import { Star, Quote } from 'lucide-react';
import { OrnamentalDivider } from '../common/HeritageMotifs';

export const TestimonialsSection: React.FC = () => {
  return (
    <section className="py-20 bg-[#F6F0E6] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto">
          <span className="text-xs uppercase tracking-[0.25em] text-[#B08A52] font-semibold">
            Cherished Experiences
          </span>
          <h2 className="font-serif-heritage text-3xl sm:text-5xl font-medium text-[#2C221E] mt-2">
            Worn With Love
          </h2>
          <p className="text-sm sm:text-base text-[#76543D] mt-3 font-sans">
            Stories from patrons who have embraced the timeless grace of our heritage textiles.
          </p>
          <OrnamentalDivider className="my-6" />
        </div>

        {/* Testimonials 3 Columns */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 mt-10">
          {DEMO_TESTIMONIALS.map((t) => (
            <div
              key={t.id}
              className="bg-[#EDE1CF]/40 border border-[#B08A52]/30 rounded-sm p-6 sm:p-8 flex flex-col justify-between relative hover:border-[#702B35] transition-colors shadow-xs"
            >
              <Quote className="text-[#B08A52]/30 mb-4" size={32} />

              <div className="space-y-3">
                {/* 5 Stars */}
                <div className="flex gap-1 text-[#B08A52]">
                  {[...Array(t.rating)].map((_, i) => (
                    <Star key={i} size={15} className="fill-[#B08A52]" />
                  ))}
                </div>

                <p className="font-serif-heritage text-base sm:text-lg italic text-[#2C221E] leading-relaxed">
                  "{t.review}"
                </p>

                <div className="pt-2">
                  <span className="text-xs font-semibold text-[#702B35] block">
                    Product: {t.productName}
                  </span>
                </div>
              </div>

              <div className="pt-6 mt-6 border-t border-[#B08A52]/20">
                <h4 className="font-serif-heritage font-bold text-base text-[#2C221E]">
                  {t.name}
                </h4>
                <p className="text-xs text-[#76543D] font-sans">{t.location}</p>
                <span className="text-[10px] text-[#B08A52] uppercase tracking-wider block mt-1">
                  {t.date}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Demo Disclaimer */}
        <p className="text-center text-[11px] text-[#76543D]/80 mt-8">
          * Demonstrative customer testimonials designed for presentation of the Rajalaxmi Showroom brand experience.
        </p>

      </div>
    </section>
  );
};

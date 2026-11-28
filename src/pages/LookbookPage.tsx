import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { LOOKBOOK_STORIES } from '../data/lookbook';
import type { LookbookStory } from '../data/lookbook';
import { OrnamentalDivider } from '../components/common/HeritageMotifs';
import { X, ZoomIn, ArrowRight, Sparkles } from 'lucide-react';

export const LookbookPage: React.FC = () => {
  const [lightboxImg, setLightboxImg] = useState<{ src: string; caption: string } | null>(null);

  // Expanded collection entries to ensure all 6 specified in prompt are available:
  const collections: LookbookStory[] = [
    ...LOOKBOOK_STORIES,
    {
      id: "festive-tales",
      title: "Festive Tales & Moonlit Evenings",
      subtitle: "Glistening Dabka & Shadow-work for Diwali & Eid Celebrations",
      season: "Festive Celebrations",
      description: "An ode to twilight celebrations, illuminated by candlelit courts, shimmering gota borders, and midnight velvet silhouettes.",
      coverImage: "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&w=1200&q=85",
      palette: ["#702B35", "#B08A52", "#1D2A44", "#EDE1CF"],
      featuredGarments: ["Nazneen Velvet Salwar Suit", "Kesar Hand-block Anarkali Suit"],
      gallery: [
        "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?auto=format&fit=crop&w=1000&q=85",
        "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=1000&q=85"
      ]
    },
    {
      id: "colours-of-india",
      title: "Colours of India: Natural Dye Reverie",
      subtitle: "Indigo, Madder, Turmeric & Forest Flora Across the Subcontinent",
      season: "Artisanal Edition",
      description: "Earth and river elements distilled into timeless natural dyes. Freehand Kalamkari, Bagru mud resist, and desert tie-dye in harmony with nature.",
      coverImage: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=1200&q=85",
      palette: ["#2D3A56", "#B64A32", "#C86446", "#F6F0E6"],
      featuredGarments: ["Kalamkari Pen-painted Tussar Dupatta", "Madhubani Printed Cotton Saree"],
      gallery: [
        "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=1000&q=85",
        "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=1000&q=85"
      ]
    }
  ];

  return (
    <div className="bg-[#F6F0E6] min-h-screen pb-24">
      
      {/* Header Banner */}
      <div className="relative bg-[#4E1B24] text-[#F6F0E6] py-16 lg:py-24 overflow-hidden text-center">
        <div className="absolute inset-0 bg-jaali-pattern opacity-10 pointer-events-none" />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <span className="text-xs uppercase tracking-[0.3em] text-[#D4AF37] font-semibold">
            The Visual Archives
          </span>
          <h1 className="font-serif-heritage text-4xl sm:text-6xl font-medium tracking-tight mt-2">
            Fashion Editorial Lookbook
          </h1>
          <p className="text-sm sm:text-base text-[#EDE1CF]/80 max-w-xl mx-auto mt-4 leading-relaxed font-sans">
            Immerse yourself in our seasonal campaigns photographed amidst India's royal forts, palatial courtyards, and sacred weaving sanctuaries.
          </p>
          <OrnamentalDivider className="my-6" color="#D4AF37" />
        </div>
      </div>

      {/* Lookbook Gallery */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 space-y-24">
        {collections.map((story, index) => {
          const isReversed = index % 2 === 1;

          return (
            <div
              key={story.id}
              className={`grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center ${
                isReversed ? 'lg:flex-row-reverse' : ''
              }`}
            >
              {/* Campaign Image (7 cols) with Lightbox trigger */}
              <div className={`lg:col-span-7 relative ${isReversed ? 'lg:order-2' : ''}`}>
                <div
                  onClick={() => setLightboxImg({ src: story.coverImage, caption: story.title })}
                  className="group relative aspect-[16/10] sm:aspect-[16/11] overflow-hidden rounded-sm bg-[#EDE1CF] border-2 border-[#B08A52]/40 shadow-xl cursor-pointer"
                >
                  <img
                    src={story.coverImage}
                    alt={story.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                  />
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors" />
                  
                  {/* Lightbox hint */}
                  <div className="absolute bottom-3 right-3 bg-black/60 backdrop-blur-xs text-white text-[11px] px-3 py-1.5 rounded-sm flex items-center gap-1.5 opacity-80 group-hover:opacity-100 transition-opacity">
                    <ZoomIn size={14} />
                    <span>View Campaign Lightbox</span>
                  </div>
                </div>

                {/* Micro Thumbnails Strip */}
                <div className="grid grid-cols-3 gap-3 mt-3">
                  {story.gallery.map((gImg, idx) => (
                    <div
                      key={idx}
                      onClick={() => setLightboxImg({ src: gImg, caption: `${story.title} • Scene ${idx + 1}` })}
                      className="aspect-[4/3] rounded overflow-hidden cursor-pointer border border-[#B08A52]/30 hover:border-[#702B35] transition-all hover:opacity-90"
                    >
                      <img src={gImg} alt="campaign detail" className="w-full h-full object-cover" />
                    </div>
                  ))}
                </div>
              </div>

              {/* Campaign Editorial Copy (5 cols) */}
              <div className={`lg:col-span-5 space-y-4 text-left ${isReversed ? 'lg:order-1' : ''}`}>
                <div className="flex items-center gap-2">
                  <span className="text-[11px] uppercase tracking-[0.25em] text-[#B08A52] font-semibold">
                    {story.season}
                  </span>
                  <span className="w-1.5 h-1.5 rounded-full bg-[#B08A52]" />
                  <div className="flex gap-1">
                    {story.palette.map((c, i) => (
                      <span key={i} className="w-2.5 h-2.5 rounded-full border border-black/10" style={{ backgroundColor: c }} />
                    ))}
                  </div>
                </div>

                <h2 className="font-serif-heritage text-3xl sm:text-4xl font-bold text-[#2C221E] leading-tight">
                  {story.title}
                </h2>

                <p className="text-xs uppercase tracking-wider text-[#702B35] font-semibold">
                  {story.subtitle}
                </p>

                <p className="text-sm text-[#554035] leading-relaxed font-sans">
                  {story.description}
                </p>

                {/* Featured Silhouettes in this look */}
                <div className="p-4 bg-[#EDE1CF]/50 rounded-sm border border-[#B08A52]/20 space-y-2">
                  <span className="text-[11px] uppercase tracking-wider text-[#702B35] font-semibold block">
                    Featured Atelier Silhouettes:
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {story.featuredGarments.map((garment) => (
                      <span
                        key={garment}
                        className="text-xs bg-white/80 px-2.5 py-1 rounded-sm border border-[#B08A52]/30 text-[#2C221E]"
                      >
                        {garment}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-2">
                  <Link
                    to="/shop"
                    className="inline-flex items-center gap-2 px-6 py-3 bg-[#702B35] hover:bg-[#8A3340] text-[#F6F0E6] text-xs uppercase tracking-[0.2em] font-semibold rounded-sm transition-all shadow group"
                  >
                    <span>Shop This Campaign</span>
                    <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </div>

            </div>
          );
        })}
      </div>

      {/* Lightbox Modal */}
      {lightboxImg && (
        <div
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex flex-col items-center justify-center p-4"
          onClick={() => setLightboxImg(null)}
        >
          <button
            onClick={() => setLightboxImg(null)}
            className="absolute top-6 right-6 p-2 text-white/80 hover:text-white rounded-full bg-white/10"
            aria-label="Close Lightbox"
          >
            <X size={26} />
          </button>

          <div className="max-w-4xl max-h-[85vh] overflow-hidden rounded-sm relative" onClick={(e) => e.stopPropagation()}>
            <img
              src={lightboxImg.src}
              alt={lightboxImg.caption}
              className="max-h-[80vh] w-auto mx-auto object-contain shadow-2xl border border-white/20"
            />
            <p className="text-center text-sm font-serif-heritage text-[#EDE1CF] mt-3">
              {lightboxImg.caption}
            </p>
          </div>
        </div>
      )}

    </div>
  );
};

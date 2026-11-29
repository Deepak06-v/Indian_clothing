import React from 'react';
import { Link } from 'react-router-dom';
import { CRAFT_STORIES } from '../data/categories';
import { OrnamentalDivider, PaisleyIcon, LotusMotif } from '../components/common/HeritageMotifs';
import { BRAND } from '../data/brand';
import { ArrowRight, Sparkles, Feather, ShieldCheck, HeartHandshake } from 'lucide-react';

export const HeritagePage: React.FC = () => {
  return (
    <div className="bg-[#F6F0E6] min-h-screen pb-24">
      
      {/* Editorial Header Banner */}
      <div className="relative bg-[#4E1B24] text-[#F6F0E6] py-20 lg:py-28 overflow-hidden">
        <div className="absolute inset-0 bg-jaali-pattern opacity-15 pointer-events-none" />
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          
          <div className="w-14 h-14 mx-auto rounded-full bg-[#B08A52]/20 border border-[#B08A52] flex items-center justify-center text-[#D4AF37] mb-6">
            <PaisleyIcon size={28} color="#D4AF37" />
          </div>

          <span className="text-xs uppercase tracking-[0.3em] text-[#D4AF37] font-semibold block mb-3">
            The Rajalaxmi Showroom Chronicle
          </span>

          <h1 className="font-serif-heritage text-4xl sm:text-6xl lg:text-7xl font-medium tracking-tight leading-tight">
            An Ode to India’s <br />
            <span className="italic font-normal text-[#D4AF37]">Timeless Heritage.</span>
          </h1>

          <p className="text-base sm:text-lg text-[#EDE1CF]/85 font-sans max-w-2xl mx-auto mt-6 leading-relaxed">
            Founded with a reverence for sacred looms, generational hands, and the royal sartorial chronicles of Hindustan.
          </p>

          <OrnamentalDivider className="my-8" color="#D4AF37" />
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-16">
        
        {/* Chapter 1: Brand Philosophy & Origins */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center pb-20 border-b border-[#B08A52]/30">
          <div className="lg:col-span-7 space-y-6 text-left">
            <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#B08A52]">
              Chapter I • The Awakening
            </span>
            <h2 className="font-serif-heritage text-3xl sm:text-5xl font-medium text-[#2C221E] leading-tight">
              Rooted in Tradition. <br />
              <span className="italic text-[#702B35]">Woven for Today.</span>
            </h2>
            <div className="space-y-4 text-sm sm:text-base text-[#554035] leading-relaxed">
              <p>
                In a world turning rapidly towards synthetic haste and ephemeral trends, Rajalaxmi Showroom was conceived 
                as an unhurried sanctuary of permanence and royal grace. The name <em className="text-[#702B35] font-serif-heritage font-semibold">"Rajalaxmi"</em> 
                evokes royal auspiciousness, beauty, and sovereign Indian elegance—a tribute to sacred rituals, 
                heritage celebrations, and timeless artisanal mastery.
              </p>
              <p>
                Our garments are not mere commercial fashion; they are wearable heirlooms. Each piece requires 
                weeks, and often months, of patient manual dexterity. We do not mass-produce; we nurture relationships 
                with over 1,400 generational artisans spanning 18 craft clusters across Kashmir, Awadh, Varanasi, Kutch, 
                and Tamil Nadu.
              </p>
            </div>
          </div>

          <div className="lg:col-span-5 relative">
            <div className="aspect-[4/5] rounded-sm overflow-hidden shadow-2xl border-2 border-[#B08A52] bg-[#EDE1CF]">
              <img
                src="https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=800&q=80"
                alt="Banarasi Weaving Craft"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -left-6 bg-[#EDE1CF] p-4 rounded border border-[#B08A52] shadow-lg max-w-[220px] hidden sm:block">
              <span className="font-serif-heritage text-2xl font-bold text-[#702B35] block">30+ Years</span>
              <span className="text-[11px] text-[#554035] uppercase tracking-wider">Of Devotion to Indian Handloom Preservation</span>
            </div>
          </div>
        </section>

        {/* Chapter 2: The Three Pillars */}
        <section className="py-20 border-b border-[#B08A52]/30 text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#B08A52]">
            Chapter II • Our Ethos
          </span>
          <h2 className="font-serif-heritage text-3xl sm:text-5xl font-medium text-[#2C221E] mt-2 mb-12">
            The Three Pillars of Our Atelier
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
            <div className="bg-[#EDE1CF]/50 p-6 rounded-sm border border-[#B08A52]/30 space-y-3">
              <div className="w-10 h-10 rounded-full bg-[#702B35] flex items-center justify-center text-[#D4AF37]">
                <Feather size={20} />
              </div>
              <h3 className="font-serif-heritage text-xl font-bold text-[#702B35]">
                Purity of Origin
              </h3>
              <p className="text-xs sm:text-sm text-[#554035] leading-relaxed">
                We work directly with certified weaver cooperatives. Every yard of mulberry silk, wild tussar, 
                organic cotton, and pure tested silver zari is authenticated at the source.
              </p>
            </div>

            <div className="bg-[#EDE1CF]/50 p-6 rounded-sm border border-[#B08A52]/30 space-y-3">
              <div className="w-10 h-10 rounded-full bg-[#702B35] flex items-center justify-center text-[#D4AF37]">
                <HeartHandshake size={20} />
              </div>
              <h3 className="font-serif-heritage text-xl font-bold text-[#702B35]">
                Dignity to the Artisan
              </h3>
              <p className="text-xs sm:text-sm text-[#554035] leading-relaxed">
                We believe cultural sustainability begins with economic justice. Our master weavers receive 
                equitable living compensations and pensions that encourage the next generation to inherit the craft.
              </p>
            </div>

            <div className="bg-[#EDE1CF]/50 p-6 rounded-sm border border-[#B08A52]/30 space-y-3">
              <div className="w-10 h-10 rounded-full bg-[#702B35] flex items-center justify-center text-[#D4AF37]">
                <ShieldCheck size={20} />
              </div>
              <h3 className="font-serif-heritage text-xl font-bold text-[#702B35]">
                Contemporary Relevance
              </h3>
              <p className="text-xs sm:text-sm text-[#554035] leading-relaxed">
                Heirloom aesthetics reimagined for modern wardrobes—lighter linings, ergonomic waistbands, 
                and breathable drapes that honour ceremony without sacrificing comfort.
              </p>
            </div>
          </div>
        </section>

        {/* Chapter 3: The 8 Craft Clusters */}
        <section id="crafts" className="py-20 border-b border-[#B08A52]/30">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#B08A52]">
              Chapter III • The Geography of Wonder
            </span>
            <h2 className="font-serif-heritage text-3xl sm:text-5xl font-medium text-[#2C221E] mt-2">
              Our Sacred Craft Sanctuaries
            </h2>
            <p className="text-xs sm:text-sm text-[#76543D] mt-2">
              From the temples of Kanchipuram to the desert sands of Kutch, discover the regional narratives woven into our collections.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {CRAFT_STORIES.map((c) => (
              <div
                key={c.id}
                className="flex flex-col sm:flex-row gap-4 p-4 bg-white/70 border border-[#B08A52]/30 rounded-sm hover:border-[#702B35] transition-colors"
              >
                <img
                  src={c.image}
                  alt={c.name}
                  className="w-full sm:w-36 h-36 object-cover rounded-sm shrink-0 border border-[#EDE1CF]"
                />
                <div className="flex flex-col justify-between">
                  <div>
                    <span className="text-[10px] uppercase tracking-wider text-[#B08A52] font-semibold">
                      {c.region}
                    </span>
                    <h3 className="font-serif-heritage text-xl font-bold text-[#702B35] mt-0.5">
                      {c.name}
                    </h3>
                    <p className="text-xs text-[#554035] leading-relaxed mt-1">
                      {c.history}
                    </p>
                  </div>
                  <div className="pt-2">
                    <Link
                      to={`/shop?craft=${c.name.toLowerCase()}`}
                      className="text-xs font-semibold text-[#702B35] hover:underline inline-flex items-center gap-1"
                    >
                      <span>Explore {c.name} Creations</span>
                      <ArrowRight size={12} />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* CTA to Explore Shop */}
        <section className="pt-16 text-center">
          <div className="p-8 sm:p-12 bg-[#EDE1CF]/60 border border-[#B08A52] rounded-sm max-w-3xl mx-auto space-y-4">
            <h3 className="font-serif-heritage text-3xl sm:text-4xl font-bold text-[#702B35]">
              Experience The Living Heritage
            </h3>
            <p className="text-xs sm:text-sm text-[#554035] max-w-lg mx-auto">
              Step into our digital boutique and explore how India's foremost craft traditions come alive in your celebrations.
            </p>
            <div className="pt-2">
              <Link
                to="/shop"
                className="inline-block px-8 py-3.5 bg-[#702B35] hover:bg-[#8A3340] text-[#F6F0E6] text-xs uppercase tracking-[0.2em] font-semibold rounded-sm shadow-md transition-all"
              >
                Explore The Shop Collection
              </Link>
            </div>
          </div>
        </section>

      </div>
    </div>
  );
};

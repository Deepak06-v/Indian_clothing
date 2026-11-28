import React from 'react';
import { Link } from 'react-router-dom';
import { PRODUCTS } from '../../data/products';
import { ProductCard } from '../common/ProductCard';
import { OrnamentalDivider } from '../common/HeritageMotifs';
import { ArrowRight } from 'lucide-react';

export const FeaturedSection: React.FC = () => {
  const featuredProducts = PRODUCTS.filter((p) => p.featured).slice(0, 6);

  return (
    <section className="py-20 bg-[#EDE1CF]/30 relative border-t border-b border-[#B08A52]/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div>
            <span className="text-xs uppercase tracking-[0.25em] text-[#B08A52] font-semibold">
              The Atelier Icons
            </span>
            <h2 className="font-serif-heritage text-3xl sm:text-5xl font-medium text-[#2C221E] mt-1">
              Curated With Heritage
            </h2>
            <p className="text-sm text-[#76543D] mt-2 font-sans max-w-lg">
              Time-honoured silhouettes meticulously woven and hand-embroidered by India's master craftspeople.
            </p>
          </div>

          <Link
            to="/shop"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] font-semibold text-[#702B35] hover:text-[#8A3340] group self-start md:self-end"
          >
            <span>Explore Entire Collection</span>
            <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {/* Bottom Banner */}
        <div className="mt-12 text-center">
          <OrnamentalDivider className="my-8" />
          <Link
            to="/shop"
            className="inline-block px-8 py-3.5 bg-[#702B35] hover:bg-[#8A3340] text-[#F6F0E6] text-xs uppercase tracking-[0.2em] font-semibold rounded-sm shadow hover:shadow-lg transition-all"
          >
            Browse All 24+ Masterpieces
          </Link>
        </div>

      </div>
    </section>
  );
};

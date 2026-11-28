import React from 'react';
import { Link } from 'react-router-dom';
import { PRODUCTS } from '../../data/products';
import { ProductCard } from '../common/ProductCard';
import { ArrowRight } from 'lucide-react';

export const NewArrivalsSection: React.FC = () => {
  const newArrivals = PRODUCTS.filter((p) => p.newArrival).slice(0, 4);

  return (
    <section className="py-20 bg-[#F6F0E6]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div>
            <span className="text-xs uppercase tracking-[0.25em] text-[#B08A52] font-semibold">
              Seasonal Releases
            </span>
            <h2 className="font-serif-heritage text-3xl sm:text-5xl font-medium text-[#2C221E] mt-1">
              Fresh From Our Atelier
            </h2>
            <p className="text-sm text-[#76543D] mt-2 font-sans max-w-lg">
              Newly off the handlooms: bespoke zari lehengas, Pochampally ikats, and velvet royal ensembles.
            </p>
          </div>

          <Link
            to="/shop?newArrival=true"
            className="inline-flex items-center gap-2 px-6 py-2.5 border border-[#702B35] text-[#702B35] hover:bg-[#702B35] hover:text-[#F6F0E6] text-xs uppercase tracking-[0.2em] font-semibold rounded-sm transition-all self-start md:self-end"
          >
            <span>View All New Arrivals</span>
            <ArrowRight size={14} />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {newArrivals.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

      </div>
    </section>
  );
};

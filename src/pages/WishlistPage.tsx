import React from 'react';
import { Link } from 'react-router-dom';
import { useStore } from '../context/StoreContext';
import { PRODUCTS } from '../data/products';
import { ProductCard } from '../components/common/ProductCard';
import { OrnamentalDivider } from '../components/common/HeritageMotifs';
import { Heart, ShoppingBag, ArrowRight } from 'lucide-react';

export const WishlistPage: React.FC = () => {
  const { wishlist, addToCart } = useStore();

  const savedProducts = PRODUCTS.filter((p) => wishlist.includes(p.id));

  const handleAddAllToCart = () => {
    savedProducts.forEach((p) => {
      addToCart(p);
    });
  };

  return (
    <div className="bg-[#F6F0E6] min-h-screen pb-24">
      
      {/* Banner */}
      <div className="bg-[#EDE1CF]/60 border-b border-[#B08A52]/30 py-12 text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="w-12 h-12 mx-auto rounded-full bg-[#702B35] flex items-center justify-center text-[#F6F0E6] mb-3 shadow">
            <Heart size={22} className="fill-current" />
          </div>
          <span className="text-xs uppercase tracking-[0.25em] text-[#B08A52] font-semibold">
            Personal Curations
          </span>
          <h1 className="font-serif-heritage text-3xl sm:text-5xl font-medium text-[#2C221E] mt-1">
            Your Saved Heirlooms
          </h1>
          <p className="text-xs sm:text-sm text-[#76543D] mt-2 font-sans">
            Creations you’ve earmarked for upcoming festivities, weddings, and milestones.
          </p>
          <OrnamentalDivider className="my-5" />
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10">
        {savedProducts.length === 0 ? (
          <div className="text-center py-20 bg-white/50 border border-[#B08A52]/20 rounded-sm p-8 max-w-lg mx-auto space-y-4">
            <div className="w-16 h-16 rounded-full bg-[#EDE1CF] flex items-center justify-center text-[#B08A52] mx-auto">
              <Heart size={28} />
            </div>
            <h2 className="font-serif-heritage text-2xl font-bold text-[#702B35]">
              Your Wishlist is Empty
            </h2>
            <p className="text-xs text-[#76543D] leading-relaxed">
              Explore our handloom sarees, zari lehengas, and artisanal Chikankari kurtas to curate your dream festive wardrobe.
            </p>
            <div className="pt-2">
              <Link
                to="/shop"
                className="inline-block px-7 py-3 bg-[#702B35] hover:bg-[#8A3340] text-[#F6F0E6] text-xs uppercase tracking-[0.2em] font-semibold rounded-sm shadow transition-all"
              >
                Explore The Collection
              </Link>
            </div>
          </div>
        ) : (
          <div>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b border-[#B08A52]/20 gap-4 mb-8">
              <span className="text-xs text-[#554035]">
                Holding <strong className="text-[#702B35] font-semibold">{savedProducts.length}</strong> creations in your personal wishlist
              </span>

              <button
                onClick={handleAddAllToCart}
                className="px-5 py-2.5 bg-[#702B35] hover:bg-[#8A3340] text-[#F6F0E6] text-xs uppercase tracking-wider font-semibold rounded-sm shadow flex items-center justify-center gap-2 transition-all self-start sm:self-auto"
              >
                <ShoppingBag size={14} />
                <span>Move All to Shopping Bag</span>
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {savedProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        )}
      </div>

    </div>
  );
};

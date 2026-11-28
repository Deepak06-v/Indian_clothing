import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, ShoppingBag, Eye, Star } from 'lucide-react';
import type { Product } from '../../data/products';
import { useStore } from '../../context/StoreContext';

interface ProductCardProps {
  product: Product;
  archStyle?: boolean;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, archStyle = false }) => {
  const { addToCart, toggleWishlist, isInWishlist, setQuickView } = useStore();
  const inWishlist = isInWishlist(product.id);

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product);
  };

  const handleWishlistToggle = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(product.id);
  };

  const handleQuickView = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setQuickView(product);
  };

  return (
    <div className="group flex flex-col bg-white/60 border border-[#B08A52]/20 hover:border-[#B08A52]/60 rounded-sm overflow-hidden transition-all duration-300 hover:shadow-lg">
      
      {/* Image Container */}
      <Link to={`/product/${product.slug}`} className="relative block overflow-hidden bg-[#EDE1CF]/30 aspect-[3/4]">
        <img
          src={product.primaryImage}
          alt={product.name}
          loading="lazy"
          className={`w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 ${
            archStyle ? 'jharokha-arch' : ''
          }`}
        />

        {/* Badges */}
        <div className="absolute top-2.5 left-2.5 flex flex-col gap-1.5 z-10">
          {product.featured && (
            <span className="bg-[#702B35] text-[#F6F0E6] text-[10px] uppercase tracking-wider font-semibold px-2 py-0.5 rounded-sm shadow-sm">
              Featured
            </span>
          )}
          {product.newArrival && (
            <span className="bg-[#30483A] text-[#F6F0E6] text-[10px] uppercase tracking-wider font-semibold px-2 py-0.5 rounded-sm shadow-sm">
              New Atelier
            </span>
          )}
          <span className="bg-[#EDE1CF]/90 backdrop-blur-xs text-[#702B35] text-[9px] uppercase tracking-widest font-semibold px-2 py-0.5 rounded-sm border border-[#B08A52]/30">
            {product.craft}
          </span>
        </div>

        {/* Top-Right Wishlist Button */}
        <button
          onClick={handleWishlistToggle}
          className={`absolute top-2.5 right-2.5 z-10 w-8 h-8 rounded-full flex items-center justify-center transition-colors shadow-sm ${
            inWishlist
              ? 'bg-[#702B35] text-[#F6F0E6]'
              : 'bg-white/80 backdrop-blur-xs text-[#554035] hover:bg-white hover:text-[#702B35]'
          }`}
          aria-label={inWishlist ? "Remove from Wishlist" : "Add to Wishlist"}
        >
          <Heart size={16} className={inWishlist ? "fill-current" : ""} />
        </button>

        {/* Hover Action Overlay */}
        <div className="absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-black/60 via-black/20 to-transparent flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <button
            onClick={handleQuickAdd}
            className="flex-1 py-2 bg-[#702B35] hover:bg-[#8A3340] text-[#F6F0E6] text-[11px] uppercase tracking-widest font-semibold rounded-sm shadow flex items-center justify-center gap-1.5 transition-colors"
          >
            <ShoppingBag size={13} />
            <span>Add To Bag</span>
          </button>
          <button
            onClick={handleQuickView}
            className="w-9 h-9 bg-white/90 hover:bg-white text-[#2C221E] rounded-sm flex items-center justify-center transition-colors shadow"
            title="Quick View"
          >
            <Eye size={16} />
          </button>
        </div>

      </Link>

      {/* Info Content */}
      <div className="p-3 sm:p-4 flex flex-col flex-1 justify-between space-y-2">
        <div>
          <div className="flex items-center justify-between text-[11px] text-[#76543D]">
            <span className="uppercase tracking-widest text-[#B08A52] font-medium font-sans">
              {product.categoryLabel}
            </span>
            <div className="flex items-center gap-1 text-[#B08A52]">
              <Star size={11} className="fill-[#B08A52]" />
              <span className="font-semibold">{product.rating}</span>
            </div>
          </div>

          <Link to={`/product/${product.slug}`}>
            <h3 className="font-serif-heritage text-base sm:text-lg font-semibold text-[#2C221E] hover:text-[#702B35] transition-colors mt-1 line-clamp-1">
              {product.name}
            </h3>
          </Link>
          <p className="text-[11px] text-[#554035]/80 line-clamp-1 mt-0.5">
            {product.fabric}
          </p>
        </div>

        {/* Color swatches & Price */}
        <div className="pt-2 border-t border-[#EDE1CF] flex items-center justify-between">
          <div className="flex items-baseline gap-2">
            <span className="font-serif-heritage text-lg font-bold text-[#702B35]">
              ₹{product.price.toLocaleString('en-IN')}
            </span>
            {product.originalPrice && (
              <span className="text-xs line-through text-[#76543D]/60 font-sans">
                ₹{product.originalPrice.toLocaleString('en-IN')}
              </span>
            )}
          </div>

          {/* Color Dots */}
          <div className="flex -space-x-1 items-center">
            {product.colors.slice(0, 3).map((col) => (
              <span
                key={col.name}
                className="w-3 h-3 rounded-full border border-white shadow-xs"
                style={{ backgroundColor: col.hex }}
                title={col.name}
              />
            ))}
            {product.colors.length > 3 && (
              <span className="text-[9px] text-[#76543D] pl-1.5 font-sans font-medium">
                +{product.colors.length - 3}
              </span>
            )}
          </div>
        </div>

      </div>

    </div>
  );
};

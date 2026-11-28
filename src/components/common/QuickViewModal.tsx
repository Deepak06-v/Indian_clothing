import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { X, Heart, ShoppingBag, Eye, Check, ArrowRight } from 'lucide-react';
import { useStore } from '../../context/StoreContext';

export const QuickViewModal: React.FC = () => {
  const { quickViewProduct, setQuickView, addToCart, toggleWishlist, isInWishlist } = useStore();
  const [selectedSize, setSelectedSize] = useState<string>('');
  const [selectedColor, setSelectedColor] = useState<{ name: string; hex: string } | null>(null);
  const [selectedImgIndex, setSelectedImgIndex] = useState(0);
  const navigate = useNavigate();

  if (!quickViewProduct) return null;

  const product = quickViewProduct;
  const currentSize = selectedSize || product.sizes[0];
  const currentColor = selectedColor || product.colors[0];
  const activeImage = product.gallery[selectedImgIndex] || product.primaryImage;
  const inWishlist = isInWishlist(product.id);

  const handleAddToCart = () => {
    addToCart(product, currentSize, currentColor, 1);
    setQuickView(null);
  };

  const handleFullDetail = () => {
    setQuickView(null);
    navigate(`/product/${product.slug}`);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
      <div 
        className="relative bg-[#F6F0E6] rounded-sm shadow-2xl max-w-4xl w-full border border-[#B08A52]/40 overflow-hidden animate-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={() => setQuickView(null)}
          className="absolute top-4 right-4 z-10 p-2 text-[#702B35] hover:bg-[#EDE1CF] rounded-full transition-colors"
          aria-label="Close Quick View"
        >
          <X size={22} />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2">
          
          {/* Gallery Col */}
          <div className="p-6 bg-[#EDE1CF]/30 flex flex-col justify-between border-r border-[#B08A52]/20">
            <div className="aspect-[3/4] overflow-hidden rounded bg-[#EDE1CF] relative">
              <img
                src={activeImage}
                alt={product.name}
                className="w-full h-full object-cover transition-all duration-300"
              />
              <span className="absolute top-3 left-3 bg-[#702B35] text-[#F6F0E6] text-[10px] font-semibold uppercase tracking-widest px-2.5 py-1 rounded-sm">
                {product.craft}
              </span>
            </div>

            {/* Thumbnails */}
            {product.gallery.length > 1 && (
              <div className="flex gap-2 mt-4 overflow-x-auto pb-1">
                {product.gallery.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedImgIndex(idx)}
                    className={`w-14 h-16 rounded overflow-hidden border-2 transition-all shrink-0 ${
                      selectedImgIndex === idx ? 'border-[#702B35] shadow-sm' : 'border-transparent opacity-70 hover:opacity-100'
                    }`}
                  >
                    <img src={img} alt="thumbnail" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Details Col */}
          <div className="p-6 sm:p-8 flex flex-col justify-between space-y-5">
            <div>
              <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-[#B08A52] font-semibold">
                <span>{product.categoryLabel}</span>
                <span>•</span>
                <span>{product.craftRegion}</span>
              </div>

              <h2 className="font-serif-heritage text-2xl sm:text-3xl font-bold text-[#2C221E] mt-1.5 leading-snug">
                {product.name}
              </h2>

              {/* Price & Rating */}
              <div className="flex items-baseline gap-3 mt-3">
                <span className="font-serif-heritage text-2xl font-bold text-[#702B35]">
                  ₹{product.price.toLocaleString('en-IN')}
                </span>
                {product.originalPrice && (
                  <span className="text-sm line-through text-[#76543D]/60 font-sans">
                    ₹{product.originalPrice.toLocaleString('en-IN')}
                  </span>
                )}
                <span className="text-xs bg-[#30483A]/10 text-[#30483A] font-semibold px-2 py-0.5 rounded">
                  ★ {product.rating} ({product.reviewCount} Demo Reviews)
                </span>
              </div>

              <p className="text-xs text-[#554035] leading-relaxed mt-4 font-sans border-t border-[#B08A52]/20 pt-4">
                {product.shortDescription}
              </p>

              {/* Fabric & Occasion summary */}
              <div className="mt-4 bg-[#EDE1CF]/50 p-3 rounded text-xs space-y-1">
                <p><span className="font-semibold text-[#702B35]">Fabric:</span> {product.fabric}</p>
                <p><span className="font-semibold text-[#702B35]">Occasion:</span> {product.occasion}</p>
              </div>

              {/* Color Selection */}
              <div className="mt-4 space-y-2">
                <label className="text-xs font-semibold uppercase tracking-wider text-[#2C221E] flex items-center justify-between">
                  <span>Color: <span className="text-[#702B35]">{currentColor.name}</span></span>
                </label>
                <div className="flex gap-2">
                  {product.colors.map((c) => (
                    <button
                      key={c.name}
                      onClick={() => setSelectedColor(c)}
                      className={`w-7 h-7 rounded-full border-2 transition-transform ${
                        currentColor.name === c.name ? 'scale-110 border-[#702B35] ring-1 ring-[#702B35]' : 'border-black/20 hover:scale-105'
                      }`}
                      style={{ backgroundColor: c.hex }}
                      title={c.name}
                    />
                  ))}
                </div>
              </div>

              {/* Size Selection */}
              <div className="mt-4 space-y-2">
                <label className="text-xs font-semibold uppercase tracking-wider text-[#2C221E] flex items-center justify-between">
                  <span>Size: <span className="text-[#702B35]">{currentSize}</span></span>
                </label>
                <div className="flex flex-wrap gap-2">
                  {product.sizes.map((s) => (
                    <button
                      key={s}
                      onClick={() => setSelectedSize(s)}
                      className={`px-3 py-1.5 text-xs font-medium rounded-sm border transition-all ${
                        currentSize === s
                          ? 'bg-[#702B35] text-[#F6F0E6] border-[#702B35] shadow-sm'
                          : 'bg-white border-[#B08A52]/40 text-[#554035] hover:border-[#702B35]'
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="space-y-3 pt-4 border-t border-[#B08A52]/20">
              <div className="flex gap-3">
                <button
                  onClick={handleAddToCart}
                  className="flex-1 py-3 bg-[#702B35] hover:bg-[#8A3340] text-[#F6F0E6] text-xs font-semibold uppercase tracking-[0.2em] rounded-sm shadow flex items-center justify-center gap-2 transition-colors"
                >
                  <ShoppingBag size={15} />
                  <span>Add To Bag</span>
                </button>

                <button
                  onClick={() => toggleWishlist(product.id)}
                  className={`p-3 border rounded-sm transition-colors ${
                    inWishlist
                      ? 'border-[#702B35] bg-[#702B35]/10 text-[#702B35]'
                      : 'border-[#B08A52]/40 text-[#554035] hover:border-[#702B35]'
                  }`}
                  title={inWishlist ? "Saved in Wishlist" : "Save to Wishlist"}
                >
                  <Heart size={18} className={inWishlist ? "fill-[#702B35]" : ""} />
                </button>
              </div>

              <button
                onClick={handleFullDetail}
                className="w-full text-center text-xs text-[#702B35] hover:text-[#B64A32] font-semibold uppercase tracking-widest flex items-center justify-center gap-1.5 py-1"
              >
                <span>View Complete Product Details & Care</span>
                <ArrowRight size={14} />
              </button>
            </div>

          </div>

        </div>
      </div>
    </div>
  );
};

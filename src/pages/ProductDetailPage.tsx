import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { PRODUCTS } from '../data/products';
import { useStore } from '../context/StoreContext';
import { ProductCard } from '../components/common/ProductCard';
import { OrnamentalDivider } from '../components/common/HeritageMotifs';
import {
  Heart,
  ShoppingBag,
  Ruler,
  Truck,
  ShieldCheck,
  RefreshCw,
  ChevronRight,
  ChevronDown,
  ChevronUp,
  Star,
  Sparkles,
  Share2,
  ZoomIn
} from 'lucide-react';

export const ProductDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const { addToCart, toggleWishlist, isInWishlist, setSizeGuideOpen, showToast } = useStore();

  const product = PRODUCTS.find((p) => p.slug === slug || p.id === slug) || PRODUCTS[0];

  const [selectedImgIndex, setSelectedImgIndex] = useState(0);
  const [selectedSize, setSelectedSize] = useState<string>('');
  const [selectedColor, setSelectedColor] = useState<{ name: string; hex: string } | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [isZoomed, setIsZoomed] = useState(false);
  const [zoomPos, setZoomPos] = useState({ x: 0, y: 0 });

  // Accordion open states
  const [openAccordion, setOpenAccordion] = useState<string>('details');

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setSelectedImgIndex(0);
    setSelectedSize(product.sizes[0] || '');
    setSelectedColor(product.colors[0] || null);
    setQuantity(1);
  }, [product]);

  const currentSize = selectedSize || product.sizes[0] || 'Standard';
  const currentColor = selectedColor || product.colors[0];
  const activeImage = product.gallery[selectedImgIndex] || product.primaryImage;
  const inWishlist = isInWishlist(product.id);

  // Recommendations: Complete the look and related creations
  const relatedProducts = PRODUCTS.filter((p) => p.id !== product.id && p.category === product.category).slice(0, 3);
  const completeTheLook = PRODUCTS.filter((p) => p.id !== product.id && p.category !== product.category).slice(0, 3);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const { left, top, width, height } = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - left) / width) * 100;
    const y = ((e.clientY - top) / height) * 100;
    setZoomPos({ x, y });
  };

  const handleAddToCart = () => {
    addToCart(product, currentSize, currentColor, quantity);
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: product.name,
        text: product.shortDescription,
        url: window.location.href,
      }).catch(() => {});
    } else {
      navigator.clipboard.writeText(window.location.href);
      showToast('Product link copied to clipboard');
    }
  };

  return (
    <div className="bg-[#F6F0E6] min-h-screen pb-24">
      
      {/* Breadcrumb Navigation */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 border-b border-[#B08A52]/20">
        <nav className="flex items-center space-x-2 text-xs uppercase tracking-widest text-[#76543D]">
          <Link to="/" className="hover:text-[#702B35]">Home</Link>
          <ChevronRight size={12} />
          <Link to="/shop" className="hover:text-[#702B35]">Shop</Link>
          <ChevronRight size={12} />
          <Link to={`/shop?category=${product.category}`} className="hover:text-[#702B35]">{product.categoryLabel}</Link>
          <ChevronRight size={12} />
          <span className="text-[#702B35] font-semibold truncate max-w-[200px]">{product.name}</span>
        </nav>
      </div>

      {/* Main Product Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 lg:pt-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
          
          {/* Left: Gallery & Zoom Showcase (7 cols) */}
          <div className="lg:col-span-7 flex flex-col-reverse sm:flex-row gap-4">
            
            {/* Gallery Thumbnails */}
            {product.gallery.length > 1 && (
              <div className="flex sm:flex-col gap-3 overflow-x-auto sm:overflow-y-auto shrink-0 pb-2 sm:pb-0 sm:w-20">
                {product.gallery.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedImgIndex(idx)}
                    className={`w-16 h-20 sm:w-20 sm:h-24 rounded overflow-hidden border-2 transition-all shrink-0 ${
                      selectedImgIndex === idx ? 'border-[#702B35] shadow-md ring-1 ring-[#702B35]' : 'border-[#EDE1CF] opacity-70 hover:opacity-100'
                    }`}
                  >
                    <img src={img} alt={`${product.name} thumbnail ${idx + 1}`} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}

            {/* Main Interactive Zoom Frame */}
            <div className="flex-1">
              <div
                className="relative aspect-[3/4] overflow-hidden rounded-sm bg-[#EDE1CF] border border-[#B08A52]/40 shadow-xl cursor-crosshair group"
                onMouseEnter={() => setIsZoomed(true)}
                onMouseLeave={() => setIsZoomed(false)}
                onMouseMove={handleMouseMove}
              >
                <img
                  src={activeImage}
                  alt={product.name}
                  className="w-full h-full object-cover transition-transform duration-200"
                  style={
                    isZoomed
                      ? {
                          transform: 'scale(1.75)',
                          transformOrigin: `${zoomPos.x}% ${zoomPos.y}%`,
                        }
                      : {}
                  }
                />

                {/* Subtle Arch Top Outline Badge */}
                <div className="absolute top-3 left-3 bg-[#702B35] text-[#F6F0E6] text-[10px] uppercase tracking-widest font-semibold px-2.5 py-1 rounded-sm shadow">
                  {product.craft}
                </div>

                {/* Zoom Hint Indicator */}
                <div className="absolute bottom-3 right-3 bg-black/60 backdrop-blur-xs text-white text-[10px] px-2.5 py-1 rounded-sm flex items-center gap-1.5 opacity-80 group-hover:opacity-100 transition-opacity pointer-events-none">
                  <ZoomIn size={12} />
                  <span>Hover to Zoom Weave</span>
                </div>
              </div>

              {/* Craft Region Heritage Note */}
              <div className="mt-3 p-3 bg-[#EDE1CF]/40 border border-[#B08A52]/20 rounded-sm text-xs text-[#554035] flex items-center justify-between">
                <span>Sanctuary of Origin: <strong className="text-[#702B35]">{product.craftRegion}</strong></span>
                <span className="text-[10px] text-[#B08A52] uppercase tracking-wider font-semibold">100% Verified Craft Tradition</span>
              </div>
            </div>

          </div>

          {/* Right: Product Details, Selectors, Bag Action (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            
            <div>
              <div className="flex items-center justify-between text-xs text-[#B08A52] uppercase tracking-[0.2em] font-semibold">
                <span>{product.categoryLabel}</span>
                <button
                  onClick={handleShare}
                  className="p-1 text-[#76543D] hover:text-[#702B35] transition-colors flex items-center gap-1"
                  title="Share Creation"
                >
                  <Share2 size={14} />
                  <span className="text-[10px]">Share</span>
                </button>
              </div>

              <h1 className="font-serif-heritage text-3xl sm:text-4xl font-bold text-[#2C221E] mt-2 leading-tight">
                {product.name}
              </h1>

              {/* Price & Rating Display */}
              <div className="flex items-baseline gap-3 mt-3">
                <span className="font-serif-heritage text-3xl font-bold text-[#702B35]">
                  ₹{product.price.toLocaleString('en-IN')}
                </span>
                {product.originalPrice && (
                  <span className="text-base line-through text-[#76543D]/60 font-sans">
                    ₹{product.originalPrice.toLocaleString('en-IN')}
                  </span>
                )}
                {product.originalPrice && (
                  <span className="text-xs bg-[#702B35]/10 text-[#702B35] font-semibold px-2 py-0.5 rounded">
                    {Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}% Off
                  </span>
                )}
              </div>

              {/* Demo Reviews Banner */}
              <div className="flex items-center gap-2 mt-2 text-xs text-[#76543D]">
                <div className="flex text-[#B08A52]">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={13} className="fill-[#B08A52]" />
                  ))}
                </div>
                <span className="font-semibold text-[#2C221E]">{product.rating}</span>
                <span>•</span>
                <span className="underline cursor-pointer">{product.reviewCount} Demonstrative Reviews</span>
              </div>

              {/* Short Description */}
              <p className="text-sm text-[#554035] leading-relaxed mt-4 font-sans border-t border-[#B08A52]/20 pt-4">
                {product.shortDescription}
              </p>
            </div>

            {/* Color Swatch Selector */}
            <div className="space-y-2 pt-2 border-t border-[#B08A52]/20">
              <label className="text-xs font-semibold uppercase tracking-wider text-[#2C221E] flex items-center justify-between">
                <span>Select Palette: <span className="text-[#702B35]">{currentColor.name}</span></span>
              </label>
              <div className="flex gap-2.5">
                {product.colors.map((c) => (
                  <button
                    key={c.name}
                    onClick={() => setSelectedColor(c)}
                    className={`w-8 h-8 rounded-full border-2 transition-transform ${
                      currentColor.name === c.name
                        ? 'scale-110 border-[#702B35] ring-2 ring-[#702B35]/30'
                        : 'border-black/20 hover:scale-105'
                    }`}
                    style={{ backgroundColor: c.hex }}
                    title={c.name}
                  />
                ))}
              </div>
            </div>

            {/* Size Selector + Size Guide Modal Trigger */}
            <div className="space-y-2 pt-2">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold uppercase tracking-wider text-[#2C221E]">
                  Select Size: <span className="text-[#702B35]">{currentSize}</span>
                </span>
                <button
                  onClick={() => setSizeGuideOpen(true)}
                  className="text-[#702B35] hover:text-[#B64A32] font-semibold flex items-center gap-1 underline"
                >
                  <Ruler size={13} />
                  <span>Size Guide</span>
                </button>
              </div>

              <div className="flex flex-wrap gap-2">
                {product.sizes.map((s) => (
                  <button
                    key={s}
                    onClick={() => setSelectedSize(s)}
                    className={`px-4 py-2 text-xs font-semibold rounded-sm border transition-all ${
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

            {/* Quantity Selector & Action Buttons */}
            <div className="pt-4 space-y-3">
              <div className="flex gap-3">
                {/* Quantity */}
                <div className="flex items-center border border-[#B08A52]/50 rounded-sm bg-white">
                  <button
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="px-3 py-3 text-xs font-bold text-[#554035] hover:bg-[#EDE1CF] transition-colors"
                  >
                    -
                  </button>
                  <span className="px-3 text-xs font-bold text-[#2C221E]">{quantity}</span>
                  <button
                    onClick={() => setQuantity((q) => q + 1)}
                    className="px-3 py-3 text-xs font-bold text-[#554035] hover:bg-[#EDE1CF] transition-colors"
                  >
                    +
                  </button>
                </div>

                {/* Add to Bag Button */}
                <button
                  onClick={handleAddToCart}
                  className="flex-1 py-3.5 bg-[#702B35] hover:bg-[#8A3340] text-[#F6F0E6] text-xs font-semibold uppercase tracking-[0.25em] rounded-sm shadow-md hover:shadow-xl transition-all flex items-center justify-center gap-2"
                >
                  <ShoppingBag size={16} />
                  <span>Add To Shopping Bag</span>
                </button>

                {/* Wishlist Button */}
                <button
                  onClick={() => toggleWishlist(product.id)}
                  className={`p-3.5 border rounded-sm transition-colors ${
                    inWishlist
                      ? 'border-[#702B35] bg-[#702B35]/10 text-[#702B35]'
                      : 'border-[#B08A52]/50 text-[#554035] hover:border-[#702B35]'
                  }`}
                  title={inWishlist ? "Saved in Wishlist" : "Save to Wishlist"}
                >
                  <Heart size={20} className={inWishlist ? "fill-[#702B35]" : ""} />
                </button>
              </div>

              {/* Delivery and Guarantee Badges */}
              <div className="p-4 bg-[#EDE1CF]/50 rounded-sm border border-[#B08A52]/20 space-y-2.5 text-xs text-[#554035]">
                <div className="flex items-center gap-2">
                  <Truck size={16} className="text-[#702B35] shrink-0" />
                  <span>
                    <strong>Complimentary Express Dispatch:</strong> Ships in 24–48 hours in luxury protective packaging.
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <RefreshCw size={16} className="text-[#702B35] shrink-0" />
                  <span>
                    <strong>7-Day Heritage Exchange:</strong> Hassle-free size adjustments across all pin codes.
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <ShieldCheck size={16} className="text-[#702B35] shrink-0" />
                  <span>
                    <strong>Artisanal Assurance:</strong> 100% verified authentic Indian weaving & embroidery traditions.
                  </span>
                </div>
              </div>
            </div>

            {/* Detailed Accordion Section */}
            <div className="border-t border-[#B08A52]/30 pt-4 divide-y divide-[#B08A52]/20 text-xs">
              
              {/* Accordion 1: Description & Craft */}
              <div className="py-3">
                <button
                  onClick={() => setOpenAccordion(openAccordion === 'details' ? '' : 'details')}
                  className="w-full flex items-center justify-between font-serif-heritage text-base font-semibold text-[#2C221E] text-left"
                >
                  <span>Weaving Narrative & Craft Lore</span>
                  {openAccordion === 'details' ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                </button>
                {openAccordion === 'details' && (
                  <div className="mt-3 space-y-2 text-[#554035] leading-relaxed animate-in fade-in">
                    <p>{product.longDescription}</p>
                    <ul className="list-disc pl-4 space-y-1 pt-1 text-[#76543D]">
                      {product.details.map((d, i) => (
                        <li key={i}>{d}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              {/* Accordion 2: Fabric & Care Instructions */}
              <div className="py-3">
                <button
                  onClick={() => setOpenAccordion(openAccordion === 'care' ? '' : 'care')}
                  className="w-full flex items-center justify-between font-serif-heritage text-base font-semibold text-[#2C221E] text-left"
                >
                  <span>Fabric Specifications & Preservation Guide</span>
                  {openAccordion === 'care' ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                </button>
                {openAccordion === 'care' && (
                  <div className="mt-3 space-y-2 text-[#554035] leading-relaxed animate-in fade-in">
                    <p><strong>Fabric Composition:</strong> {product.fabric}</p>
                    <p><strong>Occasion Suitability:</strong> {product.occasion}</p>
                    <div className="pt-2">
                      <strong className="text-[#702B35] block mb-1">Preservation Instructions:</strong>
                      <ul className="list-disc pl-4 space-y-1 text-[#76543D]">
                        {product.careInstructions.map((c, i) => (
                          <li key={i}>{c}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )}
              </div>

            </div>

          </div>

        </div>

        {/* Section: Complete the Look */}
        <div className="mt-24 pt-12 border-t border-[#B08A52]/30">
          <div className="text-center max-w-xl mx-auto mb-10">
            <span className="text-xs uppercase tracking-[0.25em] text-[#B08A52] font-semibold">
              Stylist Curations
            </span>
            <h2 className="font-serif-heritage text-2xl sm:text-4xl font-medium text-[#2C221E] mt-1">
              Complete The Look
            </h2>
            <p className="text-xs sm:text-sm text-[#76543D] mt-1">
              Complementary dupattas, regal potlis, and finishing accents paired by our atelier stylists.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {completeTheLook.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>

        {/* Section: You May Also Like */}
        <div className="mt-20 pt-12 border-t border-[#B08A52]/30">
          <div className="text-center max-w-xl mx-auto mb-10">
            <span className="text-xs uppercase tracking-[0.25em] text-[#B08A52] font-semibold">
              Similar Artistry
            </span>
            <h2 className="font-serif-heritage text-2xl sm:text-4xl font-medium text-[#2C221E] mt-1">
              You May Also Like
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {relatedProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>

      </div>

    </div>
  );
};

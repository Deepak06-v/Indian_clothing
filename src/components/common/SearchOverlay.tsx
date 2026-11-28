import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, X, ArrowRight, Tag } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { PRODUCTS } from '../../data/products';

export const SearchOverlay: React.FC = () => {
  const { isSearchOpen, closeSearch } = useStore();
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  const filteredProducts = useMemo(() => {
    if (!query.trim()) return [];
    const q = query.toLowerCase();
    return PRODUCTS.filter((p) =>
      p.name.toLowerCase().includes(q) ||
      p.categoryLabel.toLowerCase().includes(q) ||
      p.craft.toLowerCase().includes(q) ||
      p.fabric.toLowerCase().includes(q) ||
      p.occasion.toLowerCase().includes(q)
    );
  }, [query]);

  if (!isSearchOpen) return null;

  const popularSearches = ['Banarasi', 'Chikankari', 'Lehenga', 'Bandhani', 'Kurta Set', 'Kanjivaram', 'Velvet'];

  const handleSelectProduct = (slug: string) => {
    closeSearch();
    navigate(`/product/${slug}`);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/70 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="min-h-screen px-4 text-center">
        {/* Top Spacer */}
        <div className="pt-8 pb-4 flex justify-end max-w-4xl mx-auto">
          <button
            onClick={closeSearch}
            className="p-2 text-[#EDE1CF] hover:text-[#D4AF37] transition-colors rounded-full"
            aria-label="Close Search"
          >
            <X size={28} />
          </button>
        </div>

        {/* Search Modal Box */}
        <div className="max-w-3xl mx-auto bg-[#F6F0E6] rounded-sm shadow-2xl p-6 sm:p-8 text-left border border-[#B08A52]/40 relative">
          
          {/* Input Header */}
          <div className="relative border-b-2 border-[#B08A52] pb-3">
            <Search className="absolute left-1 top-2.5 text-[#B08A52]" size={24} />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by silhouette, craft (Banarasi, Chikankari), fabric, or occasion..."
              className="w-full pl-11 pr-10 text-lg sm:text-xl font-serif-heritage text-[#2C221E] bg-transparent focus:outline-none placeholder:text-[#76543D]/50"
              autoFocus
            />
            {query && (
              <button
                onClick={() => setQuery('')}
                className="absolute right-2 top-3 text-[#76543D] hover:text-[#702B35]"
              >
                <X size={18} />
              </button>
            )}
          </div>

          {/* Popular Tag suggestions */}
          {!query && (
            <div className="mt-6 space-y-4">
              <span className="text-xs uppercase tracking-[0.2em] font-semibold text-[#702B35] flex items-center gap-1.5">
                <Tag size={14} /> Popular Craft & Category Searches:
              </span>
              <div className="flex flex-wrap gap-2">
                {popularSearches.map((term) => (
                  <button
                    key={term}
                    onClick={() => setQuery(term)}
                    className="px-3 py-1.5 bg-[#EDE1CF] hover:bg-[#B08A52]/20 text-xs text-[#554035] rounded-full transition-colors border border-[#B08A52]/30"
                  >
                    {term}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Search Results */}
          {query && (
            <div className="mt-6 max-h-[60vh] overflow-y-auto space-y-3 pr-2">
              <div className="flex justify-between items-center text-xs text-[#76543D] pb-2 border-b border-[#EDE1CF]">
                <span>Showing {filteredProducts.length} matches for "{query}"</span>
                {filteredProducts.length > 0 && (
                  <button
                    onClick={() => {
                      closeSearch();
                      navigate(`/shop?search=${encodeURIComponent(query)}`);
                    }}
                    className="text-[#702B35] font-semibold hover:underline flex items-center gap-1"
                  >
                    View All in Shop <ArrowRight size={13} />
                  </button>
                )}
              </div>

              {filteredProducts.length === 0 ? (
                <div className="py-12 text-center space-y-3">
                  <p className="font-serif-heritage text-xl text-[#702B35]">No creations found matching "{query}"</p>
                  <p className="text-xs text-[#76543D] max-w-sm mx-auto">
                    Try searching for classic categories like Sarees, Lehengas, or crafts like Bandhani, Ajrakh, or Kanjivaram.
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {filteredProducts.map((p) => (
                    <div
                      key={p.id}
                      onClick={() => handleSelectProduct(p.slug)}
                      className="flex gap-3 p-2 bg-white/70 hover:bg-[#EDE1CF]/60 border border-[#B08A52]/20 rounded cursor-pointer transition-colors group"
                    >
                      <img
                        src={p.primaryImage}
                        alt={p.name}
                        className="w-16 h-20 object-cover rounded shrink-0 border border-[#EDE1CF]"
                      />
                      <div className="flex flex-col justify-center">
                        <span className="text-[10px] uppercase tracking-wider text-[#B08A52] font-medium">
                          {p.craft}
                        </span>
                        <h4 className="font-serif-heritage text-sm font-semibold text-[#2C221E] group-hover:text-[#702B35] transition-colors line-clamp-1">
                          {p.name}
                        </h4>
                        <span className="text-xs font-bold text-[#702B35] mt-1 font-serif-heritage">
                          ₹{p.price.toLocaleString('en-IN')}
                        </span>
                        <span className="text-[10px] text-[#76543D] mt-0.5">
                          {p.categoryLabel} • {p.occasion}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

        </div>
      </div>
    </div>
  );
};

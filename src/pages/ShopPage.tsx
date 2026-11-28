import React, { useState, useMemo, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { PRODUCTS } from '../data/products';
import { CATEGORIES } from '../data/categories';
import { ProductCard } from '../components/common/ProductCard';
import { OrnamentalDivider } from '../components/common/HeritageMotifs';
import { Filter, SlidersHorizontal, ChevronRight, X, RotateCcw, Check } from 'lucide-react';

export const ShopPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  // Filter States
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [selectedCrafts, setSelectedCrafts] = useState<string[]>([]);
  const [selectedFabrics, setSelectedFabrics] = useState<string[]>([]);
  const [selectedOccasions, setSelectedOccasions] = useState<string[]>([]);
  const [selectedSizes, setSelectedSizes] = useState<string[]>([]);
  const [priceRange, setPriceRange] = useState<number>(25000);
  const [sortBy, setSortBy] = useState<string>('featured');
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);

  // Sync state with URL params
  useEffect(() => {
    const categoryParam = searchParams.get('category');
    if (categoryParam) {
      setSelectedCategories(categoryParam.split(','));
    } else {
      setSelectedCategories([]);
    }

    const craftParam = searchParams.get('craft');
    if (craftParam) {
      setSelectedCrafts([craftParam.toLowerCase()]);
    }

    const searchParam = searchParams.get('search');
    // If search param exists, it will filter by query
  }, [searchParams]);

  // Options extracted from dataset
  const allCrafts = useMemo(() => {
    const set = new Set<string>();
    PRODUCTS.forEach((p) => set.add(p.craft));
    return Array.from(set);
  }, []);

  const allFabrics = [
    'Pure Katan Silk',
    'Mulmul Cotton',
    'Raw Silk',
    'Organic Slub Cotton',
    'Chanderi Silk',
    'Velvet',
    'European Linen',
    'Silk Organza',
    'Tussar Silk'
  ];

  const allOccasions = [
    'Festive / Wedding',
    'Everyday Elegance',
    'Royal Wedding / Sangeet',
    'Cultural Ceremonies',
    'Weddings / Grand Celebrations'
  ];

  const allSizes = ['XS', 'S', 'M', 'L', 'XL', 'XXL', 'Free Size'];

  // Filter and sort logic
  const filteredProducts = useMemo(() => {
    let list = [...PRODUCTS];

    const searchParam = searchParams.get('search')?.toLowerCase();
    if (searchParam) {
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(searchParam) ||
          p.craft.toLowerCase().includes(searchParam) ||
          p.categoryLabel.toLowerCase().includes(searchParam)
      );
    }

    if (searchParams.get('newArrival') === 'true') {
      list = list.filter((p) => p.newArrival);
    }

    if (searchParams.get('featured') === 'true') {
      list = list.filter((p) => p.featured);
    }

    if (selectedCategories.length > 0) {
      list = list.filter((p) => selectedCategories.includes(p.category));
    }

    if (selectedCrafts.length > 0) {
      list = list.filter((p) =>
        selectedCrafts.some((c) => p.craft.toLowerCase().includes(c.toLowerCase()))
      );
    }

    if (selectedFabrics.length > 0) {
      list = list.filter((p) =>
        selectedFabrics.some((f) => p.fabric.toLowerCase().includes(f.toLowerCase()))
      );
    }

    if (selectedOccasions.length > 0) {
      list = list.filter((p) =>
        selectedOccasions.some((o) => p.occasion.toLowerCase().includes(o.toLowerCase()))
      );
    }

    if (selectedSizes.length > 0) {
      list = list.filter((p) =>
        p.sizes.some((s) => selectedSizes.some((sel) => s.toLowerCase().includes(sel.toLowerCase())))
      );
    }

    // Price filter
    list = list.filter((p) => p.price <= priceRange);

    // Sorting
    switch (sortBy) {
      case 'price-asc':
        list.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        list.sort((a, b) => b.price - a.price);
        break;
      case 'newest':
        list.sort((a, b) => (a.newArrival === b.newArrival ? 0 : a.newArrival ? -1 : 1));
        break;
      case 'rating':
        list.sort((a, b) => b.rating - a.rating);
        break;
      case 'featured':
      default:
        list.sort((a, b) => (a.featured === b.featured ? 0 : a.featured ? -1 : 1));
        break;
    }

    return list;
  }, [
    selectedCategories,
    selectedCrafts,
    selectedFabrics,
    selectedOccasions,
    selectedSizes,
    priceRange,
    sortBy,
    searchParams
  ]);

  const resetAllFilters = () => {
    setSelectedCategories([]);
    setSelectedCrafts([]);
    setSelectedFabrics([]);
    setSelectedOccasions([]);
    setSelectedSizes([]);
    setPriceRange(25000);
    setSearchParams({});
  };

  const hasActiveFilters =
    selectedCategories.length > 0 ||
    selectedCrafts.length > 0 ||
    selectedFabrics.length > 0 ||
    selectedOccasions.length > 0 ||
    selectedSizes.length > 0 ||
    priceRange < 25000 ||
    Boolean(searchParams.get('search'));

  const toggleFilter = (list: string[], setList: React.Dispatch<React.SetStateAction<string[]>>, item: string) => {
    if (list.includes(item)) {
      setList(list.filter((i) => i !== item));
    } else {
      setList([...list, item]);
    }
  };

  return (
    <div className="bg-[#F6F0E6] min-h-screen pb-24">
      
      {/* Editorial Banner */}
      <div className="relative bg-[#EDE1CF]/60 border-b border-[#B08A52]/30 py-12 lg:py-16 overflow-hidden">
        <div className="absolute inset-0 bg-jaali-pattern opacity-30 pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          
          {/* Breadcrumb */}
          <nav className="flex items-center justify-center space-x-2 text-xs uppercase tracking-widest text-[#76543D] mb-4">
            <Link to="/" className="hover:text-[#702B35]">Home</Link>
            <ChevronRight size={12} />
            <span className="text-[#702B35] font-semibold">Shop Atelier</span>
          </nav>

          <span className="text-xs uppercase tracking-[0.25em] text-[#B08A52] font-semibold">
            The Living Archives
          </span>

          <h1 className="font-serif-heritage text-3xl sm:text-5xl lg:text-6xl font-medium text-[#2C221E] mt-2">
            Explore the Collection
          </h1>

          <p className="text-sm sm:text-base text-[#76543D] mt-3 font-sans max-w-xl mx-auto">
            Timeless Indian clothing, thoughtfully curated for every celebration and everyday moment.
          </p>

          <OrnamentalDivider className="my-6" />
        </div>
      </div>

      {/* Main Browse Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10">
        
        {/* Top Control Bar: Total Count, Active Filter Pills, Sort Dropdown, Mobile Filter Trigger */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b border-[#B08A52]/20 gap-4">
          
          <div className="flex items-center gap-4">
            <button
              onClick={() => setIsMobileFilterOpen(true)}
              className="lg:hidden px-4 py-2 bg-[#EDE1CF] border border-[#B08A52]/40 text-[#702B35] text-xs uppercase tracking-wider font-semibold rounded flex items-center gap-2"
            >
              <Filter size={14} />
              <span>Filters ({selectedCategories.length + selectedCrafts.length + selectedSizes.length})</span>
            </button>

            <span className="text-xs text-[#554035] font-sans">
              Displaying <strong className="text-[#702B35] font-semibold">{filteredProducts.length}</strong> creations
            </span>
          </div>

          {/* Sort Selection */}
          <div className="flex items-center gap-3">
            <label htmlFor="sort-select" className="text-xs uppercase tracking-wider text-[#76543D] font-medium hidden sm:inline">
              Sort By:
            </label>
            <select
              id="sort-select"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-3 py-2 bg-white/80 border border-[#B08A52]/40 rounded-sm text-xs text-[#2C221E] font-medium focus:outline-none focus:border-[#702B35]"
            >
              <option value="featured">Featured Curations</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="newest">Newest Atelier Releases</option>
              <option value="rating">Popularity & Rating</option>
            </select>
          </div>

        </div>

        {/* Active Filter Badges */}
        {hasActiveFilters && (
          <div className="flex flex-wrap items-center gap-2 pt-4">
            <span className="text-xs text-[#76543D] mr-1">Active filters:</span>
            {selectedCategories.map((c) => (
              <span key={c} className="inline-flex items-center gap-1 px-2.5 py-1 bg-[#EDE1CF] text-[#702B35] rounded-full text-xs border border-[#B08A52]/30">
                Category: {c}
                <button onClick={() => toggleFilter(selectedCategories, setSelectedCategories, c)}><X size={12} /></button>
              </span>
            ))}
            {selectedCrafts.map((c) => (
              <span key={c} className="inline-flex items-center gap-1 px-2.5 py-1 bg-[#EDE1CF] text-[#702B35] rounded-full text-xs border border-[#B08A52]/30">
                Craft: {c}
                <button onClick={() => toggleFilter(selectedCrafts, setSelectedCrafts, c)}><X size={12} /></button>
              </span>
            ))}
            {priceRange < 25000 && (
              <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-[#EDE1CF] text-[#702B35] rounded-full text-xs border border-[#B08A52]/30">
                Up to ₹{priceRange.toLocaleString('en-IN')}
                <button onClick={() => setPriceRange(25000)}><X size={12} /></button>
              </span>
            )}
            <button
              onClick={resetAllFilters}
              className="text-xs text-[#702B35] hover:underline font-semibold flex items-center gap-1 ml-2"
            >
              <RotateCcw size={12} /> Clear All
            </button>
          </div>
        )}

        {/* Main Layout: Filter Sidebar (Desktop) + Product Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 mt-8">
          
          {/* Desktop Filter Sidebar (1 col) */}
          <aside className="hidden lg:block space-y-6 pr-4 border-r border-[#B08A52]/20">
            <div className="flex items-center justify-between pb-3 border-b border-[#B08A52]/20">
              <span className="font-serif-heritage text-lg font-bold text-[#702B35] flex items-center gap-2">
                <SlidersHorizontal size={16} /> Filters
              </span>
              {hasActiveFilters && (
                <button onClick={resetAllFilters} className="text-xs text-[#76543D] hover:text-[#702B35]">
                  Reset All
                </button>
              )}
            </div>

            {/* Categories */}
            <div className="space-y-2.5">
              <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-[#702B35]">
                Silhouette / Category
              </h4>
              <div className="space-y-1.5 text-xs text-[#554035]">
                {CATEGORIES.map((cat) => (
                  <label key={cat.id} className="flex items-center gap-2 cursor-pointer hover:text-[#702B35]">
                    <input
                      type="checkbox"
                      checked={selectedCategories.includes(cat.slug)}
                      onChange={() => toggleFilter(selectedCategories, setSelectedCategories, cat.slug)}
                      className="rounded border-[#B08A52] text-[#702B35] focus:ring-[#702B35]"
                    />
                    <span>{cat.name}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Price Slider */}
            <div className="space-y-2.5 pt-4 border-t border-[#B08A52]/20">
              <div className="flex justify-between items-center text-xs font-bold uppercase tracking-[0.2em] text-[#702B35]">
                <span>Max Price</span>
                <span className="font-serif-heritage text-sm font-bold text-[#702B35]">
                  ₹{priceRange.toLocaleString('en-IN')}
                </span>
              </div>
              <input
                type="range"
                min="1000"
                max="25000"
                step="500"
                value={priceRange}
                onChange={(e) => setPriceRange(Number(e.target.value))}
                className="w-full accent-[#702B35] cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-[#76543D]">
                <span>₹1,000</span>
                <span>₹25,000+</span>
              </div>
            </div>

            {/* Crafts */}
            <div className="space-y-2.5 pt-4 border-t border-[#B08A52]/20">
              <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-[#702B35]">
                Heritage Craft
              </h4>
              <div className="space-y-1.5 text-xs text-[#554035] max-h-48 overflow-y-auto pr-1">
                {allCrafts.map((craft) => (
                  <label key={craft} className="flex items-center gap-2 cursor-pointer hover:text-[#702B35]">
                    <input
                      type="checkbox"
                      checked={selectedCrafts.some((c) => craft.toLowerCase().includes(c.toLowerCase()))}
                      onChange={() => toggleFilter(selectedCrafts, setSelectedCrafts, craft)}
                      className="rounded border-[#B08A52] text-[#702B35] focus:ring-[#702B35]"
                    />
                    <span className="truncate">{craft}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Fabrics */}
            <div className="space-y-2.5 pt-4 border-t border-[#B08A52]/20">
              <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-[#702B35]">
                Textile & Fabric
              </h4>
              <div className="space-y-1.5 text-xs text-[#554035]">
                {allFabrics.map((fabric) => (
                  <label key={fabric} className="flex items-center gap-2 cursor-pointer hover:text-[#702B35]">
                    <input
                      type="checkbox"
                      checked={selectedFabrics.includes(fabric)}
                      onChange={() => toggleFilter(selectedFabrics, setSelectedFabrics, fabric)}
                      className="rounded border-[#B08A52] text-[#702B35] focus:ring-[#702B35]"
                    />
                    <span>{fabric}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Occasion */}
            <div className="space-y-2.5 pt-4 border-t border-[#B08A52]/20">
              <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-[#702B35]">
                Occasion
              </h4>
              <div className="space-y-1.5 text-xs text-[#554035]">
                {allOccasions.map((occ) => (
                  <label key={occ} className="flex items-center gap-2 cursor-pointer hover:text-[#702B35]">
                    <input
                      type="checkbox"
                      checked={selectedOccasions.includes(occ)}
                      onChange={() => toggleFilter(selectedOccasions, setSelectedOccasions, occ)}
                      className="rounded border-[#B08A52] text-[#702B35] focus:ring-[#702B35]"
                    />
                    <span>{occ}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Sizes */}
            <div className="space-y-2.5 pt-4 border-t border-[#B08A52]/20">
              <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-[#702B35]">
                Available Sizes
              </h4>
              <div className="flex flex-wrap gap-1.5">
                {allSizes.map((sz) => (
                  <button
                    key={sz}
                    onClick={() => toggleFilter(selectedSizes, setSelectedSizes, sz)}
                    className={`px-2.5 py-1 text-[11px] rounded border transition-colors ${
                      selectedSizes.includes(sz)
                        ? 'bg-[#702B35] text-[#F6F0E6] border-[#702B35]'
                        : 'bg-white/80 border-[#B08A52]/30 text-[#554035] hover:border-[#702B35]'
                    }`}
                  >
                    {sz}
                  </button>
                ))}
              </div>
            </div>

          </aside>

          {/* Product Grid Area (3 cols desktop) */}
          <div className="lg:col-span-3">
            {filteredProducts.length === 0 ? (
              <div className="py-20 text-center bg-[#EDE1CF]/30 rounded-sm border border-[#B08A52]/30 p-8 space-y-4">
                <h3 className="font-serif-heritage text-3xl text-[#702B35]">No Creations Match Your Selection</h3>
                <p className="text-xs text-[#76543D] max-w-md mx-auto">
                  Try broadening your filter criteria or clearing specific crafts to browse our complete collection.
                </p>
                <button
                  onClick={resetAllFilters}
                  className="px-6 py-2.5 bg-[#702B35] text-[#F6F0E6] text-xs uppercase tracking-widest font-semibold rounded-sm hover:bg-[#8A3340] transition-colors"
                >
                  Reset All Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
                {filteredProducts.map((p) => (
                  <ProductCard key={p.id} product={p} />
                ))}
              </div>
            )}
          </div>

        </div>

      </div>

      {/* Mobile Filters Drawer */}
      {isMobileFilterOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden bg-black/60 lg:hidden" onClick={() => setIsMobileFilterOpen(false)}>
          <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
            <div className="w-screen max-w-sm bg-[#F6F0E6] shadow-2xl flex flex-col p-6 overflow-y-auto" onClick={(e) => e.stopPropagation()}>
              <div className="flex items-center justify-between pb-4 border-b border-[#B08A52]/20">
                <span className="font-serif-heritage text-xl font-bold text-[#702B35]">Filter Collection</span>
                <button onClick={() => setIsMobileFilterOpen(false)}><X size={20} /></button>
              </div>

              {/* Mobile filter controls */}
              <div className="py-4 space-y-6 flex-1">
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#702B35] mb-2">Category</h4>
                  <div className="space-y-1.5 text-xs">
                    {CATEGORIES.map((cat) => (
                      <label key={cat.id} className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          checked={selectedCategories.includes(cat.slug)}
                          onChange={() => toggleFilter(selectedCategories, setSelectedCategories, cat.slug)}
                        />
                        <span>{cat.name}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <div className="border-t border-[#B08A52]/20 pt-4">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#702B35] mb-2">
                    Max Price: ₹{priceRange.toLocaleString('en-IN')}
                  </h4>
                  <input
                    type="range"
                    min="1000"
                    max="25000"
                    step="500"
                    value={priceRange}
                    onChange={(e) => setPriceRange(Number(e.target.value))}
                    className="w-full accent-[#702B35]"
                  />
                </div>
              </div>

              <div className="pt-4 border-t border-[#B08A52]/20 flex gap-2">
                <button
                  onClick={resetAllFilters}
                  className="flex-1 py-2.5 text-xs border border-[#702B35] text-[#702B35] rounded font-semibold"
                >
                  Reset
                </button>
                <button
                  onClick={() => setIsMobileFilterOpen(false)}
                  className="flex-1 py-2.5 text-xs bg-[#702B35] text-[#F6F0E6] rounded font-semibold"
                >
                  Apply Filters
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

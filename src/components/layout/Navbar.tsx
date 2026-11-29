import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Search, Heart, ShoppingBag, Menu, X, ChevronDown, Sparkles } from 'lucide-react';
import { BrandLogo } from '../common/HeritageMotifs';
import { CATEGORIES, CRAFT_STORIES } from '../../data/categories';
import { useStore } from '../../context/StoreContext';

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const location = useLocation();
  const { cartCount, wishlist, openCart, openSearch } = useStore();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close menus on page route changes
  useEffect(() => {
    setIsMobileMenuOpen(false);
    setActiveDropdown(null);
  }, [location.pathname]);

  return (
    <header className={`sticky top-0 z-40 transition-all duration-300 ${
      isScrolled 
        ? 'bg-[#F6F0E6]/95 backdrop-blur-md shadow-md py-3 border-b border-[#B08A52]/20' 
        : 'bg-[#F6F0E6] py-5 border-b border-[#B08A52]/20'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Mobile menu button */}
          <div className="flex lg:hidden items-center">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 text-[#702B35] hover:text-[#B08A52] transition-colors"
              aria-label="Toggle Navigation Menu"
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Brand Logo (Left/Center on mobile) */}
          <div className="flex items-center">
            <Link to="/" className="flex items-center focus:outline-none">
              <BrandLogo size="md" />
            </Link>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center space-x-7">
            <Link
              to="/"
              className={`text-sm tracking-[0.18em] uppercase transition-colors font-sans py-2 relative group ${
                location.pathname === '/' ? 'text-[#702B35] font-semibold' : 'text-[#2C221E] hover:text-[#702B35]'
              }`}
            >
              Home
              <span className={`absolute bottom-0 left-0 h-[2px] bg-[#B08A52] transition-all duration-300 ${
                location.pathname === '/' ? 'w-full' : 'w-0 group-hover:w-full'
              }`} />
            </Link>

            {/* Shop with Mega Menu */}
            <div
              className="relative"
              onMouseEnter={() => setActiveDropdown('shop')}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <Link
                to="/shop"
                className={`flex items-center gap-1 text-sm tracking-[0.18em] uppercase transition-colors font-sans py-2 relative group ${
                  location.pathname.startsWith('/shop') ? 'text-[#702B35] font-semibold' : 'text-[#2C221E] hover:text-[#702B35]'
                }`}
              >
                Shop
                <ChevronDown size={14} className={`transition-transform duration-200 ${activeDropdown === 'shop' ? 'rotate-180' : ''}`} />
                <span className={`absolute bottom-0 left-0 h-[2px] bg-[#B08A52] transition-all duration-300 ${
                  location.pathname.startsWith('/shop') ? 'w-full' : 'w-0 group-hover:w-full'
                }`} />
              </Link>

              {/* Mega Menu Dropdown */}
              {activeDropdown === 'shop' && (
                <div className="absolute top-full -left-20 w-[840px] bg-[#F6F0E6] border border-[#B08A52]/30 shadow-2xl rounded-sm p-6 mt-1 z-50 animate-in fade-in slide-in-from-top-2 duration-200">
                  <div className="grid grid-cols-4 gap-6">
                    {/* Column 1: Clothing Categories */}
                    <div className="space-y-3">
                      <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#702B35] border-b border-[#B08A52]/20 pb-2">
                        Silhouettes
                      </h4>
                      <ul className="space-y-2 text-xs tracking-wider">
                        <li>
                          <Link to="/shop?category=sarees" className="text-[#554035] hover:text-[#702B35] flex items-center justify-between py-1 transition-colors">
                            <span>Sarees & Drapes</span>
                            <span className="text-[10px] text-[#B08A52]">42 items</span>
                          </Link>
                        </li>
                        <li>
                          <Link to="/shop?category=kurtas" className="text-[#554035] hover:text-[#702B35] flex items-center justify-between py-1 transition-colors">
                            <span>Kurtas & Kurtis</span>
                            <span className="text-[10px] text-[#B08A52]">38 items</span>
                          </Link>
                        </li>
                        <li>
                          <Link to="/shop?category=lehengas" className="text-[#554035] hover:text-[#702B35] flex items-center justify-between py-1 transition-colors">
                            <span>Royal Lehengas</span>
                            <span className="text-[10px] text-[#B08A52]">24 items</span>
                          </Link>
                        </li>
                        <li>
                          <Link to="/shop?category=salwar-suits" className="text-[#554035] hover:text-[#702B35] flex items-center justify-between py-1 transition-colors">
                            <span>Salwar & Anarkalis</span>
                            <span className="text-[10px] text-[#B08A52]">29 items</span>
                          </Link>
                        </li>
                        <li>
                          <Link to="/shop?category=dupattas" className="text-[#554035] hover:text-[#702B35] flex items-center justify-between py-1 transition-colors">
                            <span>Dupattas & Wraps</span>
                            <span className="text-[10px] text-[#B08A52]">31 items</span>
                          </Link>
                        </li>
                      </ul>
                    </div>

                    {/* Column 2: Men & Accessories */}
                    <div className="space-y-3">
                      <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#702B35] border-b border-[#B08A52]/20 pb-2">
                        Gentlemen & Accents
                      </h4>
                      <ul className="space-y-2 text-xs tracking-wider">
                        <li>
                          <Link to="/shop?category=mens-ethnic" className="text-[#554035] hover:text-[#702B35] flex items-center justify-between py-1 transition-colors">
                            <span>Men's Kurta Sets</span>
                          </Link>
                        </li>
                        <li>
                          <Link to="/shop?category=mens-ethnic" className="text-[#554035] hover:text-[#702B35] flex items-center justify-between py-1 transition-colors">
                            <span>Jodhpur Bandhgalas</span>
                          </Link>
                        </li>
                        <li>
                          <Link to="/shop?category=accessories" className="text-[#554035] hover:text-[#702B35] flex items-center justify-between py-1 transition-colors">
                            <span>Zardozi Potlis</span>
                          </Link>
                        </li>
                        <li>
                          <Link to="/shop?category=accessories" className="text-[#554035] hover:text-[#702B35] flex items-center justify-between py-1 transition-colors">
                            <span>Antique Zari Stoles</span>
                          </Link>
                        </li>
                        <li className="pt-2">
                          <Link to="/shop" className="inline-flex items-center text-[11px] font-semibold text-[#702B35] hover:text-[#B64A32] uppercase tracking-widest gap-1">
                            <span>Explore All 24+ Creations →</span>
                          </Link>
                        </li>
                      </ul>
                    </div>

                    {/* Column 3: Category Visual Spotlight */}
                    <div className="col-span-2 grid grid-cols-2 gap-3 bg-[#EDE1CF]/40 p-3 rounded border border-[#B08A52]/20">
                      <Link to="/shop?category=sarees" className="group block overflow-hidden rounded">
                        <div className="aspect-[4/5] overflow-hidden rounded relative">
                          <img
                            src="https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=400&q=80"
                            alt="Sarees"
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent flex flex-col justify-end p-3 text-white">
                            <span className="text-[10px] tracking-widest uppercase text-[#D4AF37]">Heirloom</span>
                            <span className="font-serif-heritage text-base font-semibold">Banarasi Silks</span>
                          </div>
                        </div>
                      </Link>

                      <Link to="/shop?category=lehengas" className="group block overflow-hidden rounded">
                        <div className="aspect-[4/5] overflow-hidden rounded relative">
                          <img
                            src="https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?auto=format&fit=crop&w=400&q=80"
                            alt="Lehengas"
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent flex flex-col justify-end p-3 text-white">
                            <span className="text-[10px] tracking-widest uppercase text-[#D4AF37]">Royal Edit</span>
                            <span className="font-serif-heritage text-base font-semibold">Zari Lehengas</span>
                          </div>
                        </div>
                      </Link>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <Link
              to="/shop?category=sarees,kurtas,lehengas,salwar-suits"
              className="text-sm tracking-[0.18em] uppercase text-[#2C221E] hover:text-[#702B35] transition-colors font-sans py-2 group relative"
            >
              Women
              <span className="absolute bottom-0 left-0 h-[2px] bg-[#B08A52] w-0 group-hover:w-full transition-all duration-300" />
            </Link>

            <Link
              to="/shop?category=mens-ethnic"
              className="text-sm tracking-[0.18em] uppercase text-[#2C221E] hover:text-[#702B35] transition-colors font-sans py-2 group relative"
            >
              Men
              <span className="absolute bottom-0 left-0 h-[2px] bg-[#B08A52] w-0 group-hover:w-full transition-all duration-300" />
            </Link>

            <Link
              to="/lookbook"
              className={`text-sm tracking-[0.18em] uppercase transition-colors font-sans py-2 relative group ${
                location.pathname === '/lookbook' ? 'text-[#702B35] font-semibold' : 'text-[#2C221E] hover:text-[#702B35]'
              }`}
            >
              Lookbook
              <span className={`absolute bottom-0 left-0 h-[2px] bg-[#B08A52] transition-all duration-300 ${
                location.pathname === '/lookbook' ? 'w-full' : 'w-0 group-hover:w-full'
              }`} />
            </Link>

            <Link
              to="/heritage"
              className={`text-sm tracking-[0.18em] uppercase transition-colors font-sans py-2 relative group ${
                location.pathname === '/heritage' ? 'text-[#702B35] font-semibold' : 'text-[#2C221E] hover:text-[#702B35]'
              }`}
            >
              Our Heritage
              <span className={`absolute bottom-0 left-0 h-[2px] bg-[#B08A52] transition-all duration-300 ${
                location.pathname === '/heritage' ? 'w-full' : 'w-0 group-hover:w-full'
              }`} />
            </Link>
          </nav>

          {/* Right Action Icons */}
          <div className="flex items-center space-x-3 sm:space-x-5">
            {/* Search Trigger */}
            <button
              onClick={openSearch}
              className="p-1.5 text-[#2C221E] hover:text-[#702B35] transition-colors focus:outline-none"
              aria-label="Search Collection"
            >
              <Search size={20} />
            </button>

            {/* Wishlist Icon */}
            <Link
              to="/wishlist"
              className="p-1.5 text-[#2C221E] hover:text-[#702B35] transition-colors relative focus:outline-none"
              aria-label="Wishlist"
            >
              <Heart size={20} className={wishlist.length > 0 ? "fill-[#702B35] text-[#702B35]" : ""} />
              {wishlist.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-[#702B35] text-[#F6F0E6] text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
                  {wishlist.length}
                </span>
              )}
            </Link>

            {/* Shopping Bag Trigger */}
            <button
              onClick={openCart}
              className="p-1.5 text-[#2C221E] hover:text-[#702B35] transition-colors relative focus:outline-none"
              aria-label="Shopping Bag"
            >
              <ShoppingBag size={20} />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-[#B08A52] text-[#2C221E] text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold shadow-sm">
                  {cartCount}
                </span>
              )}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {isMobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 top-[110px] bg-black/50 z-40" onClick={() => setIsMobileMenuOpen(false)}>
          <div 
            className="w-4/5 max-w-sm h-full bg-[#F6F0E6] p-6 shadow-2xl overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="space-y-6">
              <div className="border-b border-[#B08A52]/30 pb-4">
                <span className="text-xs uppercase tracking-[0.25em] text-[#B08A52] font-semibold">Collections</span>
                <nav className="mt-3 flex flex-col space-y-3 font-serif-heritage text-lg">
                  <Link to="/" className="text-[#2C221E] hover:text-[#702B35]">Home</Link>
                  <Link to="/shop" className="text-[#2C221E] hover:text-[#702B35]">Explore All Shop</Link>
                  <Link to="/shop?category=sarees" className="text-[#554035] pl-4 text-base">Sarees & Drapes</Link>
                  <Link to="/shop?category=kurtas" className="text-[#554035] pl-4 text-base">Kurtas & Sets</Link>
                  <Link to="/shop?category=lehengas" className="text-[#554035] pl-4 text-base">Royal Lehengas</Link>
                  <Link to="/shop?category=salwar-suits" className="text-[#554035] pl-4 text-base">Salwar Suits</Link>
                  <Link to="/shop?category=dupattas" className="text-[#554035] pl-4 text-base">Dupattas & Stoles</Link>
                  <Link to="/shop?category=mens-ethnic" className="text-[#554035] pl-4 text-base">Men's Ethnic Wear</Link>
                  <Link to="/shop?category=accessories" className="text-[#554035] pl-4 text-base">Heritage Accessories</Link>
                  <Link to="/lookbook" className="text-[#2C221E] hover:text-[#702B35]">Visual Lookbook</Link>
                  <Link to="/heritage" className="text-[#2C221E] hover:text-[#702B35]">Our Heritage & Crafts</Link>
                  <Link to="/wishlist" className="text-[#2C221E] hover:text-[#702B35] flex items-center justify-between">
                    <span>Wishlist</span>
                    <span className="text-xs bg-[#702B35] text-white px-2 py-0.5 rounded-full">{wishlist.length}</span>
                  </Link>
                </nav>
              </div>

              {/* Craft traditions in mobile menu */}
              <div>
                <span className="text-xs uppercase tracking-[0.25em] text-[#B08A52] font-semibold">Craft Traditions</span>
                <div className="grid grid-cols-2 gap-2 mt-3 text-xs text-[#554035]">
                  {CRAFT_STORIES.map(craft => (
                    <Link
                      key={craft.id}
                      to={`/shop?craft=${craft.name.toLowerCase()}`}
                      className="p-2 bg-[#EDE1CF]/50 rounded hover:bg-[#EDE1CF] transition-colors"
                    >
                      {craft.name}
                    </Link>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-[#B08A52]/30 text-xs text-[#76543D]">
                <p>Support: +91 (0) 11 4982 7200</p>
                <p className="mt-1">care@rajalakshmiheritage.com</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

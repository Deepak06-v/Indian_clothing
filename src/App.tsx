import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { StoreProvider } from './context/StoreContext';
import { AnnouncementBar } from './components/layout/AnnouncementBar';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { HomePage } from './pages/HomePage';
import { ShopPage } from './pages/ShopPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { HeritagePage } from './pages/HeritagePage';
import { LookbookPage } from './pages/LookbookPage';
import { WishlistPage } from './pages/WishlistPage';
import { CheckoutPage } from './pages/CheckoutPage';
import { CartDrawer } from './components/cart/CartDrawer';
import { SearchOverlay } from './components/common/SearchOverlay';
import { QuickViewModal } from './components/common/QuickViewModal';
import { SizeGuideModal } from './components/common/SizeGuideModal';
import { ToastContainer } from './components/common/ToastContainer';

// Scroll to top on route change
function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
  }, [pathname]);

  return null;
}

export function App() {
  return (
    <StoreProvider>
      <BrowserRouter>
        <ScrollToTop />
        <div className="flex flex-col min-h-screen bg-[#F6F0E6] text-[#2C221E] selection:bg-[#702B35] selection:text-[#F6F0E6]">
          {/* Top Announcement Bar */}
          <AnnouncementBar />

          {/* Sticky Luxury Navbar with Mega Menu */}
          <Navbar />

          {/* Main Routing Views */}
          <main className="flex-1">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/shop" element={<ShopPage />} />
              <Route path="/product/:slug" element={<ProductDetailPage />} />
              <Route path="/heritage" element={<HeritagePage />} />
              <Route path="/lookbook" element={<LookbookPage />} />
              <Route path="/wishlist" element={<WishlistPage />} />
              <Route path="/checkout" element={<CheckoutPage />} />
              {/* Fallback to home */}
              <Route path="*" element={<HomePage />} />
            </Routes>
          </main>

          {/* Heritage Indian Royal Footer */}
          <Footer />

          {/* Global Interactive Drawers & Overlays */}
          <CartDrawer />
          <SearchOverlay />
          <QuickViewModal />
          <SizeGuideModal />
          <ToastContainer />
        </div>
      </BrowserRouter>
    </StoreProvider>
  );
}

export default App;

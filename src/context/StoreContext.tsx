import React, { createContext, useContext, useState, useEffect } from 'react';
import { PRODUCTS } from '../data/products';
import type { Product } from '../data/products';

export interface CartItem {
  id: string; // unique item id: product.id + size + color
  productId: string;
  product: Product;
  selectedSize: string;
  selectedColor: { name: string; hex: string };
  quantity: number;
}

interface ToastInfo {
  id: string;
  message: string;
  type?: 'success' | 'info';
}

interface StoreContextType {
  cart: CartItem[];
  wishlist: string[]; // product IDs
  isCartOpen: boolean;
  isSearchOpen: boolean;
  quickViewProduct: Product | null;
  isSizeGuideOpen: boolean;
  toasts: ToastInfo[];
  addToCart: (product: Product, size?: string, color?: { name: string; hex: string }, qty?: number) => void;
  removeFromCart: (itemId: string) => void;
  updateQuantity: (itemId: string, newQty: number) => void;
  clearCart: () => void;
  toggleWishlist: (productId: string) => void;
  isInWishlist: (productId: string) => boolean;
  openCart: () => void;
  closeCart: () => void;
  openSearch: () => void;
  closeSearch: () => void;
  setQuickView: (product: Product | null) => void;
  setSizeGuideOpen: (open: boolean) => void;
  showToast: (message: string, type?: 'success' | 'info') => void;
  removeToast: (id: string) => void;
  cartCount: number;
  cartSubtotal: number;
}

const StoreContext = createContext<StoreContextType | undefined>(undefined);

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem('rajalaxmi_cart') || localStorage.getItem('rajalakshmi_cart') || localStorage.getItem('aangan_cart');
      return saved ? JSON.parse(saved) : [
        // Realistic initial item for client demo
        {
          id: 'p1-Free Size (6.3m with blouse)-Deep Gulabi Pink',
          productId: 'p1',
          product: PRODUCTS[0],
          selectedSize: 'Free Size (6.3m with blouse)',
          selectedColor: { name: 'Deep Gulabi Pink', hex: '#9E3D52' },
          quantity: 1
        }
      ];
    } catch {
      return [];
    }
  });

  const [wishlist, setWishlist] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('rajalaxmi_wishlist') || localStorage.getItem('rajalakshmi_wishlist') || localStorage.getItem('aangan_wishlist');
      return saved ? JSON.parse(saved) : ['p2', 'p9'];
    } catch {
      return [];
    }
  });

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [isSizeGuideOpen, setIsSizeGuideOpen] = useState(false);
  const [toasts, setToasts] = useState<ToastInfo[]>([]);

  useEffect(() => {
    try {
      localStorage.setItem('rajalaxmi_cart', JSON.stringify(cart));
    } catch (e) {
      console.error(e);
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem('rajalaxmi_wishlist', JSON.stringify(wishlist));
    } catch (e) {
      console.error(e);
    }
  }, [wishlist]);

  const showToast = (message: string, type: 'success' | 'info' = 'success') => {
    const id = Date.now().toString() + Math.random().toString();
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3500);
  };

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  const addToCart = (
    product: Product,
    size?: string,
    color?: { name: string; hex: string },
    qty = 1
  ) => {
    const chosenSize = size || product.sizes[0] || 'Standard';
    const chosenColor = color || product.colors[0] || { name: 'Natural', hex: '#B08A52' };
    const itemId = `${product.id}-${chosenSize}-${chosenColor.name}`;

    setCart((prev) => {
      const existsIndex = prev.findIndex((item) => item.id === itemId);
      if (existsIndex > -1) {
        const updated = [...prev];
        updated[existsIndex].quantity += qty;
        return updated;
      }
      return [
        ...prev,
        {
          id: itemId,
          productId: product.id,
          product,
          selectedSize: chosenSize,
          selectedColor: chosenColor,
          quantity: qty,
        },
      ];
    });

    showToast(`Added ${product.name} to Shopping Bag`);
    setIsCartOpen(true);
  };

  const removeFromCart = (itemId: string) => {
    setCart((prev) => prev.filter((item) => item.id !== itemId));
    showToast('Item removed from Bag', 'info');
  };

  const updateQuantity = (itemId: string, newQty: number) => {
    if (newQty <= 0) {
      removeFromCart(itemId);
      return;
    }
    setCart((prev) =>
      prev.map((item) => (item.id === itemId ? { ...item, quantity: newQty } : item))
    );
  };

  const clearCart = () => {
    setCart([]);
  };

  const toggleWishlist = (productId: string) => {
    setWishlist((prev) => {
      const exists = prev.includes(productId);
      const product = PRODUCTS.find((p) => p.id === productId);
      const name = product ? product.name : 'Item';
      if (exists) {
        showToast(`Removed ${name} from Wishlist`, 'info');
        return prev.filter((id) => id !== productId);
      } else {
        showToast(`Saved ${name} to Wishlist`);
        return [...prev, productId];
      }
    });
  };

  const isInWishlist = (productId: string) => wishlist.includes(productId);

  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);
  const cartSubtotal = cart.reduce((acc, item) => acc + item.product.price * item.quantity, 0);

  return (
    <StoreContext.Provider
      value={{
        cart,
        wishlist,
        isCartOpen,
        isSearchOpen,
        quickViewProduct,
        isSizeGuideOpen,
        toasts,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        toggleWishlist,
        isInWishlist,
        openCart: () => setIsCartOpen(true),
        closeCart: () => setIsCartOpen(false),
        openSearch: () => setIsSearchOpen(true),
        closeSearch: () => setIsSearchOpen(false),
        setQuickView: setQuickViewProduct,
        setSizeGuideOpen: setIsSizeGuideOpen,
        showToast,
        removeToast,
        cartCount,
        cartSubtotal,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
};

export const useStore = () => {
  const context = useContext(StoreContext);
  if (!context) {
    throw new Error('useStore must be used within a StoreProvider');
  }
  return context;
};

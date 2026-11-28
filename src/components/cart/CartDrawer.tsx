import React from 'react';
import { useNavigate } from 'react-router-dom';
import { X, Trash2, Plus, Minus, ShoppingBag, ArrowRight, ShieldCheck } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { OrnamentalDivider } from '../common/HeritageMotifs';

export const CartDrawer: React.FC = () => {
  const { isCartOpen, closeCart, cart, updateQuantity, removeFromCart, cartSubtotal } = useStore();
  const navigate = useNavigate();

  if (!isCartOpen) return null;

  const freeShippingThreshold = 2999;
  const progressPercent = Math.min(100, Math.round((cartSubtotal / freeShippingThreshold) * 100));
  const amountNeeded = freeShippingThreshold - cartSubtotal;

  const handleCheckout = () => {
    closeCart();
    navigate('/checkout');
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity" 
        onClick={closeCart} 
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-[#F6F0E6] text-[#2C221E] shadow-2xl flex flex-col border-l border-[#B08A52]/30">
          
          {/* Header */}
          <div className="p-5 border-b border-[#B08A52]/20 flex items-center justify-between bg-[#EDE1CF]/40">
            <div className="flex items-center gap-2">
              <ShoppingBag size={20} className="text-[#702B35]" />
              <h2 className="font-serif-heritage text-2xl font-bold tracking-wide text-[#702B35]">
                Your Shopping Bag
              </h2>
              <span className="text-xs bg-[#702B35] text-white px-2 py-0.5 rounded-full font-sans">
                {cart.length}
              </span>
            </div>
            <button
              onClick={closeCart}
              className="p-1.5 text-[#554035] hover:text-[#702B35] transition-colors rounded-full hover:bg-[#EDE1CF]"
              aria-label="Close Shopping Bag"
            >
              <X size={20} />
            </button>
          </div>

          {/* Complimentary Shipping Progress */}
          <div className="p-4 bg-[#EDE1CF]/70 border-b border-[#B08A52]/20 text-xs">
            {amountNeeded > 0 ? (
              <p className="text-[#554035] mb-2 font-medium">
                Add <span className="font-bold text-[#702B35]">₹{amountNeeded.toLocaleString('en-IN')}</span> more to qualify for <span className="text-[#702B35] font-semibold">Complimentary Shipping</span>
              </p>
            ) : (
              <p className="text-[#30483A] font-semibold mb-2 flex items-center gap-1.5">
                <ShieldCheck size={16} /> You've unlocked Complimentary Express Shipping!
              </p>
            )}
            <div className="w-full bg-[#E2D7C5] h-1.5 rounded-full overflow-hidden">
              <div 
                className="bg-[#702B35] h-full rounded-full transition-all duration-500" 
                style={{ width: `${progressPercent}%` }} 
              />
            </div>
          </div>

          {/* Items List */}
          <div className="flex-1 overflow-y-auto p-5 space-y-4">
            {cart.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center p-6 space-y-4">
                <div className="w-16 h-16 rounded-full bg-[#EDE1CF] flex items-center justify-center text-[#B08A52]">
                  <ShoppingBag size={28} />
                </div>
                <h3 className="font-serif-heritage text-2xl text-[#702B35]">Your Bag is Empty</h3>
                <p className="text-xs text-[#76543D] max-w-xs leading-relaxed">
                  Explore our curated Banarasi silks, delicate Chikankari suits, and heritage textiles to begin your collection.
                </p>
                <button
                  onClick={() => { closeCart(); navigate('/shop'); }}
                  className="px-6 py-2.5 bg-[#702B35] text-[#F6F0E6] text-xs uppercase tracking-widest font-semibold hover:bg-[#8A3340] transition-colors rounded-sm shadow"
                >
                  Explore Collection
                </button>
              </div>
            ) : (
              cart.map((item) => (
                <div 
                  key={item.id} 
                  className="flex gap-4 p-3 bg-white/70 border border-[#B08A52]/20 rounded shadow-sm hover:border-[#B08A52]/40 transition-colors"
                >
                  <img
                    src={item.product.primaryImage}
                    alt={item.product.name}
                    className="w-20 h-24 object-cover rounded shrink-0 border border-[#EDE1CF]"
                  />
                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex justify-between items-start">
                        <h4 className="font-serif-heritage font-semibold text-base text-[#2C221E] line-clamp-1">
                          {item.product.name}
                        </h4>
                        <button
                          onClick={() => removeFromCart(item.id)}
                          className="text-[#76543D] hover:text-[#B64A32] p-1 transition-colors"
                          title="Remove item"
                        >
                          <Trash2 size={15} />
                        </button>
                      </div>

                      <div className="text-[11px] text-[#76543D] space-y-0.5 mt-0.5">
                        <p>Size: <span className="font-medium text-[#2C221E]">{item.selectedSize}</span></p>
                        <p className="flex items-center gap-1.5">
                          Color: 
                          <span 
                            className="inline-block w-2.5 h-2.5 rounded-full border border-black/20" 
                            style={{ backgroundColor: item.selectedColor.hex }} 
                          />
                          <span className="font-medium text-[#2C221E]">{item.selectedColor.name}</span>
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between mt-2 pt-2 border-t border-[#EDE1CF]">
                      {/* Quantity Controls */}
                      <div className="flex items-center border border-[#B08A52]/40 rounded bg-[#F6F0E6]">
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="p-1 hover:bg-[#EDE1CF] text-[#554035] transition-colors"
                          aria-label="Decrease quantity"
                        >
                          <Minus size={13} />
                        </button>
                        <span className="px-2.5 text-xs font-semibold text-[#2C221E]">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="p-1 hover:bg-[#EDE1CF] text-[#554035] transition-colors"
                          aria-label="Increase quantity"
                        >
                          <Plus size={13} />
                        </button>
                      </div>

                      {/* Price */}
                      <div className="text-right">
                        <span className="font-serif-heritage text-base font-bold text-[#702B35]">
                          ₹{(item.product.price * item.quantity).toLocaleString('en-IN')}
                        </span>
                      </div>
                    </div>

                  </div>
                </div>
              ))
            )}
          </div>

          {/* Footer & Checkout Action */}
          {cart.length > 0 && (
            <div className="p-5 border-t border-[#B08A52]/30 bg-[#EDE1CF]/50 space-y-3">
              <div className="space-y-1.5 text-xs">
                <div className="flex justify-between text-[#554035]">
                  <span>Bag Subtotal</span>
                  <span className="font-semibold text-[#2C221E]">₹{cartSubtotal.toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between text-[#554035]">
                  <span>Estimated Shipping</span>
                  <span className="font-semibold text-[#30483A]">
                    {amountNeeded <= 0 ? 'COMPLIMENTARY' : '₹199'}
                  </span>
                </div>
                <div className="flex justify-between text-base font-serif-heritage font-bold text-[#702B35] pt-2 border-t border-[#B08A52]/20">
                  <span>Estimated Total</span>
                  <span>
                    ₹{(cartSubtotal + (amountNeeded <= 0 ? 0 : 199)).toLocaleString('en-IN')}
                  </span>
                </div>
              </div>

              <div className="space-y-2 pt-2">
                <button
                  onClick={handleCheckout}
                  className="w-full py-3.5 bg-[#702B35] hover:bg-[#8A3340] text-[#F6F0E6] text-xs font-semibold tracking-[0.2em] uppercase rounded-sm flex items-center justify-center gap-2 shadow-md hover:shadow-lg transition-all"
                >
                  <span>Proceed to Demo Checkout</span>
                  <ArrowRight size={15} />
                </button>

                <button
                  onClick={closeCart}
                  className="w-full py-2.5 text-xs text-[#702B35] hover:text-[#2C221E] font-medium tracking-wider uppercase transition-colors"
                >
                  Continue Browsing
                </button>
              </div>

              <p className="text-[10px] text-center text-[#76543D] pt-1">
                Frontend Demonstration • No Real Payments Processed
              </p>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};

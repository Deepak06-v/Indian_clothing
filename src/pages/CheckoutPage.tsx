import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useStore } from '../context/StoreContext';
import { OrnamentalDivider, PaisleyIcon } from '../components/common/HeritageMotifs';
import {
  ShieldCheck,
  CreditCard,
  Truck,
  CheckCircle2,
  Lock,
  ArrowLeft,
  Sparkles,
  Smartphone
} from 'lucide-react';

export const CheckoutPage: React.FC = () => {
  const { cart, cartSubtotal, clearCart } = useStore();
  const navigate = useNavigate();

  // Form states
  const [formData, setFormData] = useState({
    fullName: 'Maharaja Vikram Singh',
    email: 'vikram.singh@heritage-client.com',
    phone: '+91 98765 43210',
    address: 'Suite 402, Haveli Mansions, Civil Lines',
    city: 'Jaipur',
    state: 'Rajasthan',
    pincode: '302006',
    landmark: 'Opposite Royal Polo Grounds',
    deliveryNotes: 'Please deliver in traditional heritage cloth packaging'
  });

  const [paymentMethod, setPaymentMethod] = useState<'upi' | 'card' | 'netbanking' | 'cod'>('upi');
  const [isOrdered, setIsOrdered] = useState(false);
  const [orderId, setOrderId] = useState('');
  const [confirmedTotal, setConfirmedTotal] = useState(0);

  const freeShippingThreshold = 2999;
  const shippingFee = cartSubtotal >= freeShippingThreshold || cartSubtotal === 0 ? 0 : 199;
  const grandTotal = cartSubtotal + shippingFee;

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    const generatedId = 'RAJALAXMI-' + Math.floor(100000 + Math.random() * 900000);
    setOrderId(generatedId);
    setConfirmedTotal(grandTotal);
    setIsOrdered(true);
    clearCart();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (isOrdered) {
    return (
      <div className="bg-[#F6F0E6] min-h-screen py-16 px-4">
        <div className="max-w-2xl mx-auto bg-white border-2 border-[#B08A52] rounded-sm p-8 sm:p-12 shadow-2xl text-center relative overflow-hidden">
          
          <div className="w-16 h-16 rounded-full bg-[#702B35] text-[#D4AF37] flex items-center justify-center mx-auto mb-4 shadow">
            <CheckCircle2 size={36} />
          </div>

          <span className="text-xs uppercase tracking-[0.25em] text-[#B08A52] font-semibold">
            Order Confirmed With Honor
          </span>

          <h1 className="font-serif-heritage text-3xl sm:text-5xl font-bold text-[#2C221E] mt-2">
            Shubh Aarambh!
          </h1>

          <p className="font-serif-heritage text-lg italic text-[#702B35] mt-2">
            Your demo order #{orderId} has been graciously received.
          </p>

          <OrnamentalDivider className="my-6" />

          {/* Demo Notice Alert */}
          <div className="p-4 bg-[#EDE1CF]/60 border border-[#B08A52]/40 rounded text-xs text-[#554035] text-left space-y-1.5 my-6">
            <div className="flex items-center gap-2 font-bold text-[#702B35]">
              <Sparkles size={16} />
              <span>Frontend Demonstration Milestone</span>
            </div>
            <p>
              This is a demonstration portfolio checkout experience for the Rajalaxmi Showroom brand presentation. 
              No real monetary charge has been incurred, and no physical garments will be dispatched.
            </p>
          </div>

          {/* Order Details Summary */}
          <div className="text-left bg-[#F6F0E6] p-5 rounded border border-[#B08A52]/20 text-xs space-y-2">
            <div className="flex justify-between py-1 border-b border-[#EDE1CF]">
              <span className="text-[#76543D]">Recipient:</span>
              <span className="font-semibold text-[#2C221E]">{formData.fullName}</span>
            </div>
            <div className="flex justify-between py-1 border-b border-[#EDE1CF]">
              <span className="text-[#76543D]">Destination Address:</span>
              <span className="font-semibold text-[#2C221E] text-right max-w-xs truncate">{formData.address}, {formData.city}, {formData.state} - {formData.pincode}</span>
            </div>
            <div className="flex justify-between py-1 border-b border-[#EDE1CF]">
              <span className="text-[#76543D]">Payment Method:</span>
              <span className="font-semibold uppercase text-[#702B35]">{paymentMethod} (Simulated Demo)</span>
            </div>
            <div className="flex justify-between py-1 pt-2 font-bold text-sm text-[#702B35]">
              <span>Demonstration Amount:</span>
              <span>₹{confirmedTotal.toLocaleString('en-IN')}</span>
            </div>
          </div>

          <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              to="/shop"
              className="px-8 py-3.5 bg-[#702B35] hover:bg-[#8A3340] text-[#F6F0E6] text-xs uppercase tracking-[0.2em] font-semibold rounded-sm shadow transition-all"
            >
              Continue Exploring Shop
            </Link>
            <Link
              to="/"
              className="px-8 py-3.5 bg-[#EDE1CF] text-[#702B35] text-xs uppercase tracking-[0.2em] font-semibold rounded-sm border border-[#B08A52]/40 hover:bg-[#E2D7C5] transition-all"
            >
              Return to Homepage
            </Link>
          </div>

        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#F6F0E6] min-h-screen pb-24">
      
      {/* Header */}
      <div className="bg-[#EDE1CF]/60 border-b border-[#B08A52]/30 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <Link to="/shop" className="text-xs text-[#702B35] hover:underline flex items-center gap-1.5 font-semibold uppercase tracking-wider mb-1">
              <ArrowLeft size={14} /> Back to Atelier Shop
            </Link>
            <h1 className="font-serif-heritage text-3xl sm:text-4xl font-bold text-[#2C221E]">
              Bespoke Demo Checkout
            </h1>
          </div>

          <div className="flex items-center gap-2 text-xs text-[#30483A] bg-[#30483A]/10 px-3 py-1.5 rounded-full border border-[#30483A]/20">
            <Lock size={13} />
            <span className="font-semibold">Demonstration SSL Encrypted Checkout</span>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10">
        
        {cart.length === 0 ? (
          <div className="text-center py-20 bg-white/60 border border-[#B08A52]/30 rounded-sm p-8 max-w-lg mx-auto space-y-4">
            <h2 className="font-serif-heritage text-2xl font-bold text-[#702B35]">No Items to Checkout</h2>
            <p className="text-xs text-[#76543D]">Please select garments from our collection before proceeding to checkout.</p>
            <Link
              to="/shop"
              className="inline-block px-6 py-2.5 bg-[#702B35] text-[#F6F0E6] text-xs uppercase tracking-widest font-semibold rounded-sm"
            >
              Browse Silhouettes
            </Link>
          </div>
        ) : (
          <form onSubmit={handlePlaceOrder} className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            
            {/* Left Column: Contact, Address, Payment Methods (7 cols) */}
            <div className="lg:col-span-7 space-y-8">
              
              {/* 1. Contact Information */}
              <div className="bg-white p-6 sm:p-8 rounded-sm border border-[#B08A52]/30 shadow-xs space-y-4">
                <h3 className="font-serif-heritage text-xl font-bold text-[#702B35] flex items-center gap-2 border-b border-[#EDE1CF] pb-3">
                  <span>1. Patron Contact Details</span>
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                  <div>
                    <label className="block text-[#554035] font-semibold mb-1">Full Name *</label>
                    <input
                      type="text"
                      required
                      name="fullName"
                      value={formData.fullName}
                      onChange={handleInputChange}
                      className="w-full p-2.5 border border-[#B08A52]/40 rounded-sm focus:border-[#702B35] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[#554035] font-semibold mb-1">Email Address *</label>
                    <input
                      type="email"
                      required
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      className="w-full p-2.5 border border-[#B08A52]/40 rounded-sm focus:border-[#702B35] focus:outline-none"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-[#554035] font-semibold mb-1">Mobile Contact * (For Dispatch Updates)</label>
                    <input
                      type="tel"
                      required
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      className="w-full p-2.5 border border-[#B08A52]/40 rounded-sm focus:border-[#702B35] focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              {/* 2. Delivery Address */}
              <div className="bg-white p-6 sm:p-8 rounded-sm border border-[#B08A52]/30 shadow-xs space-y-4">
                <h3 className="font-serif-heritage text-xl font-bold text-[#702B35] flex items-center gap-2 border-b border-[#EDE1CF] pb-3">
                  <span>2. Delivery Destination</span>
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                  <div className="sm:col-span-2">
                    <label className="block text-[#554035] font-semibold mb-1">Address / Haveli / Apartment *</label>
                    <input
                      type="text"
                      required
                      name="address"
                      value={formData.address}
                      onChange={handleInputChange}
                      className="w-full p-2.5 border border-[#B08A52]/40 rounded-sm focus:border-[#702B35] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[#554035] font-semibold mb-1">City *</label>
                    <input
                      type="text"
                      required
                      name="city"
                      value={formData.city}
                      onChange={handleInputChange}
                      className="w-full p-2.5 border border-[#B08A52]/40 rounded-sm focus:border-[#702B35] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[#554035] font-semibold mb-1">State *</label>
                    <input
                      type="text"
                      required
                      name="state"
                      value={formData.state}
                      onChange={handleInputChange}
                      className="w-full p-2.5 border border-[#B08A52]/40 rounded-sm focus:border-[#702B35] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[#554035] font-semibold mb-1">Postal PIN Code *</label>
                    <input
                      type="text"
                      required
                      name="pincode"
                      value={formData.pincode}
                      onChange={handleInputChange}
                      className="w-full p-2.5 border border-[#B08A52]/40 rounded-sm focus:border-[#702B35] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[#554035] font-semibold mb-1">Landmark</label>
                    <input
                      type="text"
                      name="landmark"
                      value={formData.landmark}
                      onChange={handleInputChange}
                      className="w-full p-2.5 border border-[#B08A52]/40 rounded-sm focus:border-[#702B35] focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              {/* 3. Payment Method Simulation */}
              <div className="bg-white p-6 sm:p-8 rounded-sm border border-[#B08A52]/30 shadow-xs space-y-4">
                <h3 className="font-serif-heritage text-xl font-bold text-[#702B35] flex items-center justify-between border-b border-[#EDE1CF] pb-3">
                  <span>3. Payment Method (Demonstration)</span>
                  <span className="text-[11px] font-sans font-normal text-[#30483A]">Zero Real Charges</span>
                </h3>

                <div className="space-y-3">
                  {/* UPI */}
                  <label className={`flex items-center justify-between p-3.5 border rounded cursor-pointer transition-all ${
                    paymentMethod === 'upi' ? 'border-[#702B35] bg-[#EDE1CF]/30 ring-1 ring-[#702B35]' : 'border-[#EDE1CF] hover:border-[#B08A52]'
                  }`}>
                    <div className="flex items-center gap-3">
                      <input
                        type="radio"
                        name="payment"
                        checked={paymentMethod === 'upi'}
                        onChange={() => setPaymentMethod('upi')}
                        className="accent-[#702B35]"
                      />
                      <Smartphone size={18} className="text-[#702B35]" />
                      <div className="text-xs">
                        <span className="font-bold text-[#2C221E] block">Instant UPI (Recommended)</span>
                        <span className="text-[#76543D]">Google Pay, PhonePe, Paytm, BHIM UPI</span>
                      </div>
                    </div>
                    <span className="text-[10px] bg-[#30483A]/10 text-[#30483A] font-semibold px-2 py-0.5 rounded">Fastest</span>
                  </label>

                  {/* Cards */}
                  <label className={`flex items-center justify-between p-3.5 border rounded cursor-pointer transition-all ${
                    paymentMethod === 'card' ? 'border-[#702B35] bg-[#EDE1CF]/30 ring-1 ring-[#702B35]' : 'border-[#EDE1CF] hover:border-[#B08A52]'
                  }`}>
                    <div className="flex items-center gap-3">
                      <input
                        type="radio"
                        name="payment"
                        checked={paymentMethod === 'card'}
                        onChange={() => setPaymentMethod('card')}
                        className="accent-[#702B35]"
                      />
                      <CreditCard size={18} className="text-[#702B35]" />
                      <div className="text-xs">
                        <span className="font-bold text-[#2C221E] block">Credit / Debit Cards</span>
                        <span className="text-[#76543D]">Visa, MasterCard, RuPay, American Express</span>
                      </div>
                    </div>
                  </label>

                  {/* Cash on Delivery Demo */}
                  <label className={`flex items-center justify-between p-3.5 border rounded cursor-pointer transition-all ${
                    paymentMethod === 'cod' ? 'border-[#702B35] bg-[#EDE1CF]/30 ring-1 ring-[#702B35]' : 'border-[#EDE1CF] hover:border-[#B08A52]'
                  }`}>
                    <div className="flex items-center gap-3">
                      <input
                        type="radio"
                        name="payment"
                        checked={paymentMethod === 'cod'}
                        onChange={() => setPaymentMethod('cod')}
                        className="accent-[#702B35]"
                      />
                      <Truck size={18} className="text-[#702B35]" />
                      <div className="text-xs">
                        <span className="font-bold text-[#2C221E] block">Cash on Delivery (Demo)</span>
                        <span className="text-[#76543D]">Simulate pay-on-arrival experience</span>
                      </div>
                    </div>
                  </label>
                </div>
              </div>

            </div>

            {/* Right Column: Order Summary (5 cols) */}
            <div className="lg:col-span-5 space-y-6">
              <div className="bg-[#EDE1CF]/50 p-6 sm:p-8 rounded-sm border border-[#B08A52]/40 shadow-md space-y-5 sticky top-28">
                
                <h3 className="font-serif-heritage text-2xl font-bold text-[#702B35] border-b border-[#B08A52]/30 pb-3">
                  Atelier Order Summary
                </h3>

                {/* Items preview */}
                <div className="max-h-60 overflow-y-auto space-y-3 pr-2 divide-y divide-[#B08A52]/10">
                  {cart.map((item) => (
                    <div key={item.id} className="pt-2 flex gap-3 text-xs">
                      <img
                        src={item.product.primaryImage}
                        alt={item.product.name}
                        className="w-14 h-16 object-cover rounded border border-[#B08A52]/30 shrink-0"
                      />
                      <div className="flex-1 flex flex-col justify-between">
                        <div>
                          <h4 className="font-serif-heritage font-semibold text-sm text-[#2C221E] line-clamp-1">{item.product.name}</h4>
                          <p className="text-[#76543D] text-[11px]">{item.selectedSize} • Qty: {item.quantity}</p>
                        </div>
                        <span className="font-serif-heritage font-bold text-[#702B35]">
                          ₹{(item.product.price * item.quantity).toLocaleString('en-IN')}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Pricing Table */}
                <div className="space-y-2 border-t border-[#B08A52]/30 pt-4 text-xs text-[#554035]">
                  <div className="flex justify-between">
                    <span>Bag Total</span>
                    <span className="font-semibold text-[#2C221E]">₹{cartSubtotal.toLocaleString('en-IN')}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Express Artisanal Shipping</span>
                    <span className="font-semibold text-[#30483A]">
                      {shippingFee === 0 ? 'COMPLIMENTARY' : `₹${shippingFee}`}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>Heirloom Packaging & Insurance</span>
                    <span className="font-semibold text-[#30483A]">INCLUDED</span>
                  </div>

                  <div className="flex justify-between text-lg font-serif-heritage font-bold text-[#702B35] border-t border-[#B08A52]/30 pt-3">
                    <span>Total Amount</span>
                    <span>₹{grandTotal.toLocaleString('en-IN')}</span>
                  </div>
                </div>

                {/* Submit Action */}
                <div className="pt-2">
                  <button
                    type="submit"
                    className="w-full py-4 bg-[#702B35] hover:bg-[#8A3340] text-[#F6F0E6] text-xs uppercase tracking-[0.25em] font-semibold rounded-sm shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2"
                  >
                    <ShieldCheck size={16} />
                    <span>Place Demo Order</span>
                  </button>
                  <p className="text-[10px] text-[#76543D] text-center mt-2.5">
                    * Client Showcase Demonstration — No genuine financial transaction occurs.
                  </p>
                </div>

              </div>
            </div>

          </form>
        )}

      </div>

    </div>
  );
};

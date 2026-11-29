import React, { useState } from 'react';
import { Send, CheckCircle2, Sparkles } from 'lucide-react';
import { PaisleyIcon } from '../common/HeritageMotifs';

export const NewsletterSection: React.FC = () => {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSubmitted(true);
  };

  return (
    <section className="py-20 bg-[#EDE1CF]/60 border-t border-[#B08A52]/30 relative overflow-hidden">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        
        <div className="w-12 h-12 mx-auto rounded-full bg-[#702B35] flex items-center justify-center text-[#D4AF37] mb-4 shadow">
          <PaisleyIcon size={24} color="#D4AF37" />
        </div>

        <span className="text-xs uppercase tracking-[0.25em] text-[#702B35] font-semibold">
          The Rajalaxmi Showroom Gazette
        </span>

        <h2 className="font-serif-heritage text-3xl sm:text-5xl font-medium text-[#2C221E] mt-2">
          A Little Tradition in Your Inbox.
        </h2>

        <p className="text-sm sm:text-base text-[#76543D] mt-3 font-sans max-w-lg mx-auto">
          Discover new collections, timeless inspirations, and stories from the world of Indian craftsmanship.
        </p>

        {/* Interactive Form or Confirmation */}
        <div className="mt-8 max-w-md mx-auto">
          {submitted ? (
            <div className="p-4 bg-[#702B35] text-[#F6F0E6] rounded-sm shadow-md border border-[#B08A52] flex items-center justify-center gap-3 animate-in fade-in">
              <CheckCircle2 size={20} className="text-[#D4AF37]" />
              <div className="text-left">
                <p className="font-serif-heritage font-semibold text-base">Thank you for joining our circle!</p>
                <p className="text-[11px] text-[#EDE1CF]/80">Demo subscription registered for {email}.</p>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-2">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address..."
                className="flex-1 px-4 py-3 bg-white border border-[#B08A52]/50 rounded-sm text-sm text-[#2C221E] focus:outline-none focus:border-[#702B35] placeholder:text-[#76543D]/50"
              />
              <button
                type="submit"
                className="px-6 py-3 bg-[#702B35] hover:bg-[#8A3340] text-[#F6F0E6] text-xs uppercase tracking-[0.2em] font-semibold rounded-sm shadow hover:shadow-md transition-all flex items-center justify-center gap-2 shrink-0"
              >
                <span>Subscribe</span>
                <Send size={13} />
              </button>
            </form>
          )}
          <span className="text-[10px] text-[#76543D] block mt-3">
            Frontend demonstration • No promotional spam will be delivered.
          </span>
        </div>

      </div>
    </section>
  );
};

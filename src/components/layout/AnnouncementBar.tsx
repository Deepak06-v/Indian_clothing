import React from 'react';
import { BRAND } from '../../data/brand';
import { Sparkles } from 'lucide-react';

export const AnnouncementBar: React.FC = () => {
  return (
    <div className="bg-[#702B35] text-[#F6F0E6] text-xs font-medium py-2.5 px-4 tracking-widest text-center border-b border-[#B08A52]/30 relative z-50">
      <div className="max-w-7xl mx-auto flex items-center justify-center gap-2 sm:gap-4">
        <Sparkles size={12} className="text-[#D4AF37] shrink-0" />
        <span className="truncate uppercase font-sans">
          {BRAND.announcement}
        </span>
        <Sparkles size={12} className="text-[#D4AF37] shrink-0 hidden sm:inline" />
      </div>
    </div>
  );
};

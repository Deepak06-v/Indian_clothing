import React from 'react';
import { X, Ruler } from 'lucide-react';
import { useStore } from '../../context/StoreContext';

export const SizeGuideModal: React.FC = () => {
  const { isSizeGuideOpen, setSizeGuideOpen } = useStore();

  if (!isSizeGuideOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
      <div 
        className="relative bg-[#F6F0E6] rounded-sm shadow-2xl max-w-2xl w-full border border-[#B08A52]/40 p-6 sm:p-8 animate-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={() => setSizeGuideOpen(false)}
          className="absolute top-4 right-4 p-2 text-[#702B35] hover:bg-[#EDE1CF] rounded-full transition-colors"
          aria-label="Close Size Guide"
        >
          <X size={20} />
        </button>

        <div className="flex items-center gap-2 text-[#702B35] mb-2">
          <Ruler size={22} />
          <h2 className="font-serif-heritage text-2xl font-bold">Indian Ethnic Sizing Guide</h2>
        </div>
        <p className="text-xs text-[#76543D] mb-6">
          All dimensions are provided in inches. For custom bespoke fittings on bridal lehengas, reach out to our atelier stylists.
        </p>

        {/* Women's Kurta & Suit Chart */}
        <div className="mb-6">
          <h3 className="font-serif-heritage text-base font-semibold text-[#702B35] mb-2 border-b border-[#B08A52]/30 pb-1">
            Women's Kurtas, Anarkalis & Suits (Inches)
          </h3>
          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left border-collapse">
              <thead>
                <tr className="bg-[#EDE1CF] text-[#2C221E] uppercase tracking-wider font-semibold">
                  <th className="p-2.5 border border-[#B08A52]/20">Standard Size</th>
                  <th className="p-2.5 border border-[#B08A52]/20">Bust</th>
                  <th className="p-2.5 border border-[#B08A52]/20">Waist</th>
                  <th className="p-2.5 border border-[#B08A52]/20">Hip</th>
                  <th className="p-2.5 border border-[#B08A52]/20">Kurta Length</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#B08A52]/10">
                <tr className="hover:bg-white/60">
                  <td className="p-2.5 font-semibold text-[#702B35] border border-[#B08A52]/20">XS (34)</td>
                  <td className="p-2.5 border border-[#B08A52]/20">34"</td>
                  <td className="p-2.5 border border-[#B08A52]/20">28"</td>
                  <td className="p-2.5 border border-[#B08A52]/20">38"</td>
                  <td className="p-2.5 border border-[#B08A52]/20">44"</td>
                </tr>
                <tr className="hover:bg-white/60">
                  <td className="p-2.5 font-semibold text-[#702B35] border border-[#B08A52]/20">S (36)</td>
                  <td className="p-2.5 border border-[#B08A52]/20">36"</td>
                  <td className="p-2.5 border border-[#B08A52]/20">30"</td>
                  <td className="p-2.5 border border-[#B08A52]/20">40"</td>
                  <td className="p-2.5 border border-[#B08A52]/20">44"</td>
                </tr>
                <tr className="hover:bg-white/60">
                  <td className="p-2.5 font-semibold text-[#702B35] border border-[#B08A52]/20">M (38)</td>
                  <td className="p-2.5 border border-[#B08A52]/20">38"</td>
                  <td className="p-2.5 border border-[#B08A52]/20">32"</td>
                  <td className="p-2.5 border border-[#B08A52]/20">42"</td>
                  <td className="p-2.5 border border-[#B08A52]/20">45"</td>
                </tr>
                <tr className="hover:bg-white/60">
                  <td className="p-2.5 font-semibold text-[#702B35] border border-[#B08A52]/20">L (40)</td>
                  <td className="p-2.5 border border-[#B08A52]/20">40"</td>
                  <td className="p-2.5 border border-[#B08A52]/20">34"</td>
                  <td className="p-2.5 border border-[#B08A52]/20">44"</td>
                  <td className="p-2.5 border border-[#B08A52]/20">45"</td>
                </tr>
                <tr className="hover:bg-white/60">
                  <td className="p-2.5 font-semibold text-[#702B35] border border-[#B08A52]/20">XL (42)</td>
                  <td className="p-2.5 border border-[#B08A52]/20">42"</td>
                  <td className="p-2.5 border border-[#B08A52]/20">36"</td>
                  <td className="p-2.5 border border-[#B08A52]/20">46"</td>
                  <td className="p-2.5 border border-[#B08A52]/20">46"</td>
                </tr>
                <tr className="hover:bg-white/60">
                  <td className="p-2.5 font-semibold text-[#702B35] border border-[#B08A52]/20">XXL (44)</td>
                  <td className="p-2.5 border border-[#B08A52]/20">44"</td>
                  <td className="p-2.5 border border-[#B08A52]/20">38"</td>
                  <td className="p-2.5 border border-[#B08A52]/20">48"</td>
                  <td className="p-2.5 border border-[#B08A52]/20">46"</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Men's Ethnic Chart */}
        <div>
          <h3 className="font-serif-heritage text-base font-semibold text-[#702B35] mb-2 border-b border-[#B08A52]/30 pb-1">
            Men's Kurtas & Bandhgalas (Inches)
          </h3>
          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left border-collapse">
              <thead>
                <tr className="bg-[#EDE1CF] text-[#2C221E] uppercase tracking-wider font-semibold">
                  <th className="p-2.5 border border-[#B08A52]/20">Chest Size</th>
                  <th className="p-2.5 border border-[#B08A52]/20">Garment Chest</th>
                  <th className="p-2.5 border border-[#B08A52]/20">Shoulder</th>
                  <th className="p-2.5 border border-[#B08A52]/20">Kurta Length</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#B08A52]/10">
                <tr className="hover:bg-white/60">
                  <td className="p-2.5 font-semibold text-[#702B35] border border-[#B08A52]/20">38 (S)</td>
                  <td className="p-2.5 border border-[#B08A52]/20">42"</td>
                  <td className="p-2.5 border border-[#B08A52]/20">17.5"</td>
                  <td className="p-2.5 border border-[#B08A52]/20">42"</td>
                </tr>
                <tr className="hover:bg-white/60">
                  <td className="p-2.5 font-semibold text-[#702B35] border border-[#B08A52]/20">40 (M)</td>
                  <td className="p-2.5 border border-[#B08A52]/20">44"</td>
                  <td className="p-2.5 border border-[#B08A52]/20">18"</td>
                  <td className="p-2.5 border border-[#B08A52]/20">43"</td>
                </tr>
                <tr className="hover:bg-white/60">
                  <td className="p-2.5 font-semibold text-[#702B35] border border-[#B08A52]/20">42 (L)</td>
                  <td className="p-2.5 border border-[#B08A52]/20">46"</td>
                  <td className="p-2.5 border border-[#B08A52]/20">18.5"</td>
                  <td className="p-2.5 border border-[#B08A52]/20">44"</td>
                </tr>
                <tr className="hover:bg-white/60">
                  <td className="p-2.5 font-semibold text-[#702B35] border border-[#B08A52]/20">44 (XL)</td>
                  <td className="p-2.5 border border-[#B08A52]/20">48"</td>
                  <td className="p-2.5 border border-[#B08A52]/20">19"</td>
                  <td className="p-2.5 border border-[#B08A52]/20">45"</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div className="mt-6 pt-4 border-t border-[#B08A52]/20 flex justify-end">
          <button
            onClick={() => setSizeGuideOpen(false)}
            className="px-5 py-2 bg-[#702B35] text-[#F6F0E6] text-xs uppercase tracking-widest font-semibold rounded-sm hover:bg-[#8A3340] transition-colors"
          >
            Understood
          </button>
        </div>
      </div>
    </div>
  );
};

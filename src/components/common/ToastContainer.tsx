import React from 'react';
import { useStore } from '../../context/StoreContext';
import { CheckCircle2, Info, X } from 'lucide-react';

export const ToastContainer: React.FC = () => {
  const { toasts, removeToast } = useStore();

  if (toasts.length === 0) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col space-y-2 pointer-events-none">
      {toasts.map((t) => (
        <div
          key={t.id}
          className="pointer-events-auto flex items-center gap-3 px-4 py-3 bg-[#4E1B24] text-[#F6F0E6] border border-[#B08A52] rounded shadow-xl text-xs font-sans tracking-wide animate-in slide-in-from-bottom-2 duration-200 min-w-[280px]"
        >
          {t.type === 'info' ? (
            <Info size={16} className="text-[#D4AF37] shrink-0" />
          ) : (
            <CheckCircle2 size={16} className="text-[#D4AF37] shrink-0" />
          )}
          <span className="flex-1 font-medium">{t.message}</span>
          <button
            onClick={() => removeToast(t.id)}
            className="text-[#EDE1CF]/60 hover:text-[#EDE1CF] p-0.5"
          >
            <X size={14} />
          </button>
        </div>
      ))}
    </div>
  );
};

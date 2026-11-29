import React from 'react';

// Central ornamental divider with lotus medallion
export const OrnamentalDivider: React.FC<{ className?: string; color?: string }> = ({
  className = "my-8",
  color = "#B08A52"
}) => {
  return (
    <div className={`flex items-center justify-center gap-4 ${className}`}>
      <div className="h-[1px] flex-1 max-w-[120px] bg-gradient-to-r from-transparent to-[#B08A52]/60" />
      <svg width="28" height="28" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" className="shrink-0 text-[#B08A52]">
        <path d="M20 5C21.5 12 28 18.5 35 20C28 21.5 21.5 28 20 35C18.5 28 12 21.5 5 20C12 18.5 18.5 12 20 5Z" fill={color} fillOpacity="0.85" />
        <circle cx="20" cy="20" r="3" fill="#F6F0E6" />
        <circle cx="20" cy="8" r="1.5" fill={color} />
        <circle cx="20" cy="32" r="1.5" fill={color} />
        <circle cx="8" cy="20" r="1.5" fill={color} />
        <circle cx="32" cy="20" r="1.5" fill={color} />
      </svg>
      <div className="h-[1px] flex-1 max-w-[120px] bg-gradient-to-l from-transparent to-[#B08A52]/60" />
    </div>
  );
};

// Royal Indian Paisley Motif (Kalka)
export const PaisleyIcon: React.FC<{ className?: string; size?: number; color?: string }> = ({
  className = "",
  size = 24,
  color = "#B08A52"
}) => {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      <path
        d="M32 6C20 6 12 18 12 30C12 44 24 56 36 56C48 56 54 44 54 36C54 26 44 22 44 14C44 9 40 6 32 6Z"
        stroke={color}
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <path
        d="M32 16C26 16 20 22 20 30C20 38 27 46 34 46C41 46 45 38 45 34C45 28 38 24 38 18"
        stroke={color}
        strokeWidth="1.5"
        strokeDasharray="2 2"
      />
      <circle cx="33" cy="32" r="4" fill={color} fillOpacity="0.7" />
    </svg>
  );
};

// Indian Traditional Lotus / Floral motif
export const LotusMotif: React.FC<{ className?: string; size?: number; color?: string }> = ({
  className = "",
  size = 32,
  color = "#B08A52"
}) => {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      <path d="M24 6C24 6 20 18 20 28C20 34 24 38 24 38C24 38 28 34 28 28C28 18 24 6 24 6Z" fill={color} fillOpacity="0.8" />
      <path d="M24 16C18 20 10 26 10 32C10 38 16 40 20 38C18 34 18 28 24 24" fill={color} fillOpacity="0.5" />
      <path d="M24 16C30 20 38 26 38 32C38 38 32 40 28 38C30 34 30 28 24 24" fill={color} fillOpacity="0.5" />
      <path d="M12 40C20 42 28 42 36 40" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
};

// Corner flourish for luxury card or container borders
export const HeritageCornerFlourish: React.FC<{ className?: string; position?: 'tl' | 'tr' | 'bl' | 'br'; color?: string }> = ({
  className = "",
  position = 'tl',
  color = "#B08A52"
}) => {
  const rotation = {
    tl: '',
    tr: 'rotate-90',
    br: 'rotate-180',
    bl: '-rotate-90'
  }[position];

  return (
    <svg width="24" height="24" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" className={`${rotation} ${className}`}>
      <path d="M2 30V10C2 5.58172 5.58172 2 10 2H30" stroke={color} strokeWidth="1.5" />
      <path d="M6 30V14C6 9.58172 9.58172 6 14 6H30" stroke={color} strokeWidth="0.75" strokeOpacity="0.6" />
      <circle cx="12" cy="12" r="2.5" fill={color} />
    </svg>
  );
};

// Royal Arch Top outline SVG for framing images
export const JharokhaArchFrame: React.FC<{ className?: string }> = ({ className = "" }) => {
  return (
    <svg viewBox="0 0 300 400" fill="none" xmlns="http://www.w3.org/2000/svg" className={`w-full h-full pointer-events-none ${className}`}>
      <path
        d="M10 390 V140 C10 80, 70 30, 150 10 C230 30, 290 80, 290 140 V390"
        stroke="#B08A52"
        strokeWidth="2"
        strokeOpacity="0.6"
      />
      <circle cx="150" cy="10" r="4" fill="#B08A52" />
    </svg>
  );
};

// Brand Logo component: Rajalaxmi Showroom
export const BrandLogo: React.FC<{ size?: 'sm' | 'md' | 'lg'; light?: boolean }> = ({
  size = 'md',
  light = false
}) => {
  const sizeClasses = {
    sm: 'text-base sm:text-lg tracking-[0.12em]',
    md: 'text-lg sm:text-xl lg:text-2xl tracking-[0.14em]',
    lg: 'text-2xl sm:text-3xl lg:text-4xl tracking-[0.16em]'
  }[size];

  const textColor = light ? 'text-[#F6F0E6]' : 'text-[#702B35]';
  const subColor = light ? 'text-[#EDE1CF]/80' : 'text-[#76543D]';
  const motifColor = light ? '#D4AF37' : '#B08A52';

  return (
    <div className="flex flex-col items-center select-none text-center group cursor-pointer">
      <div className="flex items-center gap-2">
        <svg width="18" height="18" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M18 2C19 10 26 17 34 18C26 19 19 26 18 34C17 26 10 19 2 18C10 17 17 10 18 2Z" fill={motifColor} />
          <circle cx="18" cy="18" r="3" fill={light ? '#702B35' : '#F6F0E6'} />
        </svg>
        <span className={`font-serif-heritage font-semibold uppercase ${textColor} ${sizeClasses}`}>
          RAJALAXMI SHOWROOM
        </span>
        <svg width="18" height="18" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M18 2C19 10 26 17 34 18C26 19 19 26 18 34C17 26 10 19 2 18C10 17 17 10 18 2Z" fill={motifColor} />
          <circle cx="18" cy="18" r="3" fill={light ? '#702B35' : '#F6F0E6'} />
        </svg>
      </div>
      <span className={`text-[9px] uppercase tracking-[0.35em] font-sans font-medium mt-0.5 ${subColor}`}>
        Rooted in Tradition • Woven for Today
      </span>
    </div>
  );
};

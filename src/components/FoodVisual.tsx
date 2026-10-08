import React, { useState, useEffect } from 'react';

interface FoodVisualProps {
  type: 'pasta' | 'sauce' | 'pesto' | 'dip' | 'beans' | 'tomatoes' | 'antipasto' | 'pickles' | 'olives' | 'oil' | 'pantry' | 'bulk';
  imageSrc?: string;
  title?: string;
  className?: string;
  aspect?: '16:9' | '4:3' | '1:1' | '3:4';
  priority?: boolean;
}

const DEFAULT_IMAGE_MAP: Record<FoodVisualProps['type'], string> = {
  pasta: '/images/fresh_tortellini.jpg',
  sauce: '/images/napolitana_sauce.jpg',
  pesto: '/images/basil_pesto.jpg',
  dip: '/images/mediterranean_hummus.jpg',
  beans: '/images/cannellini_beans.jpg',
  tomatoes: '/images/vine_tomatoes.jpg',
  antipasto: '/images/antipasto_board.jpg',
  pickles: '/images/french_cornichons.jpg',
  olives: '/images/kalamata_olives.jpg',
  oil: '/images/olive_oil_balsamic.jpg',
  pantry: '/images/rustic_focaccia.jpg',
  bulk: '/images/culinary_facility.jpg'
};

export const FoodVisual: React.FC<FoodVisualProps> = ({
  type,
  imageSrc,
  title,
  className = '',
  aspect = '4:3'
}) => {
  const [imgError, setImgError] = useState(false);
  const targetSrc = imageSrc || DEFAULT_IMAGE_MAP[type];

  useEffect(() => {
    setImgError(false);
  }, [targetSrc]);

  const aspectClass =
    aspect === '16:9'
      ? 'aspect-[16/9]'
      : aspect === '1:1'
      ? 'aspect-square'
      : aspect === '3:4'
      ? 'aspect-[3/4]'
      : 'aspect-[4/3]';

  return (
    <div
      className={`relative overflow-hidden select-none bg-[#EDE5D6] flex items-center justify-center ${aspectClass} ${className}`}
      role="img"
      aria-label={title || `Delmaine Foods ${type} visual`}
    >
      {/* If real photo is available and no load error, render real photography */}
      {targetSrc && !imgError ? (
        <div className="relative w-full h-full overflow-hidden group">
          <img
            src={targetSrc}
            alt={title || `Delmaine Foods ${type}`}
            onError={() => setImgError(true)}
            className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
            loading="lazy"
          />
          {/* Subtle contrast scrim for editorial legibility */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/10 pointer-events-none" />

          {/* Decorative Mediterranean Subtle Stamp */}
          <div className="absolute top-3 left-3 bg-[#252721]/75 backdrop-blur-xs text-[#FAF6EE] text-[10px] tracking-widest uppercase font-semibold px-2 py-0.5 rounded-sm flex items-center gap-1.5 z-10">
            <span className="w-1.5 h-1.5 rounded-full bg-[#C94F3D]" />
            <span>Delmaine · Est. 1980 NZ</span>
          </div>
        </div>
      ) : (
        /* Fallback: Custom Hand-Crafted Mediterranean SVG Artwork */
        <>
          <div className="absolute inset-0 bg-gradient-to-br from-[#FAF5EC] via-[#EFE7D8] to-[#E3D7C1] opacity-90" />
          <div className="absolute top-3 left-3 text-[10px] tracking-widest uppercase font-semibold text-[#596746]/80 flex items-center gap-1.5 z-10">
            <span className="w-1.5 h-1.5 rounded-full bg-[#C94F3D]" />
            <span>Delmaine · NZ Fine Foods</span>
          </div>

          <div className="relative z-10 w-full h-full flex items-center justify-center p-6">
            {type === 'pasta' && (
              <svg viewBox="0 0 400 300" className="w-full h-full max-h-56 filter drop-shadow-md" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="80" cy="90" r="2" fill="#FAF5EC" opacity="0.8" />
                <circle cx="320" cy="180" r="2.5" fill="#FAF5EC" opacity="0.8" />
                <circle cx="210" cy="50" r="1.5" fill="#FAF5EC" opacity="0.8" />
                <g transform="translate(140, 100)">
                  <path d="M 0 50 C -40 20 -40 -30 0 -40 C 40 -30 40 20 0 50 Z" fill="#F4D06F" stroke="#DFB245" strokeWidth="3" />
                  <path d="M -15 0 C -5 -25 5 -25 15 0 C 25 25 -25 25 -15 0 Z" fill="#E8BD4B" />
                  <path d="M -25 35 C 0 55 25 35 0 20 Z" fill="#F8DE8A" />
                  <circle cx="0" cy="-5" r="4" fill="#596746" opacity="0.4" />
                </g>
                <g transform="translate(80, 150) rotate(-25)">
                  <path d="M 0 40 C -30 15 -30 -25 0 -35 C 30 -25 30 15 0 40 Z" fill="#F4D06F" stroke="#DFB245" strokeWidth="2.5" />
                  <path d="M -12 0 C -4 -20 4 -20 12 0 C 20 20 -20 20 -12 0 Z" fill="#E8BD4B" />
                </g>
                <g transform="translate(260, 140) rotate(15)">
                  <rect x="-45" y="-45" width="90" height="90" rx="8" fill="#F7DC87" stroke="#DFB245" strokeWidth="2.5" />
                  <rect x="-30" y="-30" width="60" height="60" rx="14" fill="#EDC659" />
                </g>
                <path d="M 190 200 C 170 230 140 220 130 200 C 120 180 160 170 190 200 Z" fill="#596746" />
                <path d="M 230 190 C 260 210 270 230 250 240 C 230 250 215 220 230 190 Z" fill="#677952" />
              </svg>
            )}

            {type === 'sauce' && (
              <svg viewBox="0 0 400 300" className="w-full h-full max-h-56 filter drop-shadow-md" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="200" cy="150" r="95" fill="#A8523A" stroke="#7E3A28" strokeWidth="6" />
                <circle cx="200" cy="150" r="88" fill="#C94F3D" />
                <path d="M 160 130 Q 185 110 220 135 T 235 170 Q 190 195 160 165 Z" fill="#B33E2E" />
                <circle cx="185" cy="165" r="8" fill="#E7C85A" opacity="0.6" />
                <g transform="translate(200, 145)">
                  <path d="M 0 0 C -25 -20 -30 -40 -10 -50 C 10 -40 25 -20 0 0 Z" fill="#596746" />
                  <path d="M 0 0 C 20 -15 35 5 25 25 C 10 30 -5 15 0 0 Z" fill="#6B7B55" />
                </g>
              </svg>
            )}

            {(type !== 'pasta' && type !== 'sauce') && (
              <svg viewBox="0 0 400 300" className="w-full h-full max-h-56 filter drop-shadow-md" fill="none" xmlns="http://www.w3.org/2000/svg">
                <ellipse cx="200" cy="170" rx="110" ry="50" fill="#E8DEC8" stroke="#BFB094" strokeWidth="5" />
                <ellipse cx="200" cy="160" rx="98" ry="40" fill="#B96C4C" />
                <path d="M 160 155 Q 200 170 240 150" stroke="#DFB245" strokeWidth="6" strokeLinecap="round" opacity="0.7" />
              </svg>
            )}
          </div>
        </>
      )}

      {/* Editorial Title Ribbon if specified */}
      {title && (
        <div className="absolute bottom-3 inset-x-3 bg-white/95 backdrop-blur-xs py-2 px-3 rounded border border-black/10 text-center z-20 shadow-xs">
          <p className="text-xs font-semibold text-[#252721] truncate font-editorial">{title}</p>
        </div>
      )}
    </div>
  );
};

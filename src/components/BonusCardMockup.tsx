import React from 'react';
import { BonusItem } from '../types';

interface BonusCardMockupProps {
  bonus: BonusItem;
  index: number;
}

export const BonusCardMockup: React.FC<BonusCardMockupProps> = ({ bonus, index }) => {
  const cleanTitle = bonus.title.replace(/^BÔNUS\s*\d+:\s*/i, '').trim();

  return (
    <div 
      id={`bonus-card-mockup-${index}`}
      className="bg-[#fff8ee] border-2 border-[#faebdc] hover:border-emerald-500/40 rounded-3xl p-4 sm:p-5 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between items-center text-center group"
    >
      
      {/* 3D Book Cover Image Container */}
      <div className="bg-white rounded-2xl p-3 sm:p-4 w-full shadow-sm border border-[#f5e6d6] flex items-center justify-center min-h-[220px] sm:min-h-[260px] mb-3 overflow-hidden group-hover:bg-amber-50/20 transition-colors">
        {bonus.coverImage ? (
          <img 
            src={bonus.coverImage} 
            alt={`Livro ${cleanTitle}`}
            loading="lazy"
            decoding="async"
            referrerPolicy="no-referrer"
            className="w-full max-h-[210px] sm:max-h-[240px] object-contain drop-shadow-xl transform group-hover:scale-105 group-hover:-rotate-1 transition-all duration-300"
          />
        ) : (
          <div className="w-full h-48 bg-emerald-700 rounded-lg flex items-center justify-center text-white font-bold">
            {cleanTitle}
          </div>
        )}
      </div>

      {/* Title with Gift Icon */}
      <h3 className="font-extrabold text-slate-900 text-sm sm:text-base leading-tight mt-1 flex items-center justify-center gap-1.5 px-1">
        <span className="text-red-500 text-base sm:text-lg">🎁</span>
        <span>{cleanTitle}</span>
      </h3>

      {/* Description */}
      <p className="text-slate-600 text-xs leading-relaxed mt-2 mb-4 line-clamp-3 px-1 text-center">
        {bonus.description}
      </p>

      {/* Price tag with crossed out value and green GRÁTIS pill */}
      <div className="w-full pt-2.5 border-t border-[#faebdc] flex items-center justify-center gap-2 mt-auto">
        <span className="text-slate-500 font-medium text-xs sm:text-sm line-through">
          De R$ {bonus.originalPrice.toFixed(2).replace('.', ',')}
        </span>
        <span className="bg-[#009b4d] text-white font-black text-[11px] sm:text-xs px-3.5 py-0.5 rounded-full uppercase tracking-wider shadow-sm">
          GRÁTIS
        </span>
      </div>

    </div>
  );
};

import React, { useState, useRef, useEffect, TouchEvent } from 'react';
import { ChevronLeft, ChevronRight, ZoomIn, X } from 'lucide-react';
import SmartImage from './SmartImage';
import { getFastCdnImageUrl } from '../utils/imageOptimizer';

export function parseUrlAndEmoji(imgStr: string) {
  if (!imgStr) return { baseUrl: '', emoji: '', x: 50, y: 20, size: 60 };
  const parts = imgStr.split('#');
  const baseUrl = parts[0];
  const hash = parts[1] || '';
  
  const params = new URLSearchParams(hash);
  const emoji = params.get('emoji') || '';
  const x = parseFloat(params.get('x') || '50');
  const y = parseFloat(params.get('y') || '20');
  const size = parseFloat(params.get('size') || '60');
  
  return {
    baseUrl,
    emoji,
    x,
    y,
    size
  };
}

export function stringifyUrlAndEmoji(baseUrl: string, emoji: string, x: number, y: number, size: number) {
  if (!emoji) return baseUrl;
  return `${baseUrl}#emoji=${encodeURIComponent(emoji)}&x=${x}&y=${y}&size=${size}`;
}

interface ConfiraResultadosCarouselProps {
  id: string;
  images: string[];
  onChange?: (updatedImages: string[]) => void;
}

export const ConfiraResultadosCarousel = React.memo(function ConfiraResultadosCarousel({
  id,
  images = [],
  onChange
}: ConfiraResultadosCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [zoomImage, setZoomImage] = useState<string | null>(null);
  
  // Touch swipe handling
  const touchStartX = useRef<number | null>(null);
  const touchEndX = useRef<number | null>(null);

  // 🚀 Proactive background preload of ALL carousel images on mount (both fast WebP CDN and raw URL)
  useEffect(() => {
    if (images && images.length > 0) {
      images.forEach((imgUrl) => {
        const { baseUrl } = parseUrlAndEmoji(imgUrl);
        if (baseUrl) {
          const fastUrl = getFastCdnImageUrl(baseUrl, 640);
          const img1 = new Image();
          img1.src = fastUrl;
          const img2 = new Image();
          img2.src = baseUrl;
        }
      });
    }
  }, [images]);

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  const handleTouchStart = (e: TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchMove = (e: TouchEvent) => {
    touchEndX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = () => {
    if (!touchStartX.current || !touchEndX.current) return;
    const diff = touchStartX.current - touchEndX.current;
    
    // Threshold for swipe detection (40px)
    if (diff > 40) {
      nextSlide();
    } else if (diff < -40) {
      prevSlide();
    }
    touchStartX.current = null;
    touchEndX.current = null;
  };

  // Get visible slots around active index: 3 for desktop, 2 for tablet, 1 for mobile
  const getVisibleSlots = () => {
    if (images.length === 0) return [];
    const count = Math.min(images.length, 3);
    const slots = [];
    for (let i = 0; i < count; i++) {
      const idx = (currentIndex + i) % images.length;
      slots.push({
        url: images[idx],
        originalIndex: idx,
        isSecondary: i > 0,
        isTertiary: i > 1
      });
    }
    return slots;
  };

  const visibleSlots = getVisibleSlots();

  return (
    <div id={`results-carousel-container-${id}`} className="w-full relative">
      
      {/* 🚀 Dynamic Multiple-Slot Side-by-Side Viewport */}
      <div className="relative max-w-6xl mx-auto px-2 sm:px-4 md:px-12 group">
        {/* Navigation Wrapper Grid with Side Arrows */}
        <div className="relative flex items-center justify-between gap-1.5 sm:gap-2 md:gap-4 select-none">
          
          {/* Left Arrow Button */}
          <button
            onClick={prevSlide}
            className="flex-shrink-0 w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 rounded-full bg-slate-900 hover:bg-purple-600 text-white border border-slate-800 hover:border-purple-500 transition-all flex items-center justify-center shadow-xl active:scale-90 z-20"
            aria-label="Resultado anterior"
          >
            <ChevronLeft className="w-4 h-4 sm:w-6 sm:h-6" />
          </button>

          {/* Slots container row */}
          <div 
            className="flex-grow grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 sm:gap-4 md:gap-6 bg-slate-900/60 p-2 sm:p-3 rounded-2.5xl sm:rounded-3xl border border-slate-800 backdrop-blur-md"
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
          >
            {visibleSlots.map((slot) => {
              const { baseUrl, emoji, x, y, size } = parseUrlAndEmoji(slot.url);
              return (
                <div 
                  key={`${slot.originalIndex}-${currentIndex}`}
                  className={`relative aspect-[3/4.5] bg-slate-950 rounded-2xl border border-slate-800 shadow-xl overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:border-purple-500/50 cursor-zoom-in group/img ${
                    slot.isSecondary ? 'hidden sm:block' : ''
                  } ${
                    slot.isTertiary ? 'hidden md:block' : ''
                  }`}
                  onClick={() => setZoomImage(slot.url)}
                >
                  {/* Smart Image Loader with CDN Acceleration */}
                  <SmartImage
                    src={baseUrl}
                    alt={`Resultado do Aluno ${slot.originalIndex + 1}`}
                    eager={true}
                    containerClassName="w-full h-full bg-slate-950"
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-103"
                  />
                  
                  {/* Floating Face-Covering Emoji */}
                  {emoji && (
                    <div 
                      className="absolute select-none pointer-events-none flex items-center justify-center font-bold text-center z-10 drop-shadow-md animate-pulse"
                      style={{
                        left: `${x}%`,
                        top: `${y}%`,
                        fontSize: `${size}px`,
                        transform: 'translate(-50%, -50%)',
                        lineHeight: 1,
                      }}
                    >
                      {emoji}
                    </div>
                  )}
                  
                  {/* Visual Overlay Cover */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/10 pointer-events-none z-5" />
                  
                  {/* Small indicator inside slot card */}
                  <span className="absolute left-2.5 sm:left-3 bottom-2.5 sm:bottom-3 bg-purple-600/95 border border-purple-500/40 text-white font-extrabold text-[9px] uppercase px-2 py-0.5 rounded-md tracking-wider z-10 shadow-md">
                    Caso {slot.originalIndex + 1}
                  </span>

                  {/* Micro zoom prompt */}
                  <span className="absolute right-2.5 sm:right-3 bottom-2.5 sm:bottom-3 bg-slate-950/90 px-2 py-0.5 rounded-md text-[9px] text-slate-300 group-hover/img:text-white transition-colors duration-150 flex items-center gap-0.5 border border-slate-800 z-10">
                    <ZoomIn className="w-3 h-3" /> Ampliar
                  </span>
                </div>
              );
            })}
          </div>

          {/* Right Arrow Button */}
          <button
            onClick={nextSlide}
            className="flex-shrink-0 w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 rounded-full bg-slate-900 hover:bg-purple-600 text-white border border-slate-800 hover:border-purple-500 transition-all flex items-center justify-center shadow-xl active:scale-90 z-20"
            aria-label="Próximo resultado"
          >
            <ChevronRight className="w-4 h-4 sm:w-6 sm:h-6" />
          </button>

        </div>

        {/* Carousel indicators showing progress count */}
        <div className="flex items-center justify-center gap-2 mt-4 sm:mt-6">
          {images.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentIndex(idx)}
              className={`h-2 transition-all rounded-full ${currentIndex === idx ? 'w-6 bg-purple-500 shadow-sm shadow-purple-500/50' : 'w-2 bg-slate-700 hover:bg-slate-600'}`}
              aria-label={`Ir para resultado ${idx + 1}`}
            />
          ))}
        </div>
      </div>

      {/* 🔍 CUSTOM LIGHTBOX WINDOW (ZOOM POPUP) */}
      {zoomImage && (() => {
        const { baseUrl, emoji, x, y, size } = parseUrlAndEmoji(zoomImage);
        return (
          <div 
            className="fixed inset-0 bg-black/95 z-55 flex items-center justify-center p-4 cursor-zoom-out animate-fadeIn transition-all"
            onClick={() => setZoomImage(null)}
          >
            {/* Close button */}
            <button 
              onClick={() => setZoomImage(null)}
              className="absolute top-4 right-4 p-2.5 rounded-full bg-slate-900 border border-slate-800 text-white hover:text-red-400 transition-colors shadow-2xl hover:scale-105"
            >
              <X className="w-5.5 h-5.5" />
            </button>
            
            <div className="max-w-4xl max-h-[90vh] w-full h-full flex flex-col justify-center items-center relative" onClick={(e) => e.stopPropagation()}>
              <div className="relative max-w-full max-h-[80vh] flex items-center justify-center">
                <SmartImage 
                  src={baseUrl} 
                  alt="Resultado do Aluno em Alta Resolução" 
                  eager={true}
                  className="max-w-full max-h-full object-contain rounded-lg shadow-2xl border border-white/5 bg-slate-950" 
                />
                
                {/* Scaled/Responsive zooming emoji overlay */}
                {emoji && (
                  <div 
                    className="absolute select-none pointer-events-none flex items-center justify-center font-bold text-center z-10 drop-shadow-md animate-pulse"
                    style={{
                      left: `${x}%`,
                      top: `${y}%`,
                      fontSize: `${size * 1.5}px`,
                      transform: 'translate(-50%, -50%)',
                      lineHeight: 1,
                    }}
                  >
                    {emoji}
                  </div>
                )}
              </div>
              <p className="text-slate-400 text-xs font-mono tracking-wider mt-3 bg-slate-950/60 px-4 py-1.5 rounded-full border border-slate-800/80 backdrop-blur-sm">
                ℹ️ Toque ou clique fora para fechar o zoom
              </p>
            </div>
          </div>
        );
      })()}

    </div>
  );
});

export default ConfiraResultadosCarousel;

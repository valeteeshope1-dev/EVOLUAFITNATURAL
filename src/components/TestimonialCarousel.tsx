import React, { useRef, useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';

interface TestimonialItem {
  id: string;
  name: string;
  age: number;
  weightLost: string;
  imageUrl: string;
  body: string;
}

interface TestimonialCarouselProps {
  testimonials: TestimonialItem[];
}

export const TestimonialCarousel = React.memo(function TestimonialCarousel({ testimonials }: TestimonialCarouselProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeIdx, setActiveIdx] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);

  // Monitor the scroll position to update active index indicator dots dynamically
  const handleScroll = () => {
    if (!containerRef.current) return;
    const { scrollLeft, clientWidth } = containerRef.current;
    if (clientWidth === 0) return;
    const index = Math.round(scrollLeft / clientWidth);
    setActiveIdx(index);
  };

  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    setIsDragging(true);
    setStartX(e.pageX - containerRef.current.offsetLeft);
    setScrollLeft(containerRef.current.scrollLeft);
  };

  const handleMouseLeave = () => {
    setIsDragging(false);
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isDragging || !containerRef.current) return;
    e.preventDefault();
    const x = e.pageX - containerRef.current.offsetLeft;
    const walk = (x - startX) * 1.5; // scroll speed multiplier
    containerRef.current.scrollLeft = scrollLeft - walk;
  };

  const slideTo = (index: number) => {
    if (!containerRef.current) return;
    const clientWidth = containerRef.current.clientWidth;
    containerRef.current.scrollTo({
      left: index * clientWidth,
      behavior: 'smooth',
    });
    setActiveIdx(index);
  };

  const handlePrev = () => {
    const nextIdx = activeIdx > 0 ? activeIdx - 1 : testimonials.length - 1;
    slideTo(nextIdx);
  };

  const handleNext = () => {
    const nextIdx = activeIdx < testimonials.length - 1 ? activeIdx + 1 : 0;
    slideTo(nextIdx);
  };

  useEffect(() => {
    const el = containerRef.current;
    if (el) {
      el.addEventListener('scroll', handleScroll);
    }
    return () => {
      if (el) {
        el.removeEventListener('scroll', handleScroll);
      }
    };
  }, []);

  return (
    <div className="relative max-w-4xl mx-auto w-full group py-4">
      
      {/* 🧭 Horizontal Dragging/Swiping Container */}
      <div
        ref={containerRef}
        className={`flex overflow-x-auto scrollbar-none snap-x snap-mandatory ${
          isDragging ? 'cursor-grabbing select-none' : 'cursor-grab'
        } scroll-smooth pb-6`}
        onMouseDown={handleMouseDown}
        onMouseLeave={handleMouseLeave}
        onMouseUp={handleMouseUp}
        onMouseMove={handleMouseMove}
        style={{
          scrollbarWidth: 'none',
          msOverflowStyle: 'none',
          WebkitOverflowScrolling: 'touch',
        }}
      >
        {testimonials.map((test, index) => (
          <div
            key={test.id}
            className="w-full flex-shrink-0 snap-center px-4"
            style={{ width: '100%' }}
          >
            <div className="bg-white rounded-3xl border border-slate-150 shadow-xl overflow-hidden flex flex-col md:flex-row max-w-3xl mx-auto min-h-[460px] transform transition-all duration-300 hover:shadow-2xl">
              
              {/* IMAGE SLOT with Full Width / Height */}
              <div className="md:w-1/2 w-full rlt h-[340px] md:h-[480px] bg-slate-100 flex items-center justify-center overflow-hidden relative select-none pointer-events-none">
                <img
                  src={test.imageUrl || (test as any).beforeImage}
                  alt={test.name}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  decoding="async"
                />
                
                {/* Visual badges over the image to highlight results */}
                <div className="absolute top-4 left-4 bg-emerald-500 text-white font-extrabold text-xs sm:text-sm uppercase px-3 py-1.5 rounded-full shadow-lg flex items-center gap-1.5 select-none animate-bounce">
                  <Sparkles className="w-3.5 h-3.5" />
                  {test.weightLost}
                </div>
                
                <div className="absolute top-4 right-4 bg-slate-900/80 backdrop-blur-md text-white font-black text-[10px] uppercase px-2.5 py-1 rounded-md tracking-wider border border-white/10 select-none">
                  Antes & Depois Real ✓
                </div>
              </div>

              {/* DETAILS AND FEEDBACK DETAILS CARD CONTENT */}
              <div className="md:w-1/2 w-full p-6 md:p-8 flex flex-col justify-between bg-slate-50/80">
                <div className="space-y-4">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
                    <span className="text-[10px] font-black uppercase tracking-widest text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-100">
                      Vaga Confirmada no Método
                    </span>
                  </div>

                  <h3 className="font-black text-slate-900 text-2xl tracking-tight">
                    {test.name}
                  </h3>

                  <p className="text-xs text-slate-500 font-bold uppercase tracking-wider">
                    Idade: <span className="text-slate-700">{test.age} anos</span>
                  </p>

                  <div className="relative">
                    <span className="absolute -top-4 -left-2 text-6xl text-purple-200 font-serif select-none pointer-events-none opacity-40">“</span>
                    <p className="text-slate-600 text-sm md:text-base leading-relaxed italic relative z-10 pt-2 font-medium">
                      "{test.body}"
                    </p>
                  </div>
                </div>

                <div className="pt-6 border-t border-slate-200/60 mt-6 flex items-center justify-between text-xs text-slate-400">
                  <span className="flex items-center gap-1 font-mono uppercase tracking-widest text-[10px]">
                    🛡️ Método Manjaro Natural
                  </span>
                  <span className="text-gradient font-black uppercase tracking-wider text-[10px] text-purple-600">
                    Resultado Verificado
                  </span>
                </div>
              </div>

            </div>
          </div>
        ))}
      </div>

      {/* 🕹️ Left & Right Nav Buttons (visible only on hover on desktops for professional style) */}
      <button
        onClick={handlePrev}
        className="absolute left-1/2 -translate-x-[220px] md:left-2 top-1/2 -translate-y-1/2 bg-slate-900 hover:bg-purple-600 text-white p-3 rounded-full shadow-2xl transition-all hover:scale-110 active:scale-95 z-20 pointer-events-auto flex items-center justify-center border border-slate-700 md:opacity-0 group-hover:opacity-100"
        aria-label="Anterior"
      >
        <ChevronLeft className="w-5 h-5 stroke-[3]" />
      </button>

      <button
        onClick={handleNext}
        className="absolute right-1/2 translate-x-[220px] md:right-2 top-1/2 -translate-y-1/2 bg-slate-900 hover:bg-purple-600 text-white p-3 rounded-full shadow-2xl transition-all hover:scale-110 active:scale-95 z-20 pointer-events-auto flex items-center justify-center border border-slate-700 md:opacity-0 group-hover:opacity-100"
        aria-label="Próximo"
      >
        <ChevronRight className="w-5 h-5 stroke-[3]" />
      </button>

      {/* 🧭 Swiper Helper Indicator (Mobile Hint) */}
      <div className="text-center text-xs text-slate-400 font-medium flex items-center justify-center gap-1.5 mt-2">
        <span className="inline-block animate-bounce">👈</span>
        <span>Arraste para o lado para ver mais resultados</span>
        <span className="inline-block animate-bounce">👉</span>
      </div>

      {/* 🎯 Dots Navigation Indicators */}
      <div className="flex justify-center items-center gap-2.5 mt-4 z-20 relative">
        {testimonials.map((_, idx) => (
          <button
            key={idx}
            onClick={() => slideTo(idx)}
            className={`h-2.5 rounded-full transition-all duration-300 ${
              activeIdx === idx
                ? 'w-7 bg-purple-600 shadow-md shadow-purple-200'
                : 'w-2.5 bg-slate-300 hover:bg-slate-400'
            }`}
            aria-label={`Ir para slide ${idx + 1}`}
          />
        ))}
      </div>
      
    </div>
  );
});

export default TestimonialCarousel;

import React, { useRef, useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';
import SmartImage from './SmartImage';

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

  // Pre-load testimonial images on mount
  useEffect(() => {
    if (testimonials && testimonials.length > 0) {
      testimonials.forEach((t) => {
        const url = t.imageUrl || (t as any).beforeImage;
        if (url) {
          const img = new Image();
          img.src = url;
        }
      });
    }
  }, [testimonials]);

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
            className="w-full flex-shrink-0 snap-center px-2 sm:px-4"
            style={{ width: '100%' }}
          >
            <div className="bg-white rounded-3xl border border-slate-150 shadow-xl overflow-hidden flex flex-col md:flex-row max-w-3xl mx-auto min-h-[460px] transform transition-all duration-300 hover:shadow-2xl">
              
              {/* IMAGE SLOT with Full Width / Height */}
              <div className="md:w-1/2 w-full rlt h-[340px] md:h-[480px] bg-slate-100 flex items-center justify-center overflow-hidden relative select-none">
                <SmartImage
                  src={test.imageUrl || (test as any).beforeImage}
                  alt={test.name}
                  eager={index === 0}
                  containerClassName="w-full h-full"
                  className="w-full h-full object-cover"
                />
                
                {/* Visual badges over the image to highlight results */}
                <div className="absolute top-4 left-4 bg-emerald-500 text-white font-extrabold text-xs sm:text-sm uppercase px-3 py-1.5 rounded-full shadow-lg flex items-center gap-1.5 select-none animate-bounce z-10">
                  <Sparkles className="w-3.5 h-3.5" />
                  {test.weightLost}
                </div>
                
                <div className="absolute top-4 right-4 bg-slate-900/80 backdrop-blur-md text-white font-black text-[10px] uppercase px-2.5 py-1 rounded-md tracking-wider border border-white/10 select-none z-10">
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
                    <span className="absolute -top-4 -left-2 text-6xl text-emerald-200 font-serif select-none pointer-events-none opacity-40">“</span>
                    <p className="text-slate-600 text-sm md:text-base leading-relaxed italic relative z-10 pt-2 font-medium">
                      "{test.body}"
                    </p>
                  </div>
                </div>

                <div className="pt-6 border-t border-slate-200/60 mt-6 flex items-center justify-between text-xs text-slate-400">
                  <span className="flex items-center gap-1 font-mono uppercase tracking-widest text-[10px]">
                    🛡️ Método Manjaro Natural
                  </span>
                  <span className="text-gradient font-black uppercase tracking-wider text-[10px] text-emerald-600">
                    Resultado Verificado
                  </span>
                </div>
              </div>

            </div>
          </div>
        ))}
      </div>

      {/* 🕹️ Left & Right Nav Buttons */}
      <button
        onClick={handlePrev}
        className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-2 md:-translate-x-5 w-10 h-10 md:w-12 md:h-12 rounded-full bg-slate-900/90 text-white flex items-center justify-center shadow-2xl hover:bg-emerald-600 transition-all border border-slate-700 active:scale-90 z-20 cursor-pointer"
        aria-label="Depoimento anterior"
      >
        <ChevronLeft className="w-5 h-5 md:w-6 md:h-6" />
      </button>

      <button
        onClick={handleNext}
        className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-2 md:translate-x-5 w-10 h-10 md:w-12 md:h-12 rounded-full bg-slate-900/90 text-white flex items-center justify-center shadow-2xl hover:bg-emerald-600 transition-all border border-slate-700 active:scale-90 z-20 cursor-pointer"
        aria-label="Próximo depoimento"
      >
        <ChevronRight className="w-5 h-5 md:w-6 md:h-6" />
      </button>

      {/* 🔘 Navigation indicator dots */}
      <div className="flex justify-center items-center gap-2 mt-4">
        {testimonials.map((_, idx) => (
          <button
            key={idx}
            onClick={() => slideTo(idx)}
            className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
              activeIdx === idx ? 'w-8 bg-emerald-600' : 'w-2 bg-slate-300 hover:bg-slate-400'
            }`}
            aria-label={`Ir para depoimento ${idx + 1}`}
          />
        ))}
      </div>

    </div>
  );
});

export default TestimonialCarousel;

import React, { useState, useCallback, useMemo, useEffect } from 'react';
import { LandingPageContent } from './types';
import { defaultLandingContent } from './data/defaultData';
import { getResolvedCheckoutUrl, buildCheckoutUrlWithUtms, redirectToCheckout } from './utils/checkout';
import Calculator from './components/Calculator';
import ReviewSection from './components/ReviewSection';
import FAQSection from './components/FAQSection';
import LiveEditor from './components/LiveEditor';
import ConfiraResultadosCarousel, { parseUrlAndEmoji } from './components/ConfiraResultadosCarousel';
import MultiDeviceMockup from './components/MultiDeviceMockup';
import TestimonialCarousel from './components/TestimonialCarousel';
import { HeroCountdownBox, RibbonCountdownString, OfferCountdownCard } from './components/CountdownWidget';
import LiveViewerWidget from './components/LiveViewerWidget';
import OptimizedImage from './components/OptimizedImage';
import SmartImage from './components/SmartImage';
import CaktoCheckoutModal from './components/CaktoCheckoutModal';
import { BonusCardMockup } from './components/BonusCardMockup';
import RecentSaleNotification from './components/RecentSaleNotification';
import { WelcomeOfferModal } from './components/WelcomeOfferModal';
import { getFastCdnImageUrl } from './utils/imageOptimizer';

// @ts-ignore
import logoUrl from './assets/images/logo_manjaro_natural_1781820718710.jpg';

const heroBackgroundSlides = [
  {
    id: 'hero-bg-1',
    before: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=900&auto=format&fit=crop&q=80',
    after: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=900&auto=format&fit=crop&q=80',
  },
  {
    id: 'hero-bg-2',
    before: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=900&auto=format&fit=crop&q=80',
    after: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=900&auto=format&fit=crop&q=80',
  },
  {
    id: 'hero-bg-3',
    before: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=900&auto=format&fit=crop&q=80',
    after: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=900&auto=format&fit=crop&q=80',
  },
  {
    id: 'hero-bg-4',
    before: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=900&auto=format&fit=crop&q=80',
    after: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=900&auto=format&fit=crop&q=80',
  }
];

import { 
  ShieldCheck, 
  Sparkles, 
  Lock, 
  Clock, 
  FileCheck2, 
  Gift, 
  TrendingUp, 
  ArrowRight, 
  Check,
  Flame,
  Leaf,
  Award,
  Heart,
  Zap,
  Ban,
  Activity,
  AlertTriangle,
  Users,
  BookOpen,
  CreditCard,
  QrCode
} from 'lucide-react';

export default function App() {
  // Load initial content from LocalStorage or fallback to default
  const [content, setContent] = useState<LandingPageContent>(() => {
    const saved = localStorage.getItem('manjaronatural25_sales_config');
    let loadedContent = defaultLandingContent;
    if (saved) {
      try {
        const parsed = JSON.parse(saved) as LandingPageContent;
        // Migration: If the images have duplicates, are of outdated size, or contain placeholders, update to pick up the new unique shuffled list
        if (parsed.resultsCarouselImages) {
          let updated = false;
          const hasPlaceholders = parsed.resultsCarouselImages.some(img => img.includes("PARTE-1-FEEDBACKS.png") || img.includes("IMG1-EMAGRECIMENTO.jpg"));
          const hasDuplicates = new Set(parsed.resultsCarouselImages).size !== parsed.resultsCarouselImages.length;
          const lengthDiffers = parsed.resultsCarouselImages.length !== (defaultLandingContent.resultsCarouselImages || []).length;
          
          if (hasPlaceholders || hasDuplicates || lengthDiffers) {
            parsed.resultsCarouselImages = [...(defaultLandingContent.resultsCarouselImages || [])];
            updated = true;
          }
          if (!parsed.notificationText || parsed.notificationText.includes("🔥 OFERTA DE LANÇAMENTO:")) {
            parsed.notificationText = "OFERTA DE LANÇAMENTO • DE R$89,90 POR APENAS R$19,90";
            updated = true;
          }
          if (!parsed.headlineHighlight || parsed.headlineHighlight.includes("🔥 OFERTA")) {
            parsed.headlineHighlight = "PROTOCOLO NATURAL DE 25 DIAS";
            updated = true;
          }
          if (parsed.headlineMain && (parsed.headlineMain.includes("Perca Até 10kg") || parsed.headlineMain.includes("DESBLOQUEIE A QUEIMA"))) {
            parsed.headlineMain = "O FREIO INVISÍVEL QUE IMPEDE SEU CORPO DE QUEIMAR GORDURA EM 7 DIAS";
            updated = true;
          }
          if (parsed.subheadline && parsed.subheadline.includes("O FREIO INVISÍVEL")) {
            parsed.subheadline = "Descubra o protocolo que está ajudando milhares de pessoas a reduzirem medidas, controlarem a fome e acelerarem seus resultados sem dietas extremas.";
            updated = true;
          }
          if (updated) {
            localStorage.setItem('manjaronatural25_sales_config', JSON.stringify(parsed));
          }
        }
        loadedContent = parsed;
      } catch (e) {
        loadedContent = defaultLandingContent;
      }
    }

    return loadedContent;
  });

  const [isEditorOpen, setIsEditorOpen] = useState<boolean>(false);
  const [isCaktoModalOpen, setIsCaktoModalOpen] = useState<boolean>(false);
  const [heroBgIndex, setHeroBgIndex] = useState<number>(0);

  // 🔄 Alterna o slideshow de Antes/Depois do fundo translúcido a cada 4 segundos
  useEffect(() => {
    const timer = setInterval(() => {
      setHeroBgIndex((prev) => (prev + 1) % heroBackgroundSlides.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  // 🚀 Proactively preload all key landing page images into the browser cache
  useEffect(() => {
    const urlsToPreload: string[] = [
      logoUrl,
      'https://i.ibb.co/5gBC2xhM/IMG2SITE.png',
      'https://i.ibb.co/tMwgqx7q/watsconv.png',
      ...(content.resultsCarouselImages || []).map(img => parseUrlAndEmoji(img).baseUrl),
      ...(content.testimonials || []).map(t => t.imageUrl || (t as any).beforeImage)
    ].filter(Boolean);

    urlsToPreload.forEach(url => {
      const img = new Image();
      img.src = url;
    });
  }, [content.resultsCarouselImages, content.testimonials]);

  // Save changes to localStorage
  const handleContentChange = useCallback((updated: LandingPageContent) => {
    setContent(updated);
    try {
      localStorage.setItem('manjaronatural25_sales_config', JSON.stringify(updated));
    } catch (e) {}
  }, []);

  const handleReset = useCallback(() => {
    setContent(defaultLandingContent);
    try {
      localStorage.setItem('manjaronatural25_sales_config', JSON.stringify(defaultLandingContent));
    } catch (e) {}
  }, []);

  const handleCheckoutClick = useCallback((e: React.MouseEvent<HTMLElement>) => {
    e.preventDefault();

    // Fire Pixel InitiateCheckout
    try {
      // @ts-ignore
      if (typeof window.fbq === 'function') {
        // @ts-ignore
        window.fbq('track', 'InitiateCheckout', {
          content_name: content.productName,
          value: content.priceDiscounted,
          currency: 'BRL'
        });
      }
    } catch (err) {}

    try {
      // @ts-ignore
      if (typeof window.ttq === 'object' && typeof window.ttq.track === 'function') {
        // @ts-ignore
        window.ttq.track('InitiateCheckout', {
          content_name: content.productName,
          value: content.priceDiscounted,
          currency: 'BRL'
        });
      }
    } catch (err) {}

    try {
      // @ts-ignore
      if (Array.isArray(window.dataLayer)) {
        // @ts-ignore
        window.dataLayer.push({
          event: 'initiate_checkout',
          ecommerce: {
            currency: 'BRL',
            value: content.priceDiscounted,
            items: [{
              item_name: content.productName,
              price: content.priceDiscounted
            }]
          }
        });
      }
    } catch (err) {}

    // Open the Cakto Checkout Modal directly to collect client info & display QR code + wallet redirect
    setIsCaktoModalOpen(true);
  }, [content.productName, content.priceDiscounted]);

  // Dynamically resolve theme classes depending on selected custom color tone
  const theme = useMemo(() => {
    switch (content.primaryColor) {
      case 'rose':
        return {
          text: 'text-rose-500',
          darkText: 'text-rose-600',
          bg: 'bg-rose-500',
          bgHover: 'hover:bg-rose-600',
          border: 'border-rose-500',
          borderLight: 'border-rose-100',
          bgLight: 'bg-rose-50',
          badgeBg: 'bg-rose-100 text-rose-800 border-rose-200',
          bulletIcon: 'bg-rose-50 text-rose-500',
          pulse: 'animate-pulse-red',
          solidRing: 'focus:ring-rose-400'
        };
      case 'crimson':
        return {
          text: 'text-red-600',
          darkText: 'text-red-700',
          bg: 'bg-red-600',
          bgHover: 'hover:bg-red-700',
          border: 'border-red-600',
          borderLight: 'border-red-100',
          bgLight: 'bg-red-50',
          badgeBg: 'bg-red-100 text-red-800 border-red-200',
          bulletIcon: 'bg-red-50 text-red-600',
          pulse: 'animate-pulse-red',
          solidRing: 'focus:ring-red-500'
        };
      case 'indigo':
        return {
          text: 'text-indigo-600',
          darkText: 'text-indigo-700',
          bg: 'bg-indigo-600',
          bgHover: 'hover:bg-indigo-700',
          border: 'border-indigo-600',
          borderLight: 'border-indigo-100',
          bgLight: 'bg-indigo-50',
          badgeBg: 'bg-indigo-100 text-indigo-800 border-indigo-200',
          bulletIcon: 'bg-indigo-50 text-indigo-600',
          pulse: 'animate-pulse-indigo',
          solidRing: 'focus:ring-indigo-500'
        };
      case 'amber':
        return {
          text: 'text-amber-600',
          darkText: 'text-amber-700',
          bg: 'bg-amber-500',
          bgHover: 'hover:bg-amber-600',
          border: 'border-amber-500',
          borderLight: 'border-amber-100',
          bgLight: 'bg-amber-50',
          badgeBg: 'bg-amber-100 text-amber-800 border-amber-200',
          bulletIcon: 'bg-amber-50 text-amber-500',
          pulse: 'animate-pulse',
          solidRing: 'focus:ring-amber-400'
        };
      case 'purple':
        return {
          text: 'text-purple-600',
          darkText: 'text-purple-700',
          bg: 'bg-purple-600',
          bgHover: 'hover:bg-purple-700',
          border: 'border-purple-600',
          borderLight: 'border-purple-100',
          bgLight: 'bg-purple-50',
          badgeBg: 'bg-purple-100 text-purple-800 border-purple-200',
          bulletIcon: 'bg-purple-50 text-purple-600',
          pulse: 'animate-pulse-purple',
          solidRing: 'focus:ring-purple-500'
        };
      case 'emerald':
      default:
        return {
          text: 'text-emerald-600',
          darkText: 'text-emerald-700',
          bg: 'bg-emerald-600',
          bgHover: 'hover:bg-emerald-700',
          border: 'border-emerald-600',
          borderLight: 'border-emerald-100',
          bgLight: 'bg-emerald-50',
          badgeBg: 'bg-emerald-100 text-emerald-800 border-emerald-200',
          bulletIcon: 'bg-emerald-50 text-emerald-600',
          pulse: 'animate-pulse-emerald',
          solidRing: 'focus:ring-emerald-500'
        };
    }
  }, [content.primaryColor]);

  return (
    <div id="home-sales-root" className={`min-h-screen bg-white font-sans text-slate-800 selection:bg-emerald-200 selection:text-emerald-900 leading-relaxed scroll-smooth pb-16 sm:pb-0 ${content.showNotification ? 'pt-8 sm:pt-9' : ''}`}>
      
      {/* Dynamic Header Notification Ribbon (Fixed to viewport - follows the user on scroll) */}
      {content.showNotification && (
        <div 
          id="top-notification-ribbon" 
          className="fixed top-0 inset-x-0 w-full z-50 bg-[#023826] py-1 sm:py-1.5 px-2.5 sm:px-4 text-center shadow-md border-b border-[#045037] backdrop-blur-md transition-all"
        >
          <div className="max-w-4xl mx-auto flex flex-row items-center justify-center gap-2 sm:gap-4 flex-wrap">
            <div className="flex items-center justify-center gap-1.5 text-center">
              <Flame className="w-3.5 h-3.5 text-[#34d399] fill-[#34d399]/20 flex-shrink-0 animate-pulse" />
              <span className="text-white text-[10px] sm:text-xs font-black uppercase tracking-tight">
                {content.notificationText || "OFERTA DE LANÇAMENTO • DE R$89,90 POR APENAS R$19,90"}
              </span>
            </div>
            
            <div className="bg-[#02281c]/90 border border-[#0d5940] px-2.5 py-0.5 rounded-full inline-flex items-center justify-center gap-1 text-[9px] sm:text-[10px] font-bold font-mono tracking-tight shadow-inner">
              <Clock className="w-2.5 h-2.5 text-[#34d399]" />
              <span className="text-[#a7f3d0]">EXPIRA EM:</span>
              <span className="text-[#34d399] font-black"><RibbonCountdownString /></span>
            </div>
          </div>
        </div>
      )}





      {/* Primary Hero Presentation */}
      <header id="masthead" className="bg-white text-slate-900 pt-8 pb-14 sm:pt-12 sm:pb-24 px-4 md:px-8 border-b border-slate-200 relative overflow-hidden">
        
        {/* 1. 🖼️ CAMADA DE IMAGENS EM SEGUNDO PLANO (BACKGROUND SLIDESHOW) */}
        <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none select-none">
          {heroBackgroundSlides.map((slide, index) => {
            const isActive = index === heroBgIndex;
            return (
              <div
                key={slide.id}
                className={`absolute inset-0 w-full h-full flex transition-all duration-1000 ease-in-out transform ${
                  isActive 
                    ? 'opacity-100 scale-105 z-10' 
                    : 'opacity-0 scale-100 z-0'
                }`}
              >
                {/* Lado Esquerdo (Antes) 50% */}
                <div className="relative w-1/2 h-full overflow-hidden bg-slate-900 border-r border-white/20">
                  <img
                    src={getFastCdnImageUrl(slide.before, 900)}
                    alt="Antes"
                    className="w-full h-full object-cover object-center filter saturate-90 contrast-110"
                    loading={index === 0 ? 'eager' : 'lazy'}
                  />
                  <div className="absolute top-4 left-4 bg-black/60 backdrop-blur-md px-2.5 py-0.5 rounded-full text-white text-[9px] font-bold uppercase tracking-wider border border-white/20">
                    Antes
                  </div>
                </div>

                {/* Lado Direito (Depois) 50% */}
                <div className="relative w-1/2 h-full overflow-hidden bg-slate-900">
                  <img
                    src={getFastCdnImageUrl(slide.after, 900)}
                    alt="Depois"
                    className="w-full h-full object-cover object-center filter saturate-115 contrast-110"
                    loading={index === 0 ? 'eager' : 'lazy'}
                  />
                  <div className="absolute top-4 right-4 bg-emerald-600/80 backdrop-blur-md px-2.5 py-0.5 rounded-full text-white text-[9px] font-black uppercase tracking-wider border border-emerald-400/40">
                    Depois
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* 2. 🌫️ CAMADA DE VIDRO FOSCO E CONTRASTE COM MAIOR INTENSIDADE VISÍVEL */}
        <div className="absolute inset-0 z-[1] bg-gradient-to-b from-white/88 via-white/70 to-white/92 backdrop-blur-[2px] bg-emerald-950/10 pointer-events-none" />

        <div className="max-w-4xl mx-auto relative z-10">
          
          {/* Header Brand Bar: Logo EvoluaFit + Live Viewers Badge */}
          <div className="flex items-center justify-between gap-4 mb-6">
            <div className="flex items-center gap-2.5 bg-white/90 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-emerald-200/80 shadow-xs">
              <img 
                src="/logo.svg" 
                alt="Logo EvoluaFit" 
                className="w-7 h-7 sm:w-8 sm:h-8 rounded-full object-cover border border-emerald-400/50 shadow-xs" 
                referrerPolicy="no-referrer"
              />
              <span className="text-sm sm:text-base font-black tracking-tight text-emerald-950 font-sans">
                Evolua<span className="text-emerald-600">Fit</span>
              </span>
            </div>

            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 bg-slate-900 border border-emerald-500/30 rounded-full shadow-inner">
              {/* Pulsing online indicator dot */}
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#04b064] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#04b064]"></span>
              </span>
              <span className="text-[10px] sm:text-[11px] font-black tracking-widest text-[#04b064] uppercase font-sans">
                <LiveViewerWidget />
              </span>
            </div>
          </div>

          <div className="text-center space-y-4 sm:space-y-6">
            
            {/* Protocol Badge (Exact match with user reference) */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-[#e8fbf0]/95 backdrop-blur-sm rounded-full border border-[#86efac] shadow-sm">
              <Leaf className="w-4 h-4 text-[#009b4d] shrink-0" />
              <span className="text-[10px] sm:text-xs font-black tracking-wider text-[#00875a] uppercase">
                {content.headlineHighlight || "PROTOCOLO NATURAL DE 25 DIAS"}
              </span>
            </div>

            {/* Epic Main Headline Copy */}
            <h1 id="headline-main" className="text-2xl sm:text-3.5xl md:text-5xl lg:text-5.5xl font-black tracking-tight leading-[1.18] uppercase text-slate-900 max-w-3xl mx-auto">
              O <span className="text-[#009b4d] font-black underline decoration-[#009b4d]/30 underline-offset-4">FREIO INVISÍVEL</span> QUE IMPEDE SEU CORPO DE QUEIMAR GORDURA EM <span className="text-[#009b4d] font-black whitespace-nowrap">7 DIAS</span>
            </h1>

          {/* Subheadline hook */}
          <p id="headline-sub" className="text-slate-700 text-xs sm:text-sm md:text-lg font-normal leading-relaxed max-w-3xl mx-auto">
            {content.subheadline}
          </p>

          {/* 📸 Duas Imagens Lado a Lado Abaixo de Dietas Extremas */}
          <div id="hero-featured-images" className="py-2 max-w-2xl mx-auto">
            <div className="grid grid-cols-2 gap-3 sm:gap-5 items-center justify-center">
              <div className="relative group overflow-hidden rounded-2xl border-2 border-emerald-100/80 shadow-md hover:shadow-xl bg-white transition-all duration-300 hover:scale-[1.02]">
                <img 
                  src="https://i.ibb.co/xSPsLf8z/imgem-site1.png" 
                  alt="Protocolo Manjaro Natural - Benefício 1" 
                  className="w-full h-auto object-cover rounded-xl"
                  loading="eager"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="relative group overflow-hidden rounded-2xl border-2 border-emerald-100/80 shadow-md hover:shadow-xl bg-white transition-all duration-300 hover:scale-[1.02]">
                <img 
                  src="https://i.ibb.co/qLJ4zBnm/image-3site.png" 
                  alt="Protocolo Manjaro Natural - Benefício 2" 
                  className="w-full h-auto object-cover rounded-xl"
                  loading="eager"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>

            {/* 📏 Legenda Simples e Direta */}
            <div className="mt-3.5 flex items-center justify-center">
              <p className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-xs sm:text-sm font-bold text-slate-800 shadow-sm">
                <Flame className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                <span>Em 7 dias menos <span className="text-emerald-700 font-extrabold">-3 a -5 cm</span> de cintura</span>
              </p>
            </div>
          </div>

          {/* Trust points underneath headline */}
          <div id="vsl-trustpoints" className="pt-6 grid grid-cols-2 md:grid-cols-4 gap-3 text-slate-600 text-[10px] sm:text-xs text-center border-t border-slate-200 max-w-3xl mx-auto font-medium">
            <span className="flex items-center justify-center gap-1.5"><ShieldCheck className="w-3.5 h-3.5 text-emerald-600" /> Acesso Seguro SSL</span>
            <span className="flex items-center justify-center gap-1.5"><Sparkles className="w-3.5 h-3.5 text-emerald-600" /> Método Natural</span>
            <span className="flex items-center justify-center gap-1.5"><Lock className="w-3.5 h-3.5 text-emerald-600" /> Privacidade Protegida</span>
            <span className="flex items-center justify-center gap-1.5"><FileCheck2 className="w-3.5 h-3.5 text-emerald-600" /> Compra Garantida</span>
          </div>

          {/* 🎁 3D BONUS BOOKS SECTION DIRECTLY UNDERNEATH VSL / HEADER */}
          <section id="bonus" className="pt-8 sm:pt-12 pb-4 w-full">
            <div className="max-w-6xl mx-auto">
              
              <div className="text-center mb-6 sm:mb-10">
                <div className="inline-flex items-center gap-1.5 px-3.5 py-1 bg-amber-100/80 rounded-full border border-amber-300/60 text-amber-800 text-[10px] sm:text-xs font-black mb-2.5 uppercase tracking-wider shadow-sm">
                  <Gift className="w-3.5 h-3.5 text-amber-600 animate-bounce" />
                  <span>BÔNUS EXCLUSIVOS E 100% GRATUITOS</span>
                </div>
                <h2 className="text-xl sm:text-3.5xl md:text-4xl font-black text-slate-900 uppercase tracking-tight">
                  Se Inscreva Hoje e Leve +4 Super Bônus de Presente
                </h2>
                <p className="text-slate-600 text-xs sm:text-sm mt-2 max-w-2xl mx-auto">
                  Separamos 4 bônus especiais que acelerarão ainda mais seus resultados, fornecendo receitas, alongamentos e exercícios para você praticar de onde estiver.
                </p>
              </div>

              {/* Grid of Bonus Cards with 3D Book Mockups */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
                {content.bonuses.map((bonus, i) => (
                  <BonusCardMockup 
                    key={bonus.id} 
                    bonus={bonus} 
                    index={i} 
                  />
                ))}
              </div>

              {/* 🌿 TOTAL BONUS VALUE BANNER (Replicating the exact green card from example) */}
              <div className="bg-[#dcfce7] border-2 border-[#86efac] rounded-3xl p-6 sm:p-8 max-w-xl mx-auto text-center mt-8 sm:mt-10 shadow-md">
                <p className="text-slate-900 font-black text-xs sm:text-sm uppercase tracking-wider">
                  VALOR TOTAL DOS BÔNUS
                </p>
                <p className="text-slate-500 font-bold line-through text-sm sm:text-lg my-1 font-mono">
                  De R$ {content.bonuses.reduce((acc, b) => acc + b.originalPrice, 0).toFixed(2).replace('.', ',')}
                </p>
                <p className="text-[#009b4d] font-black text-2xl sm:text-4xl uppercase tracking-tight">
                  HOJE: 100% GRÁTIS
                </p>
              </div>

              {/* Call to Action button directly underneath */}
              <div className="flex flex-col items-center justify-center mt-6 sm:mt-8">
                <a 
                  href="#oferta"
                  className="w-full max-w-lg bg-gradient-to-r from-emerald-600 via-teal-600 to-emerald-600 hover:from-emerald-500 hover:to-teal-500 text-white font-black text-xs sm:text-base md:text-lg py-4 sm:py-5 px-6 sm:px-8 rounded-2xl flex items-center justify-center gap-2 shadow-xl hover:scale-105 active:scale-95 transition-all uppercase tracking-wider animate-pulse-emerald text-center"
                >
                  <Gift className="w-4 h-4 sm:w-5 sm:h-5 text-yellow-300 shrink-0" />
                  <span>QUERO GARANTIR TODOS OS BÔNUS GRÁTIS</span>
                  <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 shrink-0" />
                </a>
                <span className="text-[10px] text-slate-500 mt-2.5 font-mono tracking-widest uppercase">
                  ⚡ OFERTA VÁLIDA SOMENTE PARA OS PRIMEIROS INSCRITOS DE HOJE
                </span>
              </div>

            </div>
          </section>
          </div>
        </div>
      </header>

      {/* 📸 NOVO ELEMENTO DE FEEDBACKS DO TOPO (ACIMA DO PORQUE A MAIORIA) - FUNDO EM BRANCO */}
      <section id="feedback-topo" className="py-10 sm:py-20 bg-white text-slate-800 border-b border-slate-100 relative">
        <div className="max-w-5xl mx-auto px-4 md:px-8 text-center relative z-10 space-y-4 sm:space-y-6">
          <div className="text-center space-y-1.5 sm:space-y-2">
            <span className="text-emerald-600 text-[10px] sm:text-xs font-black tracking-widest uppercase block animate-pulse">
              ★ DEPOIMENTOS DE QUEM MUDOU DE VIDA ★
            </span>
            <h2 className="text-xl sm:text-2xl md:text-3xl font-black uppercase text-slate-950 tracking-tight">
              Confira os Resultados do Método
            </h2>
            <p className="text-slate-600 text-[11px] sm:text-xs md:text-sm max-w-xl mx-auto leading-relaxed">
              Nossos alunos compartilham diariamente seus avanços no nosso grupo VIP. Veja abaixo alguns dos relatos e fotos reais.
            </p>
          </div>

          <ConfiraResultadosCarousel 
            id="main-results" 
            images={content.resultsCarouselImages || []}
            onChange={(updatedImages) => {
              setContent(prev => ({
                ...prev,
                resultsCarouselImages: updatedImages
              }));
            }}
          />
        </div>
      </section>

      {/* 🔴 SEÇÃO DE PROBLEMAS (EMOTIONAL & REVOLUTIONARY WRITING) */}
      <section id="problemas" className="content-auto py-12 sm:py-24 px-4 md:px-8 bg-slate-900 text-white relative border-b border-slate-900">
        <div className="absolute top-0 left-0 right-0 h-16 sm:h-24 bg-gradient-to-b from-slate-950 to-transparent pointer-events-none"></div>
        <div className="max-w-4xl mx-auto">
          
          <div className="text-center mb-8 sm:mb-16 space-y-2 sm:space-y-3">
            <span className="text-emerald-400 text-[10px] sm:text-xs font-black tracking-widest uppercase flex items-center justify-center gap-1.5">
              <AlertTriangle className="w-3.5 h-3.5 text-emerald-400" /> VOCÊ JÁ PASSOU POR ISSO?
            </span>
            <h2 className="text-xl sm:text-3xl md:text-4.5xl font-black uppercase tracking-tight text-white">
              Por que a maioria das pessoas fracassa ao tentar emagrecer?
            </h2>
            <p className="text-slate-400 text-xs sm:text-sm md:text-base max-w-2xl mx-auto">
              Se você vive em uma luta constante com a balança, saiba que o erro não está na sua determinação. É o sistema que está quebrado.
            </p>
          </div>

          {/* Interactive grid of pain points */}
          <div className="grid grid-cols-3 gap-2 sm:gap-6">
            
            <div className="bg-slate-950/60 p-2 sm:p-6 rounded-xl sm:rounded-2.5xl border border-emerald-500/20 flex flex-col gap-2 sm:gap-4 hover:border-emerald-500/40 transition-colors">
              <div className="w-7 h-7 sm:w-10 sm:h-10 rounded-lg bg-emerald-500/10 text-emerald-400 flex items-center justify-center flex-shrink-0 font-bold border border-emerald-500/20">
                <Ban className="w-4 h-4 sm:w-5 sm:h-5" />
              </div>
              <div>
                <h3 className="text-white font-extrabold text-[10px] sm:text-base mb-0.5 sm:mb-1 leading-tight">Falta de Resultados</h3>
                <p className="text-slate-400 text-[8.5px] sm:text-xs leading-normal sm:leading-relaxed">Fazer dietas restritivas cansativas por semanas para perder apenas algumas gramas e depois estagnar totalmente.</p>
              </div>
            </div>

            <div className="bg-slate-950/60 p-2 sm:p-6 rounded-xl sm:rounded-2.5xl border border-emerald-500/20 flex flex-col gap-2 sm:gap-4 hover:border-emerald-500/40 transition-colors">
              <div className="w-7 h-7 sm:w-10 sm:h-10 rounded-lg bg-emerald-500/10 text-emerald-400 flex items-center justify-center flex-shrink-0 font-bold border border-emerald-500/20">
                <TrendingUp className="w-4 h-4 sm:w-5 sm:h-5 rotate-180" />
              </div>
              <div>
                <h3 className="text-white font-extrabold text-[10px] sm:text-base mb-0.5 sm:mb-1 leading-tight">Efeito Sanfona</h3>
                <p className="text-slate-400 text-[8.5px] sm:text-xs leading-normal sm:leading-relaxed">Emagrecer com muito sofrimento e recuperar todo o peso (ou até mais) logo na primeira semana de pausa.</p>
              </div>
            </div>

            <div className="bg-slate-950/60 p-2 sm:p-6 rounded-xl sm:rounded-2.5xl border border-emerald-500/20 flex flex-col gap-2 sm:gap-4 hover:border-emerald-500/40 transition-colors">
              <div className="w-7 h-7 sm:w-10 sm:h-10 rounded-lg bg-emerald-500/10 text-emerald-400 flex items-center justify-center flex-shrink-0 font-bold border border-emerald-500/20">
                <Heart className="w-4 h-4 sm:w-5 sm:h-5" />
              </div>
              <div>
                <h3 className="text-white font-extrabold text-[10px] sm:text-base mb-0.5 sm:mb-1 leading-tight">Baixa Autoestima</h3>
                <p className="text-slate-400 text-[8.5px] sm:text-xs leading-normal sm:leading-relaxed">Evitar espelhos, sentir vergonha ao colocar biquíni ou sunga perto das pessoas e não se sentir confiante com o próprio corpo.</p>
              </div>
            </div>

            <div className="bg-slate-950/60 p-2 sm:p-6 rounded-xl sm:rounded-2.5xl border border-emerald-500/20 flex flex-col gap-2 sm:gap-4 hover:border-emerald-500/40 transition-colors">
              <div className="w-7 h-7 sm:w-10 sm:h-10 rounded-lg bg-emerald-500/10 text-emerald-400 flex items-center justify-center flex-shrink-0 font-bold border border-emerald-500/20">
                <Zap className="w-4 h-4 sm:w-5 sm:h-5 opacity-80" />
              </div>
              <div>
                <h3 className="text-white font-extrabold text-[10px] sm:text-base mb-0.5 sm:mb-1 leading-tight">Falta de Energia</h3>
                <p className="text-slate-400 text-[8.5px] sm:text-xs leading-normal sm:leading-relaxed">Acordar cansado, sentir fadiga crônica ao longo do dia e não ter disposição nem para as tarefas mais básicas da rotina.</p>
              </div>
            </div>

            <div className="bg-slate-950/60 p-2 sm:p-6 rounded-xl sm:rounded-2.5xl border border-emerald-500/20 flex flex-col gap-2 sm:gap-4 hover:border-emerald-500/40 transition-colors">
              <div className="w-7 h-7 sm:w-10 sm:h-10 rounded-lg bg-emerald-500/10 text-emerald-400 flex items-center justify-center flex-shrink-0 font-bold border border-emerald-500/20">
                <Activity className="w-4 h-4 sm:w-5 sm:h-5" />
              </div>
              <div>
                <h3 className="text-white font-extrabold text-[10px] sm:text-base mb-0.5 sm:mb-1 leading-tight">Roupas Apertadas</h3>
                <p className="text-slate-400 text-[8.5px] sm:text-xs leading-normal sm:leading-relaxed">Sentir-se extremamente desconfortável com aquela calça favorita que simplesmente não passa mais do quadril.</p>
              </div>
            </div>

            <div className="bg-slate-950/60 p-2 sm:p-6 rounded-xl sm:rounded-2.5xl border border-emerald-500/20 flex flex-col gap-2 sm:gap-4 hover:border-emerald-500/40 transition-colors">
              <div className="w-7 h-7 sm:w-10 sm:h-10 rounded-lg bg-emerald-500/10 text-emerald-400 flex items-center justify-center flex-shrink-0 font-bold border border-emerald-500/20">
                <Ban className="w-4 h-4 sm:w-5 sm:h-5" />
              </div>
              <div>
                <h3 className="text-white font-extrabold text-[10px] sm:text-base mb-0.5 sm:mb-1 leading-tight">Frustração com Dietas</h3>
                <p className="text-slate-400 text-[8.5px] sm:text-xs leading-normal sm:leading-relaxed">A sensação de fracasso ao tentar seguir cardápios caros com ingredientes inacessíveis e desistir na metade.</p>
              </div>
            </div>

          </div>

          {/* Empathy statement */}
          <div className="mt-8 sm:mt-12 bg-emerald-950/20 border border-emerald-500/30 p-4 sm:p-8 rounded-2xl sm:rounded-3xl text-center">
            <p className="text-slate-100 text-xs sm:text-base leading-relaxed max-w-3xl mx-auto font-medium">
              💡 <strong>A verdade que ninguém te conta:</strong> O problema zero não é falta de esforço ou força de vontade de sua parte. O erro está em forçar o seu corpo a seguir dietas restritivas extremas que sabotam e desaceleram o seu próprio metabolismo sob estresse.
            </p>
          </div>

        </div>
      </section>

      {/* 📊 INTERACTIVE PROJECTION CALCULATOR SECTION */}
      <section id="diagnostic-calc" className="content-auto py-6 sm:py-20 px-3 sm:px-4 md:px-8 bg-slate-950 text-white relative border-b border-slate-900">
        <div className="max-w-4xl mx-auto text-center mb-4 sm:mb-10">
          <span className="text-[10px] sm:text-xs font-black uppercase tracking-widest text-emerald-400 mb-0.5 sm:mb-2 block">
            SIMULADOR BIOMÉTRICO
          </span>
          <h2 className="text-base sm:text-2xl md:text-3.5xl font-black uppercase tracking-tight">
            Descubra Sua Projeção Personalizada Método Manjaro Natural
          </h2>
          <p className="text-slate-450 text-[10px] sm:text-xs md:text-sm mt-1 sm:mt-3 max-w-2xl mx-auto opacity-90 leading-relaxed">
            Digite seus dados abaixo para visualizar a projeção estimada de perda de gordura corporal ao longo dos próximos dias seguindo nosso plano.
          </p>
        </div>

        <Calculator id="interactive-diet-weight" checkoutUrl="#oferta" />
      </section>

      {/* 🔮 SEÇÃO APRESENTAÇÃO DO MÉTODO */}
      <section id="apresentacao" className="content-auto py-12 sm:py-24 px-4 md:px-8 bg-white border-b border-slate-100 relative">
        <div className="max-w-4xl mx-auto">
          
          <div className="text-center mb-10 sm:mb-16 space-y-2">
            <span className="text-emerald-600 text-[10px] sm:text-xs font-black tracking-widest uppercase block">CONCEITO INOVADOR</span>
            <h2 className="text-xl sm:text-3xl md:text-4.5xl font-black text-slate-900 uppercase tracking-tight">
              O Que é o Método Manjaro Natural 25 Dias?
            </h2>
            <p className="text-slate-500 text-xs sm:text-sm md:text-base max-w-2xl mx-auto">
              Um cronograma prático, passo a passo, desenvolvido para reconfigurar a queima energética de gordura do seu organismo sem depender de farmácia ou remédios nocivos.
            </p>
          </div>

          {/* Visual representation of pillars arranged side-by-side on all screen sizes */}
          <div className="grid grid-cols-5 gap-1.5 sm:gap-4 mb-6 sm:mb-10">
            <div className="bg-slate-50 p-2 sm:p-5 rounded-xl sm:rounded-2xl border border-slate-100 flex flex-col items-center text-center gap-1 sm:gap-3">
              <div className="p-1 sm:p-2 bg-emerald-100 rounded-lg text-emerald-700 font-bold text-[8px] sm:text-xs font-mono">01</div>
              <div>
                <h4 className="font-extrabold text-slate-800 text-[9px] sm:text-xs md:text-sm uppercase leading-tight">Estratégias</h4>
                <p className="text-slate-500 text-[8px] sm:text-xs mt-0.5 sm:mt-1 leading-normal">Alimentos baixos em açúcar/índice glicêmico.</p>
              </div>
            </div>

            <div className="bg-slate-50 p-2 sm:p-5 rounded-xl sm:rounded-2xl border border-slate-100 flex flex-col items-center text-center gap-1 sm:gap-3">
              <div className="p-1 sm:p-2 bg-emerald-100 rounded-lg text-emerald-700 font-bold text-[8px] sm:text-xs font-mono">02</div>
              <div>
                <h4 className="font-extrabold text-slate-800 text-[9px] sm:text-xs md:text-sm uppercase leading-tight font-sans">Hábitos</h4>
                <p className="text-slate-500 text-[8px] sm:text-xs mt-0.5 sm:mt-1 leading-normal">Rotinas fáceis para desinchar e regular o corpo.</p>
              </div>
            </div>

            <div className="bg-slate-50 p-2 sm:p-5 rounded-xl sm:rounded-2xl border border-slate-100 flex flex-col items-center text-center gap-1 sm:gap-3">
              <div className="p-1 sm:p-2 bg-emerald-100 rounded-lg text-emerald-700 font-bold text-[8px] sm:text-xs font-mono">03</div>
              <div>
                <h4 className="font-extrabold text-slate-800 text-[9px] sm:text-xs md:text-sm uppercase leading-tight font-sans">Organização</h4>
                <p className="text-slate-500 text-[8px] sm:text-xs mt-0.5 sm:mt-1 leading-normal">Guias rápidos focados em praticidade digestiva.</p>
              </div>
            </div>

            <div className="bg-slate-50 p-2 sm:p-5 rounded-xl sm:rounded-2xl border border-slate-100 flex flex-col items-center text-center gap-1 sm:gap-3">
              <div className="p-1 sm:p-2 bg-emerald-100 rounded-lg text-emerald-700 font-bold text-[8px] sm:text-xs font-mono">04</div>
              <div>
                <h4 className="font-extrabold text-slate-800 text-[9px] sm:text-xs md:text-sm uppercase leading-tight font-sans">Compulsão</h4>
                <p className="text-slate-500 text-[8px] sm:text-xs mt-0.5 sm:mt-1 leading-normal">Nutrição inteligente para silenciar doces.</p>
              </div>
            </div>

            <div className="bg-slate-50 p-2 sm:p-5 rounded-xl sm:rounded-2xl border border-slate-100 flex flex-col items-center text-center gap-1 sm:gap-3">
              <div className="p-1 sm:p-2 bg-emerald-100 rounded-lg text-emerald-700 font-bold text-[8px] sm:text-xs font-mono">05</div>
              <div>
                <h4 className="font-extrabold text-slate-800 text-[9px] sm:text-xs md:text-sm uppercase leading-tight font-sans">Ancestrais</h4>
                <p className="text-slate-500 text-[8px] sm:text-xs mt-0.5 sm:mt-1 leading-normal">Uso de chás funcionais aceleradores.</p>
              </div>
            </div>
          </div>

          {/* Visual reassurance banner below cards */}
          <div className="bg-slate-900 text-white rounded-2xl sm:rounded-3xl p-4 sm:p-8 relative overflow-hidden border border-slate-800 shadow-xl flex flex-col md:flex-row items-center justify-between gap-4 sm:gap-6 self-stretch">
            <div className="absolute top-0 right-0 -mr-16 -mt-16 w-36 h-36 bg-emerald-500/10 rounded-full blur-3xl"></div>
            
            <div className="space-y-2.5 sm:space-y-4 flex-1">
              <div className="inline-flex py-1 px-2.5 bg-emerald-500/20 rounded-lg border border-emerald-500/30 text-emerald-300 text-[9px] sm:text-[10px] uppercase font-extrabold font-mono tracking-widest">
                100% APLICÁVEL
              </div>
              <h3 className="text-base sm:text-xl md:text-2xl font-black uppercase text-white leading-tight">
                Qualquer pessoa comum consegue aplicar com total facilidade!
              </h3>
              <p className="text-slate-300 text-[10px] sm:text-xs md:text-sm leading-relaxed">
                Não importa se você tem 25 ou 60 anos, se trabalha o dia inteiro sentado ou se nunca conseguiu ler um e-book de fitness até o final. O cronograma do Método Manjaro foi esquematizado em tarefas simples e acionáveis para o dia a dia.
              </p>
            </div>

            <div className="pt-3 sm:pt-0 sm:pl-6 border-t md:border-t-0 md:border-l border-slate-800 flex items-center gap-2 sm:gap-3 shrink-0">
              <Check className="w-4 h-4 sm:w-5 sm:h-5 text-emerald-400 flex-shrink-0" />
              <span className="text-[10px] sm:text-xs font-semibold text-slate-200 max-w-[180px] leading-snug">Sem ingredientes caros ou difíceis de encontrar.</span>
            </div>
          </div>

          {/* Chronological representation mapped in data */}
          <div className="mt-10 sm:mt-16 border-t border-slate-100 pt-10 sm:pt-16">
            <div className="text-center mb-6 sm:mb-8">
              <h3 className="font-extrabold text-xs sm:text-lg text-slate-800 uppercase tracking-widest">O Cronograma do Método em Fases</h3>
            </div>
            <div className="grid grid-cols-3 gap-2 sm:gap-6">
              <div className="bg-slate-50 p-2 sm:p-6 rounded-xl sm:rounded-2xl border border-slate-100">
                <span className="text-[8px] sm:text-[9px] uppercase font-bold text-emerald-600 block mb-1">DIAS 1 A 7</span>
                <h4 className="font-extrabold text-slate-800 text-[10px] sm:text-xs md:text-sm mb-1 sm:mb-1.5 leading-tight">{content.phase1Title}</h4>
                <p className="text-slate-500 text-[8.5px] sm:text-xs leading-normal sm:leading-relaxed">{content.phase1Desc}</p>
              </div>
              <div className="bg-slate-50 p-2 sm:p-6 rounded-xl sm:rounded-2xl border border-slate-100">
                <span className="text-[8px] sm:text-[9px] uppercase font-bold text-emerald-600 block mb-1">DIAS 8 A 18</span>
                <h4 className="font-extrabold text-slate-800 text-[10px] sm:text-xs md:text-sm mb-1 sm:mb-1.5 leading-tight">{content.phase2Title}</h4>
                <p className="text-slate-500 text-[8.5px] sm:text-xs leading-normal sm:leading-relaxed">{content.phase2Desc}</p>
              </div>
              <div className="bg-slate-50 p-2 sm:p-6 rounded-xl sm:rounded-2xl border border-slate-100">
                <span className="text-[8px] sm:text-[9px] uppercase font-bold text-emerald-600 block mb-1">DIAS 19 A 25</span>
                <h4 className="font-extrabold text-slate-800 text-[10px] sm:text-xs md:text-sm mb-1 sm:mb-1.5 leading-tight">{content.phase3Title}</h4>
                <p className="text-slate-500 text-[8.5px] sm:text-xs leading-normal sm:leading-relaxed">{content.phase3Desc}</p>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* 📸 SEGUNDO ELEMENTO DE IMAGEM DO SITE (PRODUTO E APRESENTAÇÃO MULTI-DISPOSITIVOS MOCKUPS) */}
      <MultiDeviceMockup />

      {/* 🛡️ SEÇÃO BENEFÍCIOS */}
      <section id="beneficios" className="content-auto py-12 sm:py-24 px-4 md:px-8 bg-slate-50 border-b border-slate-200/40 relative">
        <div className="max-w-4xl mx-auto">
          
          <div className="text-center mb-10 sm:mb-16 space-y-2">
            <span className="text-emerald-600 text-[10px] sm:text-xs font-black tracking-widest uppercase">RESULTADOS GARANTIDOS</span>
            <h2 className="text-xl sm:text-3xl md:text-4.5xl font-black text-slate-900 uppercase tracking-tight">
              Os Benefícios Reais da Sua Nova Jornada
            </h2>
            <p className="text-slate-500 text-xs sm:text-sm md:text-base max-w-2xl mx-auto">
              Ao iniciar o Método Manjaro Natural, as mudanças vão muito além do peso na balança. Veja o que espera por você em poucas semanas:
            </p>
          </div>

          {/* Cards with icons */}
          <div className="grid grid-cols-4 gap-1.5 sm:gap-6">
            
            <div className="bg-white p-2 sm:p-6 rounded-xl sm:rounded-2xl border border-slate-150 shadow-sm flex flex-col gap-1.5 sm:gap-3.5 text-center items-center">
              <div className="w-6 h-6 sm:w-12 sm:h-12 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center border border-emerald-100 shrink-0">
                <Check className="w-3.5 h-3.5 sm:w-6 sm:h-6" />
              </div>
              <div>
                <h4 className="font-extrabold text-slate-800 text-[9px] sm:text-sm uppercase leading-tight">Controle Alimentar</h4>
                <p className="text-slate-500 text-[8px] sm:text-xs mt-0.5 sm:mt-2 leading-normal sm:leading-relaxed">Aprenda a controlar o ímpeto de comer fora dos horários.</p>
              </div>
            </div>

            <div className="bg-white p-2 sm:p-6 rounded-xl sm:rounded-2xl border border-slate-150 shadow-sm flex flex-col gap-1.5 sm:gap-3.5 text-center items-center">
              <div className="w-6 h-6 sm:w-12 sm:h-12 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center border border-emerald-100 shrink-0">
                <Check className="w-3.5 h-3.5 sm:w-6 sm:h-6" />
              </div>
              <div>
                <h4 className="font-extrabold text-slate-800 text-[9px] sm:text-sm uppercase leading-tight">Menos Compulsão</h4>
                <p className="text-slate-500 text-[8px] sm:text-xs mt-0.5 sm:mt-2 leading-normal sm:leading-relaxed">Fim de tarde sem crises de busca por doces ou industrializados.</p>
              </div>
            </div>

            <div className="bg-white p-2 sm:p-6 rounded-xl sm:rounded-2xl border border-slate-150 shadow-sm flex flex-col gap-1.5 sm:gap-3.5 text-center items-center">
              <div className="w-6 h-6 sm:w-12 sm:h-12 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center border border-emerald-100 shrink-0">
                <Check className="w-3.5 h-3.5 sm:w-6 sm:h-6" />
              </div>
              <div>
                <h4 className="font-extrabold text-slate-800 text-[9px] sm:text-sm uppercase leading-tight">Mais Disposição</h4>
                <p className="text-slate-500 text-[8px] sm:text-xs mt-0.5 sm:mt-2 leading-normal sm:leading-relaxed">Sensação de leveza abdominal e energia matinal constante.</p>
              </div>
            </div>

            <div className="bg-white p-2 sm:p-6 rounded-xl sm:rounded-2xl border border-slate-150 shadow-sm flex flex-col gap-1.5 sm:gap-3.5 text-center items-center">
              <div className="w-6 h-6 sm:w-12 sm:h-12 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center border border-emerald-100 shrink-0">
                <Check className="w-3.5 h-3.5 sm:w-6 sm:h-6" />
              </div>
              <div>
                <h4 className="font-extrabold text-slate-800 text-[9px] sm:text-sm uppercase leading-tight">Mais Energia</h4>
                <p className="text-slate-500 text-[8px] sm:text-xs mt-0.5 sm:mt-2 leading-normal sm:leading-relaxed">Melhoria drástica em seu rendimento e foco diários.</p>
              </div>
            </div>

            <div className="bg-white p-2 sm:p-6 rounded-xl sm:rounded-2xl border border-slate-150 shadow-sm flex flex-col gap-1.5 sm:gap-3.5 text-center items-center">
              <div className="w-6 h-6 sm:w-12 sm:h-12 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center border border-emerald-100 shrink-0">
                <Check className="w-3.5 h-3.5 sm:w-6 sm:h-6" />
              </div>
              <div>
                <h4 className="font-extrabold text-slate-800 text-[9px] sm:text-sm uppercase leading-tight">Hábitos Leves</h4>
                <p className="text-slate-500 text-[8px] sm:text-xs mt-0.5 sm:mt-2 leading-normal sm:leading-relaxed">Rotina reestruturada sem sofrimento ou restrições extremas.</p>
              </div>
            </div>

            <div className="bg-white p-2 sm:p-6 rounded-xl sm:rounded-2xl border border-slate-150 shadow-sm flex flex-col gap-1.5 sm:gap-3.5 text-center items-center">
              <div className="w-6 h-6 sm:w-12 sm:h-12 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center border border-emerald-100 shrink-0">
                <Check className="w-3.5 h-3.5 sm:w-6 sm:h-6" />
              </div>
              <div>
                <h4 className="font-extrabold text-slate-800 text-[9px] sm:text-sm uppercase leading-tight">Mais Autoestima</h4>
                <p className="text-slate-500 text-[8px] sm:text-xs mt-0.5 sm:mt-2 leading-normal sm:leading-relaxed">Sentir-se bem ao se olhar no espelho com suas roupas favoritas.</p>
              </div>
            </div>

            <div className="bg-white p-2 sm:p-6 rounded-xl sm:rounded-2xl border border-slate-150 shadow-sm flex flex-col gap-1.5 sm:gap-3.5 text-center items-center">
              <div className="w-6 h-6 sm:w-12 sm:h-12 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center border border-emerald-100 shrink-0">
                <Check className="w-3.5 h-3.5 sm:w-6 sm:h-6" />
              </div>
              <div>
                <h4 className="font-extrabold text-slate-800 text-[9px] sm:text-sm uppercase leading-tight">Relação Saudável</h4>
                <p className="text-slate-500 text-[8px] sm:text-xs mt-0.5 sm:mt-2 leading-normal sm:leading-relaxed">Fim do ciclo de culpa alimentar. Equilíbrio de nutrientes puros.</p>
              </div>
            </div>

            <div className="bg-white p-2 sm:p-6 rounded-xl sm:rounded-2xl border border-slate-150 shadow-sm flex flex-col gap-1.5 sm:gap-3.5 text-center items-center">
              <div className="w-6 h-6 sm:w-12 sm:h-12 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center border border-emerald-100 shrink-0">
                <Check className="w-3.5 h-3.5 sm:w-6 sm:h-6" />
              </div>
              <div>
                <h4 className="font-extrabold text-slate-800 text-[9px] sm:text-sm uppercase leading-tight">Perda de Medidas</h4>
                <p className="text-slate-500 text-[8px] sm:text-xs mt-0.5 sm:mt-2 leading-normal sm:leading-relaxed">Diferença visível de medidas na fita métrica e roupas.</p>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* ⭐ TESTIMONIALS SLIDER SECTION */}
      <section id="testimonials-block" className="content-auto py-12 sm:py-24 px-4 md:px-8 bg-white border-b border-slate-100">
        <div className="max-w-5xl mx-auto">
          
          <div className="text-center mb-8 sm:mb-10">
            <span className="text-[10px] sm:text-xs font-black uppercase tracking-widest text-emerald-600 mb-1.5 sm:mb-2 block">
              HISTÓRIAS REAIS DE TRANSFORMAÇÃO
            </span>
            <h2 className="text-xl sm:text-3xl font-black text-slate-900 uppercase tracking-tight">
              Os Resultados Inabaláveis De Nossos Alunos
            </h2>
            <p className="text-slate-500 text-xs sm:text-sm mt-2 sm:mt-3 max-w-2xl mx-auto">
              Arraste para os lados para comparar os resultados antes e depois reais das nossas alunas do Método Manjaro Natural.
            </p>
          </div>

          {/* Draggable/swipeable horizontal carousel of before/after testimonials */}
          <TestimonialCarousel testimonials={content.testimonials} />

        </div>
      </section>

      {/* 🏅 SELOS E CERTIFICAÇÕES DE QUALIDADE E CONFIANÇA */}
      <section id="selos-manjaro" className="content-auto py-12 sm:py-24 px-4 bg-zinc-950 text-white relative border-t border-b border-emerald-900/40 overflow-hidden select-none">
        
        {/* Glowing Ambient Spotlights in the background to lift the dark layout premium look */}
        <div className="absolute top-1/4 left-1/4 w-[400px] h-[400px] bg-emerald-600/10 rounded-full blur-[120px] pointer-events-none"></div>
        <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-teal-600/10 rounded-full blur-[140px] pointer-events-none"></div>

        {/* Scattered Brand Logos Background Wallpaper in high visibility */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden select-none z-0 opacity-[0.12]">
          <div className="absolute -top-10 -left-10 w-44 h-44 rotate-12 transition-transform duration-1000 hover:rotate-45">
            <img src={logoUrl} alt="" className="w-full h-full object-contain rounded-full shadow-2xl border-4 border-emerald-500/20" loading="lazy" decoding="async" referrerPolicy="no-referrer" />
          </div>
          <div className="absolute -bottom-10 -right-10 w-52 h-52 -rotate-12 transition-transform duration-1000 hover:-rotate-45">
            <img src={logoUrl} alt="" className="w-full h-full object-contain rounded-full shadow-2xl border-4 border-emerald-500/20" loading="lazy" decoding="async" referrerPolicy="no-referrer" />
          </div>
        </div>

        <div className="max-w-5xl mx-auto relative z-10">
          
          <div className="text-center mb-10 sm:mb-16 animate-fade-in-up">
            <span className="text-[10px] font-black uppercase tracking-widest text-emerald-400 bg-emerald-950/70 px-3.5 py-1.5 rounded-full border-2 border-emerald-500/40 mb-3 inline-flex items-center gap-1.5 shadow-lg shadow-emerald-500/10">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping"></span>
              🌿 EXCLUSIVO MÉTODO MANJARO NATURAL
            </span>
            <h2 className="text-xl sm:text-3.5xl md:text-4.5xl font-black uppercase tracking-tight text-white mb-2 sm:mb-3">
              Garantias & Selos de Originalidade
            </h2>
            <p className="text-slate-350 text-[11px] sm:text-sm max-w-2xl mx-auto font-medium leading-relaxed">
              Sua saúde e segurança estão protegidas pelo protocolo original absoluto. Compre com total tranquilidade no único site oficial do Método.
            </p>
          </div>

          {/* 🏆 MASTER BRAND AUTHORITY BANNER (High Visibility Trust Factor) */}
          <div className="bg-gradient-to-r from-zinc-900 via-zinc-900 to-emerald-950/30 rounded-2xl sm:rounded-3xl border-2 border-emerald-500/40 p-4 sm:p-6 md:p-8 mb-8 sm:mb-12 shadow-2xl relative overflow-hidden flex flex-col md:flex-row items-center gap-4 sm:gap-6 md:gap-8">
            
            {/* Ambient inner glow */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/10 rounded-full blur-2xl pointer-events-none"></div>
            
            {/* Glowing Golden-Laurel Circular Seal of the Brand Logo */}
            <div className="relative flex-shrink-0">
              <div className="w-20 h-20 sm:w-28 sm:h-28 rounded-full p-0.5 sm:p-1 bg-gradient-to-tr from-yellow-500 via-emerald-500 to-teal-800 animate-spin-slow">
                <div className="w-full h-full rounded-full bg-slate-950 p-1">
                  <img 
                    src={logoUrl} 
                    alt="Logo Manjaro Oficial" 
                    className="w-full h-full object-cover rounded-full select-none"
                    referrerPolicy="no-referrer" 
                  />
                </div>
              </div>
              <div className="absolute -bottom-1 -right-1 sm:-bottom-2 sm:-right-2 bg-yellow-500 text-slate-950 font-black text-[8px] sm:text-[9px] uppercase px-1.5 py-0.5 rounded shadow-lg border border-yellow-300">
                ★ OFICIAL
              </div>
            </div>

            {/* Quality Statement Details */}
            <div className="text-center md:text-left flex-1 space-y-1 sm:space-y-2">
              <span className="text-[9px] sm:text-[10px] font-extrabold uppercase tracking-widest text-yellow-400 flex items-center justify-center md:justify-start gap-1">
                🛡️ PRODUTO ORIGINAL REGISTRADO
              </span>
              <h3 className="font-black text-lg sm:text-2xl text-white uppercase tracking-tight">
                Você Está No Site Oficial Do Método Manjaro Natural
              </h3>
              <p className="text-slate-300 text-[11px] sm:text-sm leading-relaxed max-w-2xl">
                O legítimo cronograma acelerado de reeducação por fibras e chás naturais é certificado e patenteado. Exija o selo original para obter o verdadeiro suporte VIP de 25 dias e a garantia incondicional de emagrecimento ou seu dinheiro de volta.
              </p>
            </div>
          </div>

          {/* Grid structure containing beautiful visual seals with logo embedded inside each */}
          <div className="grid grid-cols-3 gap-1.5 sm:gap-6">
            
            {/* Seal 1 */}
            <div className="bg-zinc-900/80 p-2 sm:p-6 rounded-xl sm:rounded-3xl border-2 border-slate-800/80 hover:border-emerald-500/60 flex flex-col items-center text-center space-y-1.5 sm:space-y-4 hover:-translate-y-1 transition-all duration-300 shadow-xl group">
              <div className="relative">
                {/* Visual Ring around custom embedded logo */}
                <div className="w-9 h-9 sm:w-20 sm:h-20 rounded-full p-0.5 sm:p-1 bg-gradient-to-tr from-emerald-600 to-teal-600 shadow-lg shadow-emerald-500/10 group-hover:scale-105 transition-transform duration-300 flex items-center justify-center">
                  <div className="w-full h-full rounded-full bg-zinc-950 p-0.5 relative overflow-hidden">
                    <img src={logoUrl} alt="" className="w-full h-full object-cover rounded-full" referrerPolicy="no-referrer" />
                  </div>
                </div>
                {/* Tiny Floating Badge Icon */}
                <div className="absolute -bottom-0.5 -right-0.5 w-4 h-4 sm:w-7 sm:h-7 rounded-full bg-emerald-500 text-white flex items-center justify-center shadow-lg border border-zinc-950 select-none">
                  <ShieldCheck className="w-2.5 h-2.5 sm:w-4 sm:h-4" />
                </div>
              </div>
              <div>
                <span className="text-[6px] sm:text-[9px] font-black uppercase text-emerald-400 tracking-wider mb-0.5 block leading-none">Certificado Oficial</span>
                <h4 className="font-black text-white text-[9px] sm:text-base tracking-wide uppercase leading-tight">Método Original</h4>
                <p className="text-slate-400 text-[8px] sm:text-xs mt-0.5 sm:mt-2 leading-normal sm:leading-relaxed">
                  Acesso ao verdadeiro protocolo oficial livre de cópias.
                </p>
              </div>
            </div>

            {/* Seal 2 */}
            <div className="bg-zinc-900/80 p-2 sm:p-6 rounded-xl sm:rounded-3xl border-2 border-slate-800/80 hover:border-emerald-500/60 flex flex-col items-center text-center space-y-1.5 sm:space-y-4 hover:-translate-y-1 transition-all duration-300 shadow-xl group">
              <div className="relative">
                {/* Visual Ring around custom embedded logo */}
                <div className="w-9 h-9 sm:w-20 sm:h-20 rounded-full p-0.5 sm:p-1 bg-gradient-to-tr from-yellow-500 to-orange-500 shadow-lg shadow-yellow-500/10 group-hover:scale-105 transition-transform duration-300 flex items-center justify-center">
                  <div className="w-full h-full rounded-full bg-zinc-950 p-0.5 relative overflow-hidden">
                    <img src={logoUrl} alt="" className="w-full h-full object-cover rounded-full" referrerPolicy="no-referrer" />
                  </div>
                </div>
                {/* Tiny Floating Badge Icon */}
                <div className="absolute -bottom-0.5 -right-0.5 w-4 h-4 sm:w-7 sm:h-7 rounded-full bg-slate-950 text-white flex items-center justify-center shadow-lg border border-zinc-950 select-none">
                  <Award className="w-2.5 h-2.5 sm:w-4 sm:h-4 text-amber-500" />
                </div>
              </div>
              <div>
                <span className="text-[6px] sm:text-[9px] font-black uppercase text-amber-400 tracking-wider mb-0.5 block leading-none">Satisfação de 7 dias</span>
                <h4 className="font-black text-white text-[9px] sm:text-base tracking-wide uppercase leading-tight">Garantia Blindada</h4>
                <p className="text-slate-400 text-[8px] sm:text-xs mt-0.5 sm:mt-2 leading-normal sm:leading-relaxed">
                  Satisfação garantida por lei. Experimente livre de riscos.
                </p>
              </div>
            </div>

            {/* Seal 3 */}
            <div className="bg-zinc-900/80 p-2 sm:p-6 rounded-xl sm:rounded-3xl border-2 border-slate-800/80 hover:border-emerald-500/60 flex flex-col items-center text-center space-y-1.5 sm:space-y-4 hover:-translate-y-1 transition-all duration-300 shadow-xl group">
              <div className="relative">
                {/* Visual Ring around custom embedded logo */}
                <div className="w-9 h-9 sm:w-20 sm:h-20 rounded-full p-0.5 sm:p-1 bg-gradient-to-tr from-teal-600 to-emerald-500 shadow-lg shadow-teal-500/10 group-hover:scale-105 transition-transform duration-300 flex items-center justify-center">
                  <div className="w-full h-full rounded-full bg-zinc-950 p-0.5 relative overflow-hidden">
                    <img src={logoUrl} alt="" className="w-full h-full object-cover rounded-full" referrerPolicy="no-referrer" />
                  </div>
                </div>
                {/* Tiny Floating Badge Icon */}
                <div className="absolute -bottom-0.5 -right-0.5 w-4 h-4 sm:w-7 sm:h-7 rounded-full bg-emerald-500 text-white flex items-center justify-center shadow-lg border border-zinc-950 select-none">
                  <Lock className="w-2.5 h-2.5 sm:w-4 sm:h-4" />
                </div>
              </div>
              <div>
                <span className="text-[6px] sm:text-[9px] font-black uppercase text-emerald-400 tracking-wider mb-0.5 block leading-none">Segurança Total SSL</span>
                <h4 className="font-black text-white text-[9px] sm:text-base tracking-wide uppercase leading-tight">Compra Segura</h4>
                <p className="text-slate-400 text-[8px] sm:text-xs mt-0.5 sm:mt-2 leading-normal sm:leading-relaxed">
                  Seus dados e pagamento estão 100% blindados.
                </p>
              </div>
            </div>

            {/* Seal 4 */}
            <div className="bg-zinc-900/80 p-2 sm:p-6 rounded-xl sm:rounded-3xl border-2 border-slate-800/80 hover:border-emerald-500/60 flex flex-col items-center text-center space-y-1.5 sm:space-y-4 hover:-translate-y-1 transition-all duration-300 shadow-xl group">
              <div className="relative">
                {/* Visual Ring around custom embedded logo */}
                <div className="w-9 h-9 sm:w-20 sm:h-20 rounded-full p-0.5 sm:p-1 bg-gradient-to-tr from-amber-500 to-red-500 shadow-lg shadow-orange-500/10 group-hover:scale-105 transition-transform duration-300 flex items-center justify-center">
                  <div className="w-full h-full rounded-full bg-zinc-950 p-0.5 relative overflow-hidden">
                    <img src={logoUrl} alt="" className="w-full h-full object-cover rounded-full" referrerPolicy="no-referrer" />
                  </div>
                </div>
                {/* Tiny Floating Badge Icon */}
                <div className="absolute -bottom-0.5 -right-0.5 w-4 h-4 sm:w-7 sm:h-7 rounded-full bg-amber-500 text-white flex items-center justify-center shadow-lg border border-zinc-950 select-none">
                  <Zap className="w-2.5 h-2.5 sm:w-4 sm:h-4 bg-amber-500" />
                </div>
              </div>
              <div>
                <span className="text-[6px] sm:text-[9px] font-black uppercase text-amber-400 tracking-wider mb-0.5 block leading-none">Instantâneo</span>
                <h4 className="font-black text-white text-[9px] sm:text-base tracking-wide uppercase leading-tight">Acesso Imediato</h4>
                <p className="text-slate-400 text-[8px] sm:text-xs mt-0.5 sm:mt-2 leading-normal sm:leading-relaxed">
                  Instruções automáticas enviadas direto no seu e-mail.
                </p>
              </div>
            </div>

            {/* Seal 5 */}
            <div className="bg-zinc-900/80 p-2 sm:p-6 rounded-xl sm:rounded-3xl border-2 border-slate-800/80 hover:border-emerald-500/60 flex flex-col items-center text-center space-y-1.5 sm:space-y-4 hover:-translate-y-1 transition-all duration-300 shadow-xl group">
              <div className="relative">
                {/* Visual Ring around custom embedded logo */}
                <div className="w-9 h-9 sm:w-20 sm:h-20 rounded-full p-0.5 sm:p-1 bg-gradient-to-tr from-teal-600 to-emerald-500 shadow-lg shadow-teal-500/10 group-hover:scale-105 transition-transform duration-300 flex items-center justify-center">
                  <div className="w-full h-full rounded-full bg-zinc-950 p-0.5 relative overflow-hidden">
                    <img src={logoUrl} alt="" className="w-full h-full object-cover rounded-full" referrerPolicy="no-referrer" />
                  </div>
                </div>
                {/* Tiny Floating Badge Icon */}
                <div className="absolute -bottom-0.5 -right-0.5 w-4 h-4 sm:w-7 sm:h-7 rounded-full bg-emerald-500 text-white flex items-center justify-center shadow-lg border border-zinc-950 select-none">
                  <Heart className="w-2.5 h-2.5 sm:w-4 sm:h-4 bg-emerald-500" />
                </div>
              </div>
              <div>
                <span className="text-[6px] sm:text-[9px] font-black uppercase text-emerald-400 tracking-wider mb-0.5 block leading-none">100% Puro</span>
                <h4 className="font-black text-white text-[9px] sm:text-base tracking-wide uppercase leading-tight">Zero Química</h4>
                <p className="text-slate-400 text-[8px] sm:text-xs mt-0.5 sm:mt-2 leading-normal sm:leading-relaxed">
                  Livre de efeitos colaterais ou remédios nocivos.
                </p>
              </div>
            </div>

            {/* Seal 6 */}
            <div className="bg-zinc-900/80 p-2 sm:p-6 rounded-xl sm:rounded-3xl border-2 border-slate-800/80 hover:border-emerald-500/60 flex flex-col items-center text-center space-y-1.5 sm:space-y-4 hover:-translate-y-1 transition-all duration-300 shadow-xl group">
              <div className="relative">
                {/* Visual Ring around custom embedded logo */}
                <div className="w-9 h-9 sm:w-20 sm:h-20 rounded-full p-0.5 sm:p-1 bg-gradient-to-tr from-emerald-500 to-teal-500 shadow-lg shadow-emerald-500/10 group-hover:scale-105 transition-transform duration-300 flex items-center justify-center">
                  <div className="w-full h-full rounded-full bg-zinc-950 p-0.5 relative overflow-hidden">
                    <img src={logoUrl} alt="" className="w-full h-full object-cover rounded-full" referrerPolicy="no-referrer" />
                  </div>
                </div>
                {/* Tiny Floating Badge Icon */}
                <div className="absolute -bottom-0.5 -right-0.5 w-4 h-4 sm:w-7 sm:h-7 rounded-full bg-emerald-50 text-white flex items-center justify-center shadow-lg border border-zinc-950 select-none">
                  <Sparkles className="w-2.5 h-2.5 sm:w-4 sm:h-4 text-emerald-600" />
                </div>
              </div>
              <div>
                <span className="text-[6px] sm:text-[9px] font-black uppercase text-emerald-400 tracking-wider mb-0.5 block leading-none">Suporte Dedicado</span>
                <h4 className="font-black text-white text-[9px] sm:text-base tracking-wide uppercase leading-tight">Canal VIP</h4>
                <p className="text-slate-400 text-[8px] sm:text-xs mt-0.5 sm:mt-2 leading-normal sm:leading-relaxed">
                  Atendimento humanizado para guiar seu progresso por e-mail.
                </p>
              </div>
            </div>

          </div>

          {/* Footer of seals */}
          <div className="mt-14 flex flex-wrap justify-center items-center gap-6 text-slate-400 text-[11px] sm:text-xs font-mono select-none">
            <span className="flex items-center gap-1.5 hover:text-white transition-colors">🛡️ SISTEMA DE PRIVACIDADE SSL</span>
            <span>•</span>
            <span className="flex items-center gap-1.5 hover:text-white transition-colors">🌿 INGREDIENTES 100% NATURAIS</span>
            <span>•</span>
            <span className="flex items-center gap-1.5 hover:text-white transition-colors">✅ SATISFAÇÃO REAIS DE CLIENTES</span>
          </div>

        </div>
      </section>

      {/* 📸 WHATSAPP FEEDBACKS SCREENSHOT */}
      <section id="whatsapp-feedback-screenshot" className="content-auto py-10 bg-white px-4 md:px-8 border-t border-slate-200">
        <div className="max-w-3xl mx-auto text-center">
          <span className="text-[10px] sm:text-xs font-black uppercase tracking-widest text-emerald-600 mb-1.5 inline-flex items-center gap-1 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-100 font-bold">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
            RESULTADOS REAIS VIA WHATSAPP
          </span>
          <h2 className="text-xl sm:text-3.5xl md:text-4.5xl font-black text-slate-900 uppercase tracking-tight mb-4 sm:mb-8">
            Feedbacks
          </h2>
          <div className="relative inline-block overflow-hidden rounded-2xl shadow-2xl border border-slate-150 max-w-full hover:scale-[1.01] transition-all duration-300">
            <SmartImage 
              src="https://i.ibb.co/tMwgqx7q/watsconv.png" 
              alt="WhatsApp Feedbacks do Método Manjaro Natural" 
              containerClassName="w-full max-w-[720px]"
              className="w-full h-auto object-cover select-none rounded-2xl"
            />
          </div>
        </div>
      </section>

      {/* 💬 FACEBOOK REVIEW BOX FOR TRUST AND SOCIAL PROOF */}
      <section id="facebook-proof" className="content-auto py-6 sm:py-10 bg-slate-50 px-4 md:px-8 border-t border-slate-200/30">
        <ReviewSection id="landing-main-reviews" defaultComments={content.facebookComments} />
      </section>

      {/* 📱 O QUE VOCÊ VAI RECEBER (DELIVERABLES BENTO GRID) */}
      <section id="deliverables-grid" className="content-auto py-8 sm:py-16 px-4 md:px-8 bg-slate-900 text-white relative">
        <div className="absolute top-0 right-0 -mr-16 -mt-16 w-38 h-38 bg-emerald-500/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 -ml-16 -mb-16 w-38 h-38 bg-teal-500/10 rounded-full blur-3xl"></div>
        
        <div className="max-w-4xl mx-auto">
          
          <div className="text-center mb-6 sm:mb-10">
            <span className="text-[10px] sm:text-xs font-black uppercase tracking-widest text-emerald-400 mb-1 block">
              ENTREGA DIGITAL IMEDIATA
            </span>
            <h2 className="text-lg sm:text-2xl md:text-3xl font-black text-white uppercase tracking-tight">
              {content.deliverablesTitle}
            </h2>
            <p className="text-slate-400 text-[11px] sm:text-xs mt-1 max-w-2xl mx-auto">
              O material é digital, enviado diretamente no seu e-mail. Você não precisará pagar frete nem esperar semanas para começar os seus 25 dias.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-2 sm:gap-4">
            {content.deliverables.map((item) => (
              <div key={item.id} id={`del-box-${item.id}`} className="bg-slate-950 p-2.5 sm:p-4 rounded-xl border border-slate-800/80 flex flex-col justify-between hover:border-emerald-500/40 transition-all h-full gap-2">
                <div>
                  <div className="p-1.5 rounded-lg bg-emerald-950/40 text-emerald-400 h-8 w-8 sm:h-9 sm:w-9 flex items-center justify-center shrink-0 font-bold border border-emerald-500/10 mb-2">
                    {item.icon === 'BookOpen' && <BookOpen className="w-4 h-4 sm:w-4.5 sm:h-4.5 text-emerald-400" />}
                    {item.icon === 'Utensils' && <Activity className="w-4 h-4 sm:w-4.5 sm:h-4.5 text-emerald-400" />}
                    {item.icon === 'Droplets' && <Check className="w-4 h-4 sm:w-4.5 sm:h-4.5 text-emerald-400" />}
                    {item.icon === 'Users' && <Users className="w-4 h-4 sm:w-4.5 sm:h-4.5 text-emerald-400" />}
                  </div>
                  <h3 className="text-white font-bold text-[11px] sm:text-sm leading-tight mb-1">{item.title}</h3>
                </div>
                <p className="text-slate-400 text-[9.5px] sm:text-[11px] leading-snug">{item.desc}</p>
              </div>
            ))}
          </div>

        </div>
      </section>



      {/* 💳 CHECKOUT PRICE BOX (OFERTA IRRECUSÁVEL) & VALUE TABLE */}
      <section id="oferta" className="py-12 sm:py-24 px-4 md:px-8 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 text-white relative border-y border-slate-900">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none"></div>

        <div className="max-w-4xl mx-auto relative z-10 space-y-8 sm:space-y-12">
          
          <div className="text-center space-y-2">
            <span className="text-yellow-400 text-[10px] sm:text-xs font-black tracking-widest uppercase">MEGA PROMOÇÃO ESPECIAL DE LANÇAMENTO</span>
            <h2 className="text-xl sm:text-3.5xl md:text-5xl font-black uppercase text-white leading-tight">
              Sua Transformação Começa Agora!
            </h2>
            <p className="text-slate-300 text-xs sm:text-sm max-w-2xl mx-auto leading-relaxed">
              Sem taxas surpresas ou custos adicionais recorrentes. Adquira todo o material hoje e comece sua jornada agora mesmo.
            </p>
          </div>

          {/* 🌟 BANNER DE CONDIÇÃO ESPECIAL ATIVADA */}
          <div className="bg-gradient-to-br from-emerald-950 via-slate-900 to-teal-950 border-2 border-emerald-400/90 rounded-2xl sm:rounded-3xl p-4 sm:p-6 text-center max-w-2xl mx-auto shadow-2xl relative overflow-hidden">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-emerald-500 text-slate-950 font-black text-[9px] sm:text-[10px] uppercase rounded-full tracking-wider mb-2 shadow-sm">
              <Sparkles className="w-3 h-3 fill-slate-950" />
              CONDIÇÃO ESPECIAL ATIVADA COM SUCESSO
            </div>
            <h3 className="text-base sm:text-xl md:text-2xl font-black text-white uppercase tracking-tight flex items-center justify-center gap-2">
              <span>📲 Aplicativo Evolua Fit Liberado</span>
            </h3>
            <p className="text-slate-200 text-xs sm:text-sm mt-1.5 max-w-lg mx-auto">
              Você garantiu a versão oficial <strong className="text-emerald-300 font-bold">SEM MENSALIDADES</strong>:
            </p>
            <div className="mt-2.5 inline-flex items-center gap-2 bg-slate-950/80 border border-emerald-400/50 px-4 py-1.5 rounded-xl">
              <span className="text-slate-400 line-through text-xs sm:text-sm font-mono font-bold">De R$ 39,90</span>
              <span className="text-emerald-400 font-black text-sm sm:text-base font-mono">➜ R$ 0,00 (100% GRATUITO)</span>
            </div>
            <p className="text-[10px] sm:text-xs text-emerald-400/90 mt-2 font-medium">
              ⚡ Acesso vitalício e sem cobranças mensais já incluso no seu pacote promocional!
            </p>
          </div>

          {/* TABLE OF VALUE (SEÇÃO OFERTA REQUISITADA) */}
          <div className="bg-slate-950 border border-slate-800/80 rounded-2xl sm:rounded-3xl p-4 sm:p-6 md:p-8 max-w-2xl mx-auto shadow-2xl relative">
            <h3 className="text-xs sm:text-sm font-extrabold uppercase text-slate-400 border-b border-slate-800/80 pb-3 mb-3 sm:mb-4 tracking-wider text-center">
              Tabela Completa de Valores do Combo:
            </h3>
            
            <div className="space-y-2 sm:space-y-3.5 text-[11px] sm:text-xs md:text-sm font-medium">
              <div className="flex justify-between items-center text-slate-200">
                <span>📘 Método Manjaro Natural 25 Dias</span>
                <span className="font-mono text-slate-400">R$ 197,00</span>
              </div>

              {/* 📲 App Evolua Fit Liberado Gratuito */}
              <div className="flex justify-between items-center text-emerald-300 bg-emerald-950/50 p-2.5 rounded-xl border border-emerald-500/40">
                <div className="flex items-center gap-1.5 font-bold">
                  <span>📲 Aplicativo Evolua Fit (Sem Mensalidades)</span>
                  <span className="text-[8px] sm:text-[9px] bg-emerald-500 text-slate-950 font-black px-1.5 py-0.5 rounded uppercase">Especial</span>
                </div>
                <div className="text-right">
                  <span className="font-mono text-slate-400 line-through text-[10px] sm:text-xs mr-2">R$ 39,90</span>
                  <span className="font-mono font-black text-emerald-400 text-xs sm:text-sm">GRATUITO</span>
                </div>
              </div>

              <div className="flex justify-between items-center text-slate-200">
                <span>🧘 Bônus 01: Alongamento e Mobilidade</span>
                <span className="font-mono text-slate-400">R$ 97,00</span>
              </div>
              <div className="flex justify-between items-center text-slate-200">
                <span>🥗 Bônus 02: 250 Receitas Low Carb</span>
                <span className="font-mono text-slate-400">R$ 147,00</span>
              </div>
              <div className="flex justify-between items-center text-slate-200">
                <span>🏠 Bônus 03: Treinos em Casa</span>
                <span className="font-mono text-slate-400">R$ 97,00</span>
              </div>
              <div className="flex justify-between items-center text-slate-200">
                <span>🤰 Bônus 04: Treinos Para Gestantes</span>
                <span className="font-mono text-slate-400">R$ 97,00</span>
              </div>
              
              <div className="flex justify-between items-center pt-3 sm:pt-4 border-t border-slate-800 text-slate-100 font-extrabold">
                <span className="text-slate-400 text-[10px] sm:text-xs font-semibold uppercase tracking-wider">SOMA TOTAL DE VALOR NORMAL</span>
                <span className="font-mono text-slate-450 line-through decoration-red-600 decoration-2 text-sm sm:text-base">R$ 674,90</span>
              </div>
            </div>
          </div>

          {/* Pricing Box Block Wrapper */}
          <div className="bg-slate-950 border border-emerald-500/25 rounded-2xl sm:rounded-3xl p-4 sm:p-8 md:p-10 max-w-lg mx-auto shadow-2.5xl relative overflow-hidden">
            <div className="absolute top-0 right-0 bg-emerald-600 text-white font-extrabold text-[8px] sm:text-[10px] uppercase px-3 sm:px-4 py-1 sm:py-1.5 rounded-bl-xl tracking-wider shadow">
              DESTAQUE DE HOJE
            </div>
            
            <div className="text-center space-y-4 sm:space-y-5">
              <span className="text-slate-400 text-[10px] sm:text-xs uppercase tracking-widest font-extrabold">MÉTODO MANJARO + 4 BÔNUS + APP EVOLUA FIT</span>
              
              <div className="flex flex-col items-center justify-center py-1 sm:py-2">
                <span className="text-white line-through decoration-red-600 decoration-2 text-xs sm:text-sm font-mono tracking-tight font-extrabold">De R$ 89,90</span>
                <span className="text-red-500 text-[10px] sm:text-xs font-bold uppercase mt-1 tracking-wider">HOJE APENAS</span>
                <div className="flex items-baseline justify-center mt-1">
                  <span className="text-sm sm:text-lg font-bold text-emerald-400">R$</span>
                  <span className="text-5xl sm:text-6xl font-black text-white tracking-tight">19</span>
                  <span className="text-xl sm:text-2xl font-black text-white">,90</span>
                </div>
                <span className="text-emerald-400 text-[10px] sm:text-xs font-mono font-bold mt-2 bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/20 block">
                  Ou parcelado em até 4x de R$ 5,77 no cartão
                </span>
              </div>

              {/* Special Condition Unlocked Mini Box inside Pricing */}
              <div className="bg-emerald-950/70 border border-emerald-500/40 rounded-2xl p-3 text-center">
                <span className="text-[10px] sm:text-[11px] font-black uppercase text-emerald-400 flex items-center justify-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
                  APP EVOLUA FIT LIBERADO SEM MENSALIDADES
                </span>
                <p className="text-[11px] text-slate-300 mt-1">
                  Valor de <span className="line-through text-slate-400 font-mono">R$ 39,90</span> por <strong className="text-emerald-300 font-black">R$ 0,00 (Gratuito)</strong> pela condição especial.
                </p>
              </div>

              {/* 24-hr Countdown digits for bottom pricing block */}
              <div className="bg-slate-950/90 p-3 sm:p-4 rounded-2xl border border-emerald-500/15 max-w-sm mx-auto my-2 sm:my-3 text-center">
                <p className="text-[9px] sm:text-[10px] font-mono text-emerald-300 tracking-wider font-extrabold uppercase mb-1.5 sm:mb-2">⚡ ESSA OFERTA PROMOCIONAL SE ENCERRA EM:</p>
                <div className="my-1">
                  <OfferCountdownCard />
                </div>
              </div>

              {/* Guarantees checklist */}
              <ul className="text-left space-y-2 sm:space-y-3.5 text-slate-300 text-[11px] sm:text-xs pt-4 sm:pt-5 border-t border-slate-900/80 mx-auto max-w-xs leading-relaxed">
                <li className="flex items-center gap-1.5 sm:gap-2">
                  <Check className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0" /> 
                  <span><strong>Aplicativo Evolua Fit</strong> liberado 100% gratuito (sem mensalidades)</span>
                </li>
                <li className="flex items-center gap-1.5 sm:gap-2">
                  <Check className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0" /> 
                  <span><strong>Acesso imediato</strong> e vitalício no seu e-mail</span>
                </li>
                <li className="flex items-center gap-1.5 sm:gap-2">
                  <Check className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0" /> 
                  <span>PDF adaptado para ver no celular e computador</span>
                </li>
                <li className="flex items-center gap-1.5 sm:gap-2">
                  <Check className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0" /> 
                  <span>Todos os <strong>4 bônus especiais</strong> inclusos</span>
                </li>
                <li className="flex items-center gap-1.5 sm:gap-2">
                  <Check className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0" /> 
                  <span>Garantia de reembolso sem risco por 7 dias</span>
                </li>
                <li className="flex items-center gap-1.5 sm:gap-2">
                  <Check className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0" /> 
                  <span><strong>Pagamento único</strong> (sem cobranças futuras ou mensalidades)</span>
                </li>
              </ul>

              {/* Massive checkout action button */}
              <div className="pt-4 sm:pt-6 space-y-3">
                <a 
                  id="checkout-trigger-button"
                  href={buildCheckoutUrlWithUtms(content.checkoutUrl)}
                  onClick={handleCheckoutClick}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3.5 sm:py-4.5 bg-gradient-to-r from-emerald-600 via-teal-600 to-emerald-600 hover:from-emerald-500 hover:to-teal-500 text-white font-black text-sm sm:text-base md:text-lg rounded-xl sm:rounded-2xl flex items-center justify-center gap-2 shadow-2xl transition-all hover:scale-103 duration-150 active:scale-95 uppercase tracking-wide animate-pulse-emerald border border-emerald-400/40 relative overflow-hidden group cursor-pointer"
                >
                  <Lock className="w-4 h-4 sm:w-5 sm:h-5 fill-current mr-1 flex-shrink-0" />
                  <span>QUERO COMEÇAR AGORA COM DESCONTO</span>
                  <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 ml-1 transition-transform group-hover:translate-x-1" />
                </a>

                {/* Micro payment acceptance tags */}
                <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
                  <span className="inline-flex items-center gap-1 text-[9px] sm:text-[10px] font-bold text-emerald-400 bg-emerald-950/60 border border-emerald-500/30 px-2 py-0.5 rounded-full">
                    <QrCode className="w-3 h-3" /> Pix Imediato
                  </span>
                  <span className="inline-flex items-center gap-1 text-[9px] sm:text-[10px] font-bold text-teal-300 bg-teal-950/60 border border-teal-500/30 px-2 py-0.5 rounded-full">
                    <CreditCard className="w-3 h-3" /> Cartão até 4x
                  </span>
                  <span className="inline-flex items-center gap-1 text-[9px] sm:text-[10px] font-bold text-yellow-300 bg-yellow-950/60 border border-yellow-500/30 px-2 py-0.5 rounded-full">
                    <Zap className="w-3 h-3" /> Acesso Instantâneo
                  </span>
                </div>

                <span className="text-[9px] sm:text-[10px] text-slate-400 block pt-1 font-mono">
                  🛡️ Transação 100% criptografada e segura processada via Cakto Pagamentos.
                </span>
              </div>
            </div>
          </div>

          {/* Secure credentials badge */}
          <div className="flex flex-wrap justify-center items-center gap-4 sm:gap-6 text-[10px] sm:text-xs text-slate-400 pt-2 sm:pt-3">
            <span className="flex items-center gap-1.5"><ShieldCheck className="w-3.5 h-3.5 text-emerald-400" /> Aprovação Automática no Pix e Cartão</span>
            <span>•</span>
            <span className="flex items-center gap-1.5"><Award className="w-3.5 h-3.5 text-emerald-400" /> 7 Dias de Garantia Protegida</span>
            <span>•</span>
            <span className="flex items-center gap-1.5"><ShieldCheck className="w-3.5 h-3.5 text-emerald-400" /> Suporte VIP</span>
          </div>

        </div>
      </section>

      {/* 🛡️ RISK-FREE GUARANTEE (GARANTIA BLINDADA DE 7 DIAS) */}
      <section id="garantia" className="content-auto py-12 sm:py-24 px-4 md:px-8 bg-white border-b border-slate-100">
        <div className="max-w-4xl mx-auto bg-slate-50 rounded-2xl sm:rounded-3xl p-4 sm:p-8 md:p-10 border border-slate-200/40 shadow-sm flex flex-col md:flex-row items-center gap-6 md:gap-8 relative overflow-hidden">
          
          {/* Large badge representation */}
          <div className="relative flex-shrink-0 animate-fade-in-up">
            <div className="w-20 h-20 sm:w-28 sm:h-28 rounded-full bg-emerald-50 border border-emerald-200 flex flex-col items-center justify-center">
              <span className="text-3xl sm:text-5xl font-black text-emerald-600">7</span>
              <span className="text-[8px] sm:text-[9px] font-extrabold uppercase text-slate-500 tracking-wider">Dias</span>
            </div>
            <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 bg-yellow-400 text-slate-950 text-[8px] sm:text-[9px] font-black uppercase px-1.5 py-0.5 rounded tracking-wide shadow-md whitespace-nowrap">
              Garantido
            </div>
          </div>

          <div className="space-y-3 text-center md:text-left flex-1">
            <h3 className="text-base sm:text-xl md:text-2xl font-black text-slate-900 uppercase tracking-tight flex items-center justify-center md:justify-start gap-1.5">
              <span>🛡️ GARANTIA INCONDICIONAL DE 7 DIAS</span>
            </h3>
            <p className="text-slate-600 text-[11px] sm:text-xs md:text-sm leading-relaxed">
              Você poderá acessar todo o conteúdo e testar o método sem riscos. Se por qualquer motivo não gostar do material ou não se adaptar ao método, basta entrar em contato dentro do prazo de 7 dias e devolveremos 100% do valor investido. Sem burocracia. Sem complicações. O risco é totalmente nosso.
            </p>
            <div className="flex flex-col sm:flex-row justify-center md:justify-start gap-2 pt-2 border-t border-slate-200 text-slate-400 font-mono text-[9px] sm:text-[10px] md:text-xs">
              <span>🛡️ Transações 100% seguras processadas via Cakto</span>
              <span className="hidden sm:inline">•</span>
              <span>✉️ suporte@manjaronatural.com</span>
            </div>
          </div>

        </div>
      </section>

      {/* ❓ COLLAPSIBLE FAQ ACCORDION BOX */}
      <section id="faq" className="content-auto py-8 sm:py-16 bg-slate-50 px-4 md:px-8 border-t border-slate-250/20">
        <div className="max-w-3xl mx-auto text-center mb-6 sm:mb-10">
          <span className="text-[10px] sm:text-xs font-black uppercase tracking-widest text-emerald-600 mb-1 block">
            DÚVIDAS COMUNS
          </span>
          <h2 className="text-lg sm:text-2xl font-black text-slate-900 uppercase tracking-tight">
            Perguntas Frequentes
          </h2>
          <p className="text-slate-500 text-[11px] sm:text-xs mt-1.5 max-w-xl mx-auto">
            Clique em cada pergunta para expandir e ler a resposta explicada de forma transparente para você.
          </p>
        </div>

        <FAQSection id="landing-standard-faqs" items={content.faqs} />
      </section>

      {/* 💫 SEÇÃO FINAL DE FECHAMENTO */}
      <section id="fechamento-final" className="content-auto py-12 sm:py-24 bg-gradient-to-b from-slate-950 to-slate-900 text-white px-4 md:px-8 text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,_var(--tw-gradient-stops))] from-emerald-900/10 via-slate-950/40 to-slate-900 pointer-events-none"></div>
        <div className="max-w-3xl mx-auto space-y-6 sm:space-y-8 relative z-10">
          
          <div className="space-y-2">
            <span className="text-emerald-400 text-[10px] sm:text-xs font-black uppercase tracking-wider block">ÚLTIMA CHANCE EM PROMOÇÃO</span>
            <h2 className="text-xl sm:text-3.5xl md:text-4.5xl font-black uppercase tracking-tight font-sans">
              Sua Transformação Pode Começar Hoje
            </h2>
            <p className="text-slate-300 text-[11px] sm:text-xs md:text-sm lg:text-base leading-relaxed">
              Diga adeus ao efeito sanfona, à baixa autoestima e à falta de resultados. Garanta sua vaga hoje mesmo no Método Manjaro Natural de forma segura e tome as rédeas da sua saúde.
            </p>
          </div>

          <div className="pt-2 sm:pt-4 flex flex-col items-center">
            <a
              href="#oferta"
              className="w-full max-w-lg bg-gradient-to-r from-emerald-600 via-teal-600 to-emerald-600 hover:from-emerald-500 hover:to-teal-500 text-white font-black text-sm sm:text-base md:text-lg py-3.5 px-6 sm:py-5 sm:px-8 rounded-xl sm:rounded-2xl flex items-center justify-center gap-2 transition-transform shadow-xl hover:scale-105 active:scale-95 animate-pulse-emerald uppercase tracking-wider"
            >
              QUERO GARANTIR MINHA VAGA AGORA
              <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 flex-shrink-0" />
            </a>
            
            <div className="text-red-500 text-[10px] sm:text-xs font-extrabold uppercase tracking-wide mt-3 flex items-center justify-center gap-1">
              <span>⚠️ Oferta promocional por tempo limitado.</span>
            </div>
          </div>

        </div>
      </section>

  {/* FOOTER & ACCREDITATIONS & LEGAL DISCLAIMER */}
      <footer id="colophon" className="bg-slate-950 text-slate-500 py-10 sm:py-16 px-4 md:px-8 text-[11px] sm:text-xs border-t border-slate-900">
        <div className="max-w-4xl mx-auto text-center space-y-4 sm:space-y-6 flex flex-col items-center">
          
          <div className="flex flex-col items-center gap-2 mb-1 sm:mb-2">
            <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full overflow-hidden border-2 border-emerald-500/30 bg-white flex items-center justify-center shadow-lg p-0.5">
              <img 
                src="/logo.svg" 
                alt="Logo EvoluaFit" 
                className="w-full h-full object-contain"
                loading="lazy"
                decoding="async"
                referrerPolicy="no-referrer"
              />
            </div>
            <span className="text-base sm:text-lg font-black tracking-tight text-white font-sans">
              Evolua<span className="text-emerald-400">Fit</span>
            </span>
          </div>

          <p className="font-bold text-slate-300">
            EvoluaFit • Todos os direitos reservados {new Date().getFullYear()}
          </p>
          
          <p className="max-w-3xl mx-auto leading-relaxed text-slate-600/85 text-[10px] sm:text-[11px]">
            <strong>AVISO LEGAL:</strong> Os resultados do Método Manjaro Natural 25 Dias variam de acordo com as características biométricas de cada organismo. A reeducação alimentar é benéfica e segura, mas recomendamos que consulte seu nutricionista ou médico antes de iniciar novos protocolos de restrição ou chás detox intensificados, principalmente se possuir alguma comorbidade prévia diagnosticada.
          </p>

          <div className="flex justify-center items-center gap-3 sm:gap-4 text-[10px] sm:text-[11px] text-slate-600">
            <a href="#oferta" className="hover:text-slate-400">Políticas de Privacidade</a>
            <span>•</span>
            <a href="#oferta" className="hover:text-slate-400 font-bold">Termos de Uso</a>
            <span>•</span>
            <a href="#faq" className="hover:text-slate-400">Dúvidas</a>
          </div>

          <p className="text-[9px] sm:text-[10px] text-slate-700">
            *Este site não possui afiliação oficial com o Facebook Inc. ou com a marca registrada Facebook.
          </p>

        </div>
      </footer>

      {/* ⚙️ LIVE EDITOR COMPONENT SIDEBAR */}
      <LiveEditor
        id="control-sidebar-sales"
        isOpen={isEditorOpen}
        onClose={() => setIsEditorOpen(false)}
        content={content}
        onChange={handleContentChange}
        onReset={handleReset}
      />

      {/* 💳 CAKTO PIX CHECKOUT MODAL */}
      <CaktoCheckoutModal
        isOpen={isCaktoModalOpen}
        onClose={() => setIsCaktoModalOpen(false)}
        productName={content.productName}
        price={content.priceDiscounted}
        checkoutUrl={content.checkoutUrl || "https://pay.cakto.com.br/pm8j3dv_977099"}
      />

      {/* 🔔 NOTIFICAÇÃO FLUTUANTE DE COMPRAS RECENTES */}
      <RecentSaleNotification />

      {/* 🎉 TELA INICIAL DE ENTRADA / MODAL DE CONDIÇÃO ESPECIAL */}
      <WelcomeOfferModal productName={content.productName || "Método Evolua Fit"} />

    </div>
  );
}

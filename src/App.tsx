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

// @ts-ignore
import logoUrl from './assets/images/logo_manjaro_natural_1781820718710.jpg';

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
      default:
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
    }
  }, [content.primaryColor]);

  return (
    <div id="home-sales-root" className="min-h-screen bg-slate-50 font-sans text-slate-800 selection:bg-purple-200 selection:text-purple-900 leading-relaxed scroll-smooth">
      
      {/* Dynamic Header Notification Ribbon */}
      {content.showNotification && (
        <div id="top-notification-ribbon" className="bg-gradient-to-r from-purple-800 via-indigo-900 to-purple-800 py-2.5 px-4 text-center text-white text-xs font-bold leading-normal flex flex-wrap items-center justify-center gap-3 shadow-md border-b border-purple-700/50">
          <span>{content.notificationText}</span>
          <div className="bg-black/20 px-2.5 py-0.5 rounded-full text-[11px] font-mono whitespace-nowrap flex items-center gap-1 border border-white/10">
            <Clock className="w-3.5 h-3.5 text-yellow-300 animate-spin-slow" />
            OFERTA EXPIRA EM: <RibbonCountdownString />
          </div>
        </div>
      )}



      {/* Beautiful High-Converting Premium Navigation Bar with user logo slot */}
      <nav className="bg-slate-950 border-b border-slate-900 py-4 px-4 sm:px-6 md:px-8 relative z-20">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            {/* Elegant Logo Image */}
            <div className="w-11 h-11 rounded-full overflow-hidden border border-white/20 bg-white flex items-center justify-center shadow-lg transition-transform duration-300 hover:scale-105">
              <img 
                src={logoUrl} 
                alt="Logo Método Manjaro Natural" 
                className="w-full h-full object-cover scale-[1.05]"
                referrerPolicy="no-referrer"
              />
            </div>
            <div>
              <span className="font-extrabold text-base tracking-widest text-white uppercase text-transparent bg-clip-text bg-gradient-to-r from-white via-slate-100 to-purple-400 block sm:inline">
                MÉTODO MANJARO
              </span>
              <span className="text-[10px] block font-mono text-purple-400 tracking-widest font-black uppercase">
                NATURAL 25 DIAS
              </span>
            </div>
          </div>
          <div className="hidden sm:flex items-center gap-5 text-xs text-slate-400 font-semibold tracking-wide">
            <a href="#problemas" className="hover:text-white transition-colors">O Problema</a>
            <a href="#apresentacao" className="hover:text-white transition-colors">O Método</a>
            <a href="#beneficios" className="hover:text-white transition-colors">Benefícios</a>
            <a href="#bonus" className="hover:text-white transition-colors">Bônus VIP</a>
            <a href="#faq" className="hover:text-white transition-colors">Perguntas</a>
          </div>
          <a
            href="#oferta"
            className="bg-purple-600 hover:bg-purple-700 text-white text-[11px] sm:text-xs font-black uppercase tracking-wider px-4 py-2.5 rounded-xl transition-all shadow-md active:scale-95"
          >
            Quero Começar
          </a>
        </div>
      </nav>

      {/* Primary Hero Presentation */}
      <header id="masthead" className="bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 text-white pt-8 pb-14 sm:pt-12 sm:pb-24 px-4 md:px-8 border-b border-slate-900 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-purple-900/15 via-slate-950/40 to-slate-950 pointer-events-none"></div>
        
        <div className="max-w-4xl mx-auto relative z-10">
          
          {/* Real-time page viewers badge - Aligned Right */}
          <div className="flex justify-end mb-6">
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 bg-[#131d24] border border-emerald-500/30 rounded-full shadow-inner shadow-black/80">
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
            
            {/* Logo badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-purple-950/40 rounded-full border border-purple-500/25 shadow-inner">
            <Flame className="w-3.5 h-3.5 text-purple-400 animate-pulse" />
            <span className="text-[9px] sm:text-xs font-extrabold tracking-widest text-purple-400 uppercase">
              {content.headlineHighlight} • De R$89,90 por apenas R$19,90
            </span>
          </div>

          {/* Epic Main Headline Copy */}
          <h1 id="headline-main" className="text-2xl sm:text-3.5xl md:text-5xl lg:text-5.5xl font-black tracking-tight leading-tight uppercase text-white">
            {content.headlineMain}
          </h1>

          {/* Subheadline hook */}
          <p id="headline-sub" className="text-slate-300 text-xs sm:text-sm md:text-lg font-normal leading-relaxed max-w-3xl mx-auto">
            {content.subheadline}
          </p>
          {/* Trust points underneath headline */}
          <div id="vsl-trustpoints" className="pt-6 grid grid-cols-2 md:grid-cols-4 gap-3 text-slate-400 text-[10px] sm:text-xs text-center border-t border-slate-800/60 max-w-3xl mx-auto">
            <span className="flex items-center justify-center gap-1.5"><ShieldCheck className="w-3.5 h-3.5 text-purple-400" /> Acesso Seguro SSL</span>
            <span className="flex items-center justify-center gap-1.5"><Sparkles className="w-3.5 h-3.5 text-purple-400" /> Método Natural</span>
            <span className="flex items-center justify-center gap-1.5"><Lock className="w-3.5 h-3.5 text-purple-400" /> Privacidade Protegida</span>
            <span className="flex items-center justify-center gap-1.5"><FileCheck2 className="w-3.5 h-3.5 text-purple-400" /> Compra Garantida</span>
          </div>

          {/* Simple CTA underneath VSL (Replicating exact pricing style from the user image) */}
          <div className="pt-6 flex flex-col items-center w-full">
            <div className="w-full max-w-2xl bg-[#110f12] border-2 border-slate-800/80 rounded-2xl sm:rounded-[32px] p-4 sm:p-6 md:p-10 shadow-2xl relative text-center">
              
              {/* Header Warning */}
              <div className="space-y-0.5 sm:space-y-1">
                <div className="text-[11px] sm:text-sm md:text-base font-black uppercase text-yellow-400 tracking-wide">
                  ⚠️ <span className="text-[#ff3b30]">ATENÇÃO</span> – VOCÊ NÃO VERÁ ESSA OFERTA NOVAMENTE
                </div>
                <div className="text-[9px] sm:text-xs md:text-sm font-black uppercase text-yellow-400">
                  APROVEITE, POIS É SOMENTE PARA AS 10 PRIMEIRAS
                </div>
              </div>

              {/* Sub-header text */}
              <p className="text-[9px] sm:text-xs font-bold text-slate-300 uppercase tracking-widest mt-4 sm:mt-6">
                Oferta por tempo limitado, logo menos encerrará...
              </p>

              {/* 24-hr Countdown digits centered */}
              <div className="my-3 sm:my-4">
                <HeroCountdownBox />
              </div>

              {/* Pricing breakdown */}
              <div className="space-y-1 sm:space-y-2 select-none">
                <p className="text-xs sm:text-base md:text-xl font-bold text-slate-100 uppercase tracking-tight">
                  Promoção limitada de <span className="relative inline-block font-black text-white px-0.5 inline-flex items-center">
                    <span className="line-through decoration-[#ff3b30] decoration-[2px] sm:decoration-[3px]">R$ 89,90</span>
                    <span className="absolute inset-x-0 h-[1.5px] sm:h-[2.5px] bg-[#ff3b30] rotate-[-12deg] transform origin-center"></span>
                    <span className="absolute inset-x-0 h-[1.5px] sm:h-[2.5px] bg-[#ff3b30] rotate-[12deg] transform origin-center"></span>
                  </span> por
                </p>
                
                <p className="text-lg sm:text-3.5xl font-black text-white uppercase tracking-tight flex flex-wrap items-center justify-center gap-1.5 pt-0.5">
                  <span>Apenas</span>
                  <span className="text-[#d8f030] relative inline-block px-1 font-black pb-0.5">
                    4X de R$ 5,77
                    {/* Hand-drawn underline/accent simulator */}
                    <span className="absolute left-0 right-0 -bottom-1 h-[2px] sm:h-[3px] bg-[#d8f030]/50 rounded-full"></span>
                  </span>
                </p>

                <p className="text-2xl sm:text-5xl md:text-[52px] font-black text-white tracking-tight pt-1 sm:pt-2">
                  ou R$ 19,90 á vista
                </p>
              </div>

            </div>

            <a 
              href="#oferta"
              className="w-[210px] sm:w-full sm:max-w-lg bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-extrabold text-[10px] sm:text-base md:text-lg py-2.5 sm:py-5 px-4 sm:px-8 rounded-lg sm:rounded-2xl flex items-center justify-center gap-1.5 transition-transform shadow-xl hover:scale-105 active:scale-95 animate-pulse-purple uppercase tracking-wider mt-3 sm:mt-6 whitespace-nowrap"
            >
              QUERO COMEÇAR AGORA
              <ArrowRight className="w-3.5 h-3.5 sm:w-5 sm:h-5 flex-shrink-0" />
            </a>
            <span className="text-[9px] text-slate-500 mt-2.5 font-mono tracking-widest uppercase">
              🔒 PAGAMENTO ÚNICO • SEM MENSALIDADES • LIBERAÇÃO IMEDIATA
            </span>
          </div>
          </div>
        </div>
      </header>

      {/* 📸 NOVO ELEMENTO DE FEEDBACKS DO TOPO (ACIMA DO PORQUE A MAIORIA) - FUNDO EM BRANCO */}
      <section id="feedback-topo" className="py-10 sm:py-20 bg-white text-slate-800 border-b border-slate-100 relative">
        <div className="max-w-5xl mx-auto px-4 md:px-8 text-center relative z-10 space-y-4 sm:space-y-6">
          <div className="text-center space-y-1.5 sm:space-y-2">
            <span className="text-purple-600 text-[10px] sm:text-xs font-black tracking-widest uppercase block animate-pulse">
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
      <section id="problemas" className="content-auto py-12 sm:py-24 px-4 md:px-8 bg-slate-900 text-white relative border-b border-indigo-950">
        <div className="absolute top-0 left-0 right-0 h-16 sm:h-24 bg-gradient-to-b from-slate-950 to-transparent pointer-events-none"></div>
        <div className="max-w-4xl mx-auto">
          
          <div className="text-center mb-8 sm:mb-16 space-y-2 sm:space-y-3">
            <span className="text-red-500 text-[10px] sm:text-xs font-black tracking-widest uppercase flex items-center justify-center gap-1.5">
              <AlertTriangle className="w-3.5 h-3.5" /> VOCÊ JÁ PASSOU POR ISSO?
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
            
            <div className="bg-slate-950/60 p-2 sm:p-6 rounded-xl sm:rounded-2.5xl border border-red-500/10 flex flex-col gap-2 sm:gap-4">
              <div className="w-7 h-7 sm:w-10 sm:h-10 rounded-lg bg-red-600/10 text-red-500 flex items-center justify-center flex-shrink-0 font-bold border border-red-500/20">
                <Ban className="w-4 h-4 sm:w-5 sm:h-5" />
              </div>
              <div>
                <h3 className="text-white font-extrabold text-[10px] sm:text-base mb-0.5 sm:mb-1 leading-tight">Falta de Resultados</h3>
                <p className="text-slate-400 text-[8.5px] sm:text-xs leading-normal sm:leading-relaxed">Fazer dietas restritivas cansativas por semanas para perder apenas algumas gramas e depois estagnar totalmente.</p>
              </div>
            </div>

            <div className="bg-slate-950/60 p-2 sm:p-6 rounded-xl sm:rounded-2.5xl border border-red-500/10 flex flex-col gap-2 sm:gap-4">
              <div className="w-7 h-7 sm:w-10 sm:h-10 rounded-lg bg-red-600/10 text-red-500 flex items-center justify-center flex-shrink-0 font-bold border border-red-500/20">
                <TrendingUp className="w-4 h-4 sm:w-5 sm:h-5 rotate-180" />
              </div>
              <div>
                <h3 className="text-white font-extrabold text-[10px] sm:text-base mb-0.5 sm:mb-1 leading-tight">Efeito Sanfona</h3>
                <p className="text-slate-400 text-[8.5px] sm:text-xs leading-normal sm:leading-relaxed">Emagrecer com muito sofrimento e recuperar todo o peso (ou até mais) logo na primeira semana de pausa.</p>
              </div>
            </div>

            <div className="bg-slate-950/60 p-2 sm:p-6 rounded-xl sm:rounded-2.5xl border border-red-500/10 flex flex-col gap-2 sm:gap-4">
              <div className="w-7 h-7 sm:w-10 sm:h-10 rounded-lg bg-red-600/10 text-red-500 flex items-center justify-center flex-shrink-0 font-bold border border-red-500/20">
                <Heart className="w-4 h-4 sm:w-5 sm:h-5" />
              </div>
              <div>
                <h3 className="text-white font-extrabold text-[10px] sm:text-base mb-0.5 sm:mb-1 leading-tight">Baixa Autoestima</h3>
                <p className="text-slate-400 text-[8.5px] sm:text-xs leading-normal sm:leading-relaxed">Evitar espelhos, sentir vergonha ao colocar biquíni ou sunga perto das pessoas e não se sentir confiante com o próprio corpo.</p>
              </div>
            </div>

            <div className="bg-slate-950/60 p-2 sm:p-6 rounded-xl sm:rounded-2.5xl border border-red-500/10 flex flex-col gap-2 sm:gap-4">
              <div className="w-7 h-7 sm:w-10 sm:h-10 rounded-lg bg-red-600/10 text-red-500 flex items-center justify-center flex-shrink-0 font-bold border border-red-500/20">
                <Zap className="w-4 h-4 sm:w-5 sm:h-5 opacity-50" />
              </div>
              <div>
                <h3 className="text-white font-extrabold text-[10px] sm:text-base mb-0.5 sm:mb-1 leading-tight">Falta de Energia</h3>
                <p className="text-slate-400 text-[8.5px] sm:text-xs leading-normal sm:leading-relaxed">Acordar cansado, sentir fadiga crônica ao longo do dia e não ter disposição nem para as tarefas mais básicas da rotina.</p>
              </div>
            </div>

            <div className="bg-slate-950/60 p-2 sm:p-6 rounded-xl sm:rounded-2.5xl border border-red-500/10 flex flex-col gap-2 sm:gap-4">
              <div className="w-7 h-7 sm:w-10 sm:h-10 rounded-lg bg-red-600/10 text-red-500 flex items-center justify-center flex-shrink-0 font-bold border border-red-500/20">
                <Activity className="w-4 h-4 sm:w-5 sm:h-5" />
              </div>
              <div>
                <h3 className="text-white font-extrabold text-[10px] sm:text-base mb-0.5 sm:mb-1 leading-tight">Roupas Apertadas</h3>
                <p className="text-slate-400 text-[8.5px] sm:text-xs leading-normal sm:leading-relaxed">Sentir-se extremamente desconfortável com aquela calça favorita que simplesmente não passa mais do quadril.</p>
              </div>
            </div>

            <div className="bg-slate-950/60 p-2 sm:p-6 rounded-xl sm:rounded-2.5xl border border-red-500/5 flex flex-col gap-2 sm:gap-4">
              <div className="w-7 h-7 sm:w-10 sm:h-10 rounded-lg bg-red-600/10 text-red-500 flex items-center justify-center flex-shrink-0 font-bold border border-red-500/20">
                <Ban className="w-4 h-4 sm:w-5 sm:h-5" />
              </div>
              <div>
                <h3 className="text-white font-extrabold text-[10px] sm:text-base mb-0.5 sm:mb-1 leading-tight">Frustração com Dietas</h3>
                <p className="text-slate-400 text-[8.5px] sm:text-xs leading-normal sm:leading-relaxed">A sensação de fracasso ao tentar seguir cardápios caros com ingredientes inacessíveis e desistir na metade.</p>
              </div>
            </div>

          </div>

          {/* Empathy statement */}
          <div className="mt-8 sm:mt-12 bg-red-950/20 border border-red-500/20 p-4 sm:p-8 rounded-2xl sm:rounded-3xl text-center">
            <p className="text-slate-100 text-xs sm:text-base leading-relaxed max-w-3xl mx-auto font-medium">
              💡 <strong>A verdade que ninguém te conta:</strong> O problema zero não é falta de esforço ou força de vontade de sua parte. O erro está em forçar o seu corpo a seguir dietas restritivas extremas que sabotam e desaceleram o seu próprio metabolismo sob estresse.
            </p>
          </div>

        </div>
      </section>

      {/* 📊 INTERACTIVE PROJECTION CALCULATOR SECTION */}
      <section id="diagnostic-calc" className="content-auto py-6 sm:py-20 px-3 sm:px-4 md:px-8 bg-slate-950 text-white relative border-b border-slate-900">
        <div className="max-w-4xl mx-auto text-center mb-4 sm:mb-10">
          <span className="text-[10px] sm:text-xs font-black uppercase tracking-widest text-purple-400 mb-0.5 sm:mb-2 block">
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
            <span className="text-purple-600 text-[10px] sm:text-xs font-black tracking-widest uppercase block">CONCEITO INOVADOR</span>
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
              <div className="p-1 sm:p-2 bg-purple-100 rounded-lg text-purple-600 font-bold text-[8px] sm:text-xs font-mono">01</div>
              <div>
                <h4 className="font-extrabold text-slate-800 text-[9px] sm:text-xs md:text-sm uppercase leading-tight">Estratégias</h4>
                <p className="text-slate-500 text-[8px] sm:text-xs mt-0.5 sm:mt-1 leading-normal">Alimentos baixos em açúcar/índice glicêmico.</p>
              </div>
            </div>

            <div className="bg-slate-50 p-2 sm:p-5 rounded-xl sm:rounded-2xl border border-slate-100 flex flex-col items-center text-center gap-1 sm:gap-3">
              <div className="p-1 sm:p-2 bg-purple-100 rounded-lg text-purple-600 font-bold text-[8px] sm:text-xs font-mono">02</div>
              <div>
                <h4 className="font-extrabold text-slate-800 text-[9px] sm:text-xs md:text-sm uppercase leading-tight font-sans">Hábitos</h4>
                <p className="text-slate-500 text-[8px] sm:text-xs mt-0.5 sm:mt-1 leading-normal">Rotinas fáceis para desinchar e regular o corpo.</p>
              </div>
            </div>

            <div className="bg-slate-50 p-2 sm:p-5 rounded-xl sm:rounded-2xl border border-slate-100 flex flex-col items-center text-center gap-1 sm:gap-3">
              <div className="p-1 sm:p-2 bg-purple-100 rounded-lg text-purple-600 font-bold text-[8px] sm:text-xs font-mono">03</div>
              <div>
                <h4 className="font-extrabold text-slate-800 text-[9px] sm:text-xs md:text-sm uppercase leading-tight font-sans">Organização</h4>
                <p className="text-slate-500 text-[8px] sm:text-xs mt-0.5 sm:mt-1 leading-normal">Guias rápidos focados em praticidade digestiva.</p>
              </div>
            </div>

            <div className="bg-slate-50 p-2 sm:p-5 rounded-xl sm:rounded-2xl border border-slate-100 flex flex-col items-center text-center gap-1 sm:gap-3">
              <div className="p-1 sm:p-2 bg-purple-100 rounded-lg text-purple-600 font-bold text-[8px] sm:text-xs font-mono">04</div>
              <div>
                <h4 className="font-extrabold text-slate-800 text-[9px] sm:text-xs md:text-sm uppercase leading-tight font-sans">Compulsão</h4>
                <p className="text-slate-500 text-[8px] sm:text-xs mt-0.5 sm:mt-1 leading-normal">Nutrição inteligente para silenciar doces.</p>
              </div>
            </div>

            <div className="bg-slate-50 p-2 sm:p-5 rounded-xl sm:rounded-2xl border border-slate-100 flex flex-col items-center text-center gap-1 sm:gap-3">
              <div className="p-1 sm:p-2 bg-purple-100 rounded-lg text-purple-600 font-bold text-[8px] sm:text-xs font-mono">05</div>
              <div>
                <h4 className="font-extrabold text-slate-800 text-[9px] sm:text-xs md:text-sm uppercase leading-tight font-sans">Ancestrais</h4>
                <p className="text-slate-500 text-[8px] sm:text-xs mt-0.5 sm:mt-1 leading-normal">Uso de chás funcionais aceleradores.</p>
              </div>
            </div>
          </div>

          {/* Visual reassurance banner below cards */}
          <div className="bg-slate-900 text-white rounded-2xl sm:rounded-3xl p-4 sm:p-8 relative overflow-hidden border border-slate-800 shadow-xl flex flex-col md:flex-row items-center justify-between gap-4 sm:gap-6 self-stretch">
            <div className="absolute top-0 right-0 -mr-16 -mt-16 w-36 h-36 bg-purple-500/10 rounded-full blur-3xl"></div>
            
            <div className="space-y-2.5 sm:space-y-4 flex-1">
              <div className="inline-flex py-1 px-2.5 bg-purple-500/20 rounded-lg border border-purple-500/30 text-purple-300 text-[9px] sm:text-[10px] uppercase font-extrabold font-mono tracking-widest">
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
              <Check className="w-4 h-4 sm:w-5 sm:h-5 text-purple-400 flex-shrink-0" />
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
                <span className="text-[8px] sm:text-[9px] uppercase font-bold text-purple-600 block mb-1">DIAS 1 A 7</span>
                <h4 className="font-extrabold text-slate-800 text-[10px] sm:text-xs md:text-sm mb-1 sm:mb-1.5 leading-tight">{content.phase1Title}</h4>
                <p className="text-slate-500 text-[8.5px] sm:text-xs leading-normal sm:leading-relaxed">{content.phase1Desc}</p>
              </div>
              <div className="bg-slate-50 p-2 sm:p-6 rounded-xl sm:rounded-2xl border border-slate-100">
                <span className="text-[8px] sm:text-[9px] uppercase font-bold text-purple-600 block mb-1">DIAS 8 A 18</span>
                <h4 className="font-extrabold text-slate-800 text-[10px] sm:text-xs md:text-sm mb-1 sm:mb-1.5 leading-tight">{content.phase2Title}</h4>
                <p className="text-slate-500 text-[8.5px] sm:text-xs leading-normal sm:leading-relaxed">{content.phase2Desc}</p>
              </div>
              <div className="bg-slate-50 p-2 sm:p-6 rounded-xl sm:rounded-2xl border border-slate-100">
                <span className="text-[8px] sm:text-[9px] uppercase font-bold text-purple-600 block mb-1">DIAS 19 A 25</span>
                <h4 className="font-extrabold text-slate-800 text-[10px] sm:text-xs md:text-sm mb-1 sm:mb-1.5 leading-tight">{content.phase3Title}</h4>
                <p className="text-slate-500 text-[8.5px] sm:text-xs leading-normal sm:leading-relaxed">{content.phase3Desc}</p>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* 📸 SEGUNDO ELEMENTO DE IMAGEM DO SITE (PRODUTO E APRESENTAÇÃO MULTI-DISPOSITIVOS MOCKUPS) */}
      <MultiDeviceMockup imageUrl="https://i.ibb.co/5gBC2xhM/IMG2SITE.png" />

      {/* 🛡️ SEÇÃO BENEFÍCIOS */}
      <section id="beneficios" className="content-auto py-12 sm:py-24 px-4 md:px-8 bg-slate-50 border-b border-slate-200/40 relative">
        <div className="max-w-4xl mx-auto">
          
          <div className="text-center mb-10 sm:mb-16 space-y-2">
            <span className="text-purple-600 text-[10px] sm:text-xs font-black tracking-widest uppercase">RESULTADOS GARANTIDOS</span>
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
              <div className="w-6 h-6 sm:w-12 sm:h-12 rounded-full bg-purple-50 text-purple-600 flex items-center justify-center border border-purple-100 shrink-0">
                <Check className="w-3.5 h-3.5 sm:w-6 sm:h-6" />
              </div>
              <div>
                <h4 className="font-extrabold text-slate-800 text-[9px] sm:text-sm uppercase leading-tight">Controle Alimentar</h4>
                <p className="text-slate-500 text-[8px] sm:text-xs mt-0.5 sm:mt-2 leading-normal sm:leading-relaxed">Aprenda a controlar o ímpeto de comer fora dos horários.</p>
              </div>
            </div>

            <div className="bg-white p-2 sm:p-6 rounded-xl sm:rounded-2xl border border-slate-150 shadow-sm flex flex-col gap-1.5 sm:gap-3.5 text-center items-center">
              <div className="w-6 h-6 sm:w-12 sm:h-12 rounded-full bg-purple-50 text-purple-600 flex items-center justify-center border border-purple-100 shrink-0">
                <Check className="w-3.5 h-3.5 sm:w-6 sm:h-6" />
              </div>
              <div>
                <h4 className="font-extrabold text-slate-800 text-[9px] sm:text-sm uppercase leading-tight">Menos Compulsão</h4>
                <p className="text-slate-500 text-[8px] sm:text-xs mt-0.5 sm:mt-2 leading-normal sm:leading-relaxed">Fim de tarde sem crises de busca por doces ou industrializados.</p>
              </div>
            </div>

            <div className="bg-white p-2 sm:p-6 rounded-xl sm:rounded-2xl border border-slate-150 shadow-sm flex flex-col gap-1.5 sm:gap-3.5 text-center items-center">
              <div className="w-6 h-6 sm:w-12 sm:h-12 rounded-full bg-purple-50 text-purple-600 flex items-center justify-center border border-purple-100 shrink-0">
                <Check className="w-3.5 h-3.5 sm:w-6 sm:h-6" />
              </div>
              <div>
                <h4 className="font-extrabold text-slate-800 text-[9px] sm:text-sm uppercase leading-tight">Mais Disposição</h4>
                <p className="text-slate-500 text-[8px] sm:text-xs mt-0.5 sm:mt-2 leading-normal sm:leading-relaxed">Sensação de leveza abdominal e energia matinal constante.</p>
              </div>
            </div>

            <div className="bg-white p-2 sm:p-6 rounded-xl sm:rounded-2xl border border-slate-150 shadow-sm flex flex-col gap-1.5 sm:gap-3.5 text-center items-center">
              <div className="w-6 h-6 sm:w-12 sm:h-12 rounded-full bg-purple-50 text-purple-600 flex items-center justify-center border border-purple-100 shrink-0">
                <Check className="w-3.5 h-3.5 sm:w-6 sm:h-6" />
              </div>
              <div>
                <h4 className="font-extrabold text-slate-800 text-[9px] sm:text-sm uppercase leading-tight">Mais Energia</h4>
                <p className="text-slate-500 text-[8px] sm:text-xs mt-0.5 sm:mt-2 leading-normal sm:leading-relaxed">Melhoria drástica em seu rendimento e foco diários.</p>
              </div>
            </div>

            <div className="bg-white p-2 sm:p-6 rounded-xl sm:rounded-2xl border border-slate-150 shadow-sm flex flex-col gap-1.5 sm:gap-3.5 text-center items-center">
              <div className="w-6 h-6 sm:w-12 sm:h-12 rounded-full bg-purple-50 text-purple-600 flex items-center justify-center border border-purple-100 shrink-0">
                <Check className="w-3.5 h-3.5 sm:w-6 sm:h-6" />
              </div>
              <div>
                <h4 className="font-extrabold text-slate-800 text-[9px] sm:text-sm uppercase leading-tight">Hábitos Leves</h4>
                <p className="text-slate-500 text-[8px] sm:text-xs mt-0.5 sm:mt-2 leading-normal sm:leading-relaxed">Rotina reestruturada sem sofrimento ou restrições extremas.</p>
              </div>
            </div>

            <div className="bg-white p-2 sm:p-6 rounded-xl sm:rounded-2xl border border-slate-150 shadow-sm flex flex-col gap-1.5 sm:gap-3.5 text-center items-center">
              <div className="w-6 h-6 sm:w-12 sm:h-12 rounded-full bg-purple-50 text-purple-600 flex items-center justify-center border border-purple-100 shrink-0">
                <Check className="w-3.5 h-3.5 sm:w-6 sm:h-6" />
              </div>
              <div>
                <h4 className="font-extrabold text-slate-800 text-[9px] sm:text-sm uppercase leading-tight">Mais Autoestima</h4>
                <p className="text-slate-500 text-[8px] sm:text-xs mt-0.5 sm:mt-2 leading-normal sm:leading-relaxed">Sentir-se bem ao se olhar no espelho com suas roupas favoritas.</p>
              </div>
            </div>

            <div className="bg-white p-2 sm:p-6 rounded-xl sm:rounded-2xl border border-slate-150 shadow-sm flex flex-col gap-1.5 sm:gap-3.5 text-center items-center">
              <div className="w-6 h-6 sm:w-12 sm:h-12 rounded-full bg-purple-50 text-purple-600 flex items-center justify-center border border-purple-100 shrink-0">
                <Check className="w-3.5 h-3.5 sm:w-6 sm:h-6" />
              </div>
              <div>
                <h4 className="font-extrabold text-slate-800 text-[9px] sm:text-sm uppercase leading-tight">Relação Saudável</h4>
                <p className="text-slate-500 text-[8px] sm:text-xs mt-0.5 sm:mt-2 leading-normal sm:leading-relaxed">Fim do ciclo de culpa alimentar. Equilíbrio de nutrientes puros.</p>
              </div>
            </div>

            <div className="bg-white p-2 sm:p-6 rounded-xl sm:rounded-2xl border border-slate-150 shadow-sm flex flex-col gap-1.5 sm:gap-3.5 text-center items-center">
              <div className="w-6 h-6 sm:w-12 sm:h-12 rounded-full bg-purple-50 text-purple-600 flex items-center justify-center border border-purple-100 shrink-0">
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
            <span className="text-[10px] sm:text-xs font-black uppercase tracking-widest text-purple-600 mb-1.5 sm:mb-2 block">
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
      <section id="selos-manjaro" className="content-auto py-12 sm:py-24 px-4 bg-zinc-950 text-white relative border-t border-b border-purple-900/40 overflow-hidden select-none">
        
        {/* Glowing Ambient Spotlights in the background to lift the dark layout premium look */}
        <div className="absolute top-1/4 left-1/4 w-[400px] h-[400px] bg-purple-600/10 rounded-full blur-[120px] pointer-events-none"></div>
        <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-emerald-600/5 rounded-full blur-[140px] pointer-events-none"></div>

        {/* Scattered Brand Logos Background Wallpaper in high visibility */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden select-none z-0 opacity-[0.12]">
          <div className="absolute -top-10 -left-10 w-44 h-44 rotate-12 transition-transform duration-1000 hover:rotate-45">
            <img src={logoUrl} alt="" className="w-full h-full object-contain rounded-full shadow-2xl border-4 border-purple-500/20" loading="lazy" decoding="async" referrerPolicy="no-referrer" />
          </div>
          <div className="absolute -bottom-10 -right-10 w-52 h-52 -rotate-12 transition-transform duration-1000 hover:-rotate-45">
            <img src={logoUrl} alt="" className="w-full h-full object-contain rounded-full shadow-2xl border-4 border-emerald-500/20" loading="lazy" decoding="async" referrerPolicy="no-referrer" />
          </div>
        </div>

        <div className="max-w-5xl mx-auto relative z-10">
          
          <div className="text-center mb-10 sm:mb-16 animate-fade-in-up">
            <span className="text-[10px] font-black uppercase tracking-widest text-[#A855F7] bg-purple-950/70 px-3.5 py-1.5 rounded-full border-2 border-purple-500/40 mb-3 inline-flex items-center gap-1.5 shadow-lg shadow-purple-500/10">
              <span className="w-1.5 h-1.5 rounded-full bg-purple-400 animate-ping"></span>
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
          <div className="bg-gradient-to-r from-zinc-900 via-zinc-900 to-purple-950/30 rounded-2xl sm:rounded-3xl border-2 border-purple-500/40 p-4 sm:p-6 md:p-8 mb-8 sm:mb-12 shadow-2xl relative overflow-hidden flex flex-col md:flex-row items-center gap-4 sm:gap-6 md:gap-8">
            
            {/* Ambient inner glow */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/10 rounded-full blur-2xl pointer-events-none"></div>
            
            {/* Glowing Golden-Laurel Circular Seal of the Brand Logo */}
            <div className="relative flex-shrink-0">
              <div className="w-20 h-20 sm:w-28 sm:h-28 rounded-full p-0.5 sm:p-1 bg-gradient-to-tr from-yellow-500 via-purple-500 to-purple-800 animate-spin-slow">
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
            <div className="bg-zinc-900/80 p-2 sm:p-6 rounded-xl sm:rounded-3xl border-2 border-slate-800/80 hover:border-purple-500/60 flex flex-col items-center text-center space-y-1.5 sm:space-y-4 hover:-translate-y-1 transition-all duration-300 shadow-xl group">
              <div className="relative">
                {/* Visual Ring around custom embedded logo */}
                <div className="w-9 h-9 sm:w-20 sm:h-20 rounded-full p-0.5 sm:p-1 bg-gradient-to-tr from-purple-600 to-indigo-600 shadow-lg shadow-purple-500/10 group-hover:scale-105 transition-transform duration-300 flex items-center justify-center">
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
            <div className="bg-zinc-900/80 p-2 sm:p-6 rounded-xl sm:rounded-3xl border-2 border-slate-800/80 hover:border-purple-500/60 flex flex-col items-center text-center space-y-1.5 sm:space-y-4 hover:-translate-y-1 transition-all duration-300 shadow-xl group">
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
            <div className="bg-zinc-900/80 p-2 sm:p-6 rounded-xl sm:rounded-3xl border-2 border-slate-800/80 hover:border-purple-500/60 flex flex-col items-center text-center space-y-1.5 sm:space-y-4 hover:-translate-y-1 transition-all duration-300 shadow-xl group">
              <div className="relative">
                {/* Visual Ring around custom embedded logo */}
                <div className="w-9 h-9 sm:w-20 sm:h-20 rounded-full p-0.5 sm:p-1 bg-gradient-to-tr from-blue-600 to-cyan-500 shadow-lg shadow-blue-500/10 group-hover:scale-105 transition-transform duration-300 flex items-center justify-center">
                  <div className="w-full h-full rounded-full bg-zinc-950 p-0.5 relative overflow-hidden">
                    <img src={logoUrl} alt="" className="w-full h-full object-cover rounded-full" referrerPolicy="no-referrer" />
                  </div>
                </div>
                {/* Tiny Floating Badge Icon */}
                <div className="absolute -bottom-0.5 -right-0.5 w-4 h-4 sm:w-7 sm:h-7 rounded-full bg-blue-500 text-white flex items-center justify-center shadow-lg border border-zinc-950 select-none">
                  <Lock className="w-2.5 h-2.5 sm:w-4 sm:h-4 bg-blue-500" />
                </div>
              </div>
              <div>
                <span className="text-[6px] sm:text-[9px] font-black uppercase text-blue-400 tracking-wider mb-0.5 block leading-none">Segurança Total SSL</span>
                <h4 className="font-black text-white text-[9px] sm:text-base tracking-wide uppercase leading-tight">Compra Segura</h4>
                <p className="text-slate-400 text-[8px] sm:text-xs mt-0.5 sm:mt-2 leading-normal sm:leading-relaxed">
                  Seus dados e pagamento estão 100% blindados.
                </p>
              </div>
            </div>

            {/* Seal 4 */}
            <div className="bg-zinc-900/80 p-2 sm:p-6 rounded-xl sm:rounded-3xl border-2 border-slate-800/80 hover:border-purple-500/60 flex flex-col items-center text-center space-y-1.5 sm:space-y-4 hover:-translate-y-1 transition-all duration-300 shadow-xl group">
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
            <div className="bg-zinc-900/80 p-2 sm:p-6 rounded-xl sm:rounded-3xl border-2 border-slate-800/80 hover:border-purple-500/60 flex flex-col items-center text-center space-y-1.5 sm:space-y-4 hover:-translate-y-1 transition-all duration-300 shadow-xl group">
              <div className="relative">
                {/* Visual Ring around custom embedded logo */}
                <div className="w-9 h-9 sm:w-20 sm:h-20 rounded-full p-0.5 sm:p-1 bg-gradient-to-tr from-pink-600 to-rose-500 shadow-lg shadow-pink-500/10 group-hover:scale-105 transition-transform duration-300 flex items-center justify-center">
                  <div className="w-full h-full rounded-full bg-zinc-950 p-0.5 relative overflow-hidden">
                    <img src={logoUrl} alt="" className="w-full h-full object-cover rounded-full" referrerPolicy="no-referrer" />
                  </div>
                </div>
                {/* Tiny Floating Badge Icon */}
                <div className="absolute -bottom-0.5 -right-0.5 w-4 h-4 sm:w-7 sm:h-7 rounded-full bg-rose-500 text-white flex items-center justify-center shadow-lg border border-zinc-950 select-none">
                  <Heart className="w-2.5 h-2.5 sm:w-4 sm:h-4 bg-rose-500" />
                </div>
              </div>
              <div>
                <span className="text-[6px] sm:text-[9px] font-black uppercase text-rose-400 tracking-wider mb-0.5 block leading-none">100% Puro</span>
                <h4 className="font-black text-white text-[9px] sm:text-base tracking-wide uppercase leading-tight">Zero Química</h4>
                <p className="text-slate-400 text-[8px] sm:text-xs mt-0.5 sm:mt-2 leading-normal sm:leading-relaxed">
                  Livre de efeitos colaterais ou remédios nocivos.
                </p>
              </div>
            </div>

            {/* Seal 6 */}
            <div className="bg-zinc-900/80 p-2 sm:p-6 rounded-xl sm:rounded-3xl border-2 border-slate-800/80 hover:border-purple-500/60 flex flex-col items-center text-center space-y-1.5 sm:space-y-4 hover:-translate-y-1 transition-all duration-300 shadow-xl group">
              <div className="relative">
                {/* Visual Ring around custom embedded logo */}
                <div className="w-9 h-9 sm:w-20 sm:h-20 rounded-full p-0.5 sm:p-1 bg-gradient-to-tr from-purple-500 to-pink-500 shadow-lg shadow-purple-500/10 group-hover:scale-105 transition-transform duration-300 flex items-center justify-center">
                  <div className="w-full h-full rounded-full bg-zinc-950 p-0.5 relative overflow-hidden">
                    <img src={logoUrl} alt="" className="w-full h-full object-cover rounded-full" referrerPolicy="no-referrer" />
                  </div>
                </div>
                {/* Tiny Floating Badge Icon */}
                <div className="absolute -bottom-0.5 -right-0.5 w-4 h-4 sm:w-7 sm:h-7 rounded-full bg-purple-50 text-white flex items-center justify-center shadow-lg border border-zinc-950 select-none">
                  <Sparkles className="w-2.5 h-2.5 sm:w-4 sm:h-4" />
                </div>
              </div>
              <div>
                <span className="text-[6px] sm:text-[9px] font-black uppercase text-purple-400 tracking-wider mb-0.5 block leading-none">Suporte Dedicado</span>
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
        <div className="absolute top-0 right-0 -mr-16 -mt-16 w-38 h-38 bg-purple-500/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 -ml-16 -mb-16 w-38 h-38 bg-indigo-500/10 rounded-full blur-3xl"></div>
        
        <div className="max-w-4xl mx-auto">
          
          <div className="text-center mb-6 sm:mb-10">
            <span className="text-[10px] sm:text-xs font-black uppercase tracking-widest text-purple-400 mb-1 block">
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
              <div key={item.id} id={`del-box-${item.id}`} className="bg-slate-950 p-2.5 sm:p-4 rounded-xl border border-slate-800/80 flex flex-col justify-between hover:border-purple-500/40 transition-all h-full gap-2">
                <div>
                  <div className="p-1.5 rounded-lg bg-purple-950/40 text-purple-400 h-8 w-8 sm:h-9 sm:w-9 flex items-center justify-center shrink-0 font-bold border border-purple-500/10 mb-2">
                    {item.icon === 'BookOpen' && <BookOpen className="w-4 h-4 sm:w-4.5 sm:h-4.5 text-purple-400" />}
                    {item.icon === 'Utensils' && <Activity className="w-4 h-4 sm:w-4.5 sm:h-4.5 text-purple-400" />}
                    {item.icon === 'Droplets' && <Check className="w-4 h-4 sm:w-4.5 sm:h-4.5 text-purple-400" />}
                    {item.icon === 'Users' && <Users className="w-4 h-4 sm:w-4.5 sm:h-4.5 text-purple-400" />}
                  </div>
                  <h3 className="text-white font-bold text-[11px] sm:text-sm leading-tight mb-1">{item.title}</h3>
                </div>
                <p className="text-slate-400 text-[9.5px] sm:text-[11px] leading-snug">{item.desc}</p>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 🎁 EXCLUSIVE BONUSES VALUE BUNDLE */}
      <section id="bonus" className="content-auto py-8 sm:py-16 bg-slate-950 text-white px-4 md:px-8 border-b border-slate-900">
        <div className="max-w-4xl mx-auto">
          
          <div className="text-center mb-6 sm:mb-10">
            <div className="inline-flex items-center gap-1 px-2.5 py-0.5 bg-yellow-400/10 rounded-full border border-yellow-400/20 text-yellow-500 text-[10px] sm:text-xs font-bold mb-2 uppercase tracking-wider">
              <Gift className="w-3 h-3 text-yellow-500 animate-bounce" /> BÔNUS EXCLUSIVOS E 100% GRATUITOS
            </div>
            <h2 className="text-lg sm:text-2.5xl font-black text-white uppercase tracking-tight">
              Se Inscreva Hoje e Leve +4 Super Bônus de Presente
            </h2>
            <p className="text-slate-400 text-[11px] sm:text-xs mt-1 max-w-2xl mx-auto">
              Separamos 4 bônus especiais que acelerarão ainda mais seus resultados, fornecendo receitas, alongamentos e exercícios para você praticar de onde estiver.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-2 sm:gap-4">
            {content.bonuses.map((bonus, i) => (
              <div 
                key={bonus.id} 
                id={`bonus-card-${bonus.id}`}
                className="bg-slate-900 border border-slate-800/80 rounded-xl sm:rounded-2xl p-2.5 sm:p-4 flex flex-col justify-between hover:border-purple-500/20 transition-all duration-300 h-full gap-2"
              >
                <div>
                  <div className="inline-flex items-center justify-center h-5 w-8 sm:h-6 sm:w-12 bg-yellow-400/10 border border-yellow-400/20 text-yellow-400 rounded text-[9px] sm:text-[11px] font-black uppercase mb-2">
                    {String(i + 1).padStart(2, '0')}
                  </div>
                  <h3 className="font-extrabold text-white text-[11px] sm:text-sm leading-tight mb-1">
                    {bonus.title.replace("BÔNUS 0" + (i + 1) + ": ", "").replace("BÔNUS " + (i + 1) + ": ", "")}
                  </h3>
                  <p className="text-slate-400 text-[9.5px] sm:text-[11px] leading-snug mb-2">
                    {bonus.description}
                  </p>
                </div>

                <div className="bg-slate-950 py-1 sm:py-2 px-2 rounded-lg border border-slate-800 text-center mt-auto">
                  <span className="text-[7.5px] sm:text-[9px] text-slate-500 line-through font-mono block leading-none">
                    Valor: R$ {bonus.originalPrice.toFixed(2)}
                  </span>
                  <span className="text-emerald-400 font-black text-[9px] sm:text-xs uppercase tracking-wide block mt-1 leading-none">
                    Hoje: GRÁTIS
                  </span>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 💳 CHECKOUT PRICE BOX (OFERTA IRRECUSÁVEL) & VALUE TABLE */}
      <section id="oferta" className="py-12 sm:py-24 px-4 md:px-8 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 text-white relative border-y border-slate-900">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl pointer-events-none"></div>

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
                <span className="font-mono text-slate-450 line-through decoration-red-600 decoration-2 text-sm sm:text-base">R$ 635,00</span>
              </div>
            </div>
          </div>

          {/* Pricing Box Block Wrapper */}
          <div className="bg-slate-950 border border-purple-500/25 rounded-2xl sm:rounded-3xl p-4 sm:p-8 md:p-10 max-w-lg mx-auto shadow-2.5xl relative overflow-hidden">
            <div className="absolute top-0 right-0 bg-purple-600 text-white font-extrabold text-[8px] sm:text-[10px] uppercase px-3 sm:px-4 py-1 sm:py-1.5 rounded-bl-xl tracking-wider shadow">
              DESTAQUE DE HOJE
            </div>
            
            <div className="text-center space-y-4 sm:space-y-5">
              <span className="text-slate-400 text-[10px] sm:text-xs uppercase tracking-widest font-extrabold">MÉTODO MANJARO NATURAL + 4 BÔNUS</span>
              
              <div className="flex flex-col items-center justify-center py-1 sm:py-2">
                <span className="text-white line-through decoration-red-600 decoration-2 text-xs sm:text-sm font-mono tracking-tight font-extrabold">De R$ 89,90</span>
                <span className="text-red-500 text-[10px] sm:text-xs font-bold uppercase mt-1 tracking-wider">HOJE APENAS</span>
                <div className="flex items-baseline justify-center mt-1">
                  <span className="text-sm sm:text-lg font-bold text-purple-400">R$</span>
                  <span className="text-5xl sm:text-6xl font-black text-white tracking-tight">19</span>
                  <span className="text-xl sm:text-2xl font-black text-white">,90</span>
                </div>
                <span className="text-purple-400 text-[10px] sm:text-xs font-mono font-bold mt-2 bg-purple-500/10 px-3 py-1 rounded-full border border-purple-500/20 block">
                  Ou parcelado em até 4x de R$ 5,77 no cartão
                </span>
              </div>

              {/* 24-hr Countdown digits for bottom pricing block */}
              <div className="bg-slate-950/90 p-3 sm:p-4 rounded-2xl border border-purple-500/15 max-w-sm mx-auto my-2 sm:my-3 text-center">
                <p className="text-[9px] sm:text-[10px] font-mono text-purple-300 tracking-wider font-extrabold uppercase mb-1.5 sm:mb-2">⚡ ESSA OFERTA PROMOCIONAL SE ENCERRA EM:</p>
                <div className="my-1">
                  <OfferCountdownCard />
                </div>
              </div>

              {/* Guarantees checklist */}
              <ul className="text-left space-y-2 sm:space-y-3.5 text-slate-300 text-[11px] sm:text-xs pt-4 sm:pt-5 border-t border-slate-900/80 mx-auto max-w-xs leading-relaxed">
                <li className="flex items-center gap-1.5 sm:gap-2">
                  <Check className="w-3.5 h-3.5 text-purple-400 flex-shrink-0" /> 
                  <span><strong>Acesso imediato</strong> e vitalício no seu e-mail</span>
                </li>
                <li className="flex items-center gap-1.5 sm:gap-2">
                  <Check className="w-3.5 h-3.5 text-purple-400 flex-shrink-0" /> 
                  <span>PDF adaptado para ver no celular e computador</span>
                </li>
                <li className="flex items-center gap-1.5 sm:gap-2">
                  <Check className="w-3.5 h-3.5 text-purple-400 flex-shrink-0" /> 
                  <span>Todos os <strong>4 bônus especiais</strong> inclusos</span>
                </li>
                <li className="flex items-center gap-1.5 sm:gap-2">
                  <Check className="w-3.5 h-3.5 text-purple-400 flex-shrink-0" /> 
                  <span>Garantia de reembolso sem risco por 7 dias</span>
                </li>
                <li className="flex items-center gap-1.5 sm:gap-2">
                  <Check className="w-3.5 h-3.5 text-purple-400 flex-shrink-0" /> 
                  <span><strong>Pagamento único</strong> (sem cobranças futuras)</span>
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
                  className="w-full py-3.5 sm:py-4.5 bg-gradient-to-r from-purple-600 via-indigo-600 to-purple-600 hover:from-purple-500 hover:to-indigo-500 text-white font-black text-sm sm:text-base md:text-lg rounded-xl sm:rounded-2xl flex items-center justify-center gap-2 shadow-2xl transition-all hover:scale-103 duration-150 active:scale-95 uppercase tracking-wide animate-pulse-purple border border-purple-400/40 relative overflow-hidden group cursor-pointer"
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
                  <span className="inline-flex items-center gap-1 text-[9px] sm:text-[10px] font-bold text-indigo-300 bg-indigo-950/60 border border-indigo-500/30 px-2 py-0.5 rounded-full">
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
            <span className="flex items-center gap-1.5"><ShieldCheck className="w-3.5 h-3.5 text-purple-400" /> Aprovação Automática no Pix e Cartão</span>
            <span>•</span>
            <span className="flex items-center gap-1.5"><Award className="w-3.5 h-3.5 text-purple-400" /> 7 Dias de Garantia Protegida</span>
            <span>•</span>
            <span className="flex items-center gap-1.5"><ShieldCheck className="w-3.5 h-3.5 text-purple-400" /> Suporte VIP</span>
          </div>

        </div>
      </section>

      {/* 🛡️ RISK-FREE GUARANTEE (GARANTIA BLINDADA DE 7 DIAS) */}
      <section id="garantia" className="content-auto py-12 sm:py-24 px-4 md:px-8 bg-white border-b border-slate-100">
        <div className="max-w-4xl mx-auto bg-slate-50 rounded-2xl sm:rounded-3xl p-4 sm:p-8 md:p-10 border border-slate-200/40 shadow-sm flex flex-col md:flex-row items-center gap-6 md:gap-8 relative overflow-hidden">
          
          {/* Large badge representation */}
          <div className="relative flex-shrink-0 animate-fade-in-up">
            <div className="w-20 h-20 sm:w-28 sm:h-28 rounded-full bg-purple-50 border border-purple-200 flex flex-col items-center justify-center">
              <span className="text-3xl sm:text-5xl font-black text-purple-600">7</span>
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
          <span className="text-[10px] sm:text-xs font-black uppercase tracking-widest text-purple-600 mb-1 block">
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
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,_var(--tw-gradient-stops))] from-purple-900/10 via-slate-950/40 to-slate-900 pointer-events-none"></div>
        <div className="max-w-3xl mx-auto space-y-6 sm:space-y-8 relative z-10">
          
          <div className="space-y-2">
            <span className="text-purple-400 text-[10px] sm:text-xs font-black uppercase tracking-wider block">ÚLTIMA CHANCE EM PROMOÇÃO</span>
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
              className="w-full max-w-lg bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-black text-sm sm:text-base md:text-lg py-3.5 px-6 sm:py-5 sm:px-8 rounded-xl sm:rounded-2xl flex items-center justify-center gap-2 transition-transform shadow-xl hover:scale-105 active:scale-95 animate-pulse-purple uppercase tracking-wider"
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
          
          <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full overflow-hidden border border-slate-800 bg-white flex items-center justify-center shadow-lg mb-1 sm:mb-2">
            <img 
              src={logoUrl} 
              alt="Logo Método Manjaro Natural" 
              className="w-full h-full object-cover scale-[1.05]"
              loading="lazy"
              decoding="async"
              referrerPolicy="no-referrer"
            />
          </div>

          <p className="font-bold text-slate-300">
            {content.productName} • Todos os direitos reservados {new Date().getFullYear()}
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

    </div>
  );
}

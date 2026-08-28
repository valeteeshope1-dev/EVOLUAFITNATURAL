import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import confetti from "canvas-confetti";
import { Sparkles, Clock, LockOpen, ArrowRight, ShieldCheck, Users, X } from "lucide-react";

interface WelcomeOfferModalProps {
  onContinue?: () => void;
  onClaimOffer?: () => void;
  productName?: string;
  selectedNumber?: number;
  totalSelected?: number;
}

export const WelcomeOfferModal: React.FC<WelcomeOfferModalProps> = ({
  onContinue,
  onClaimOffer,
  productName = "Método Evolua Fit",
  selectedNumber = 89,
  totalSelected = 100,
}) => {
  const [isOpen, setIsOpen] = useState(true);
  const [timeLeft, setTimeLeft] = useState(10 * 60); // 10 minutes in seconds (600s)
  
  // Dynamic number state (always >= 89 and tends upwards up to 97-98)
  const [currentSelected, setCurrentSelected] = useState(() => {
    // Generate initial dynamic number between 89 and 92
    const base = Math.max(89, selectedNumber);
    const randomOffset = Math.floor(Math.random() * 4); // 89, 90, 91, 92
    return Math.min(base + randomOffset, totalSelected - 3);
  });
  const [numberUpdated, setNumberUpdated] = useState(false);

  // Dynamic increment effect over time (tendency always upwards above 89)
  useEffect(() => {
    const updateInterval = setInterval(() => {
      setCurrentSelected((prev) => {
        // Upper bound limit: 98 out of 100
        if (prev >= totalSelected - 2) return prev;
        
        // 60% probability of incrementing every interval to look natural
        if (Math.random() > 0.35) {
          setNumberUpdated(true);
          setTimeout(() => setNumberUpdated(false), 800);
          return prev + 1;
        }
        return prev;
      });
    }, 6500); // Check every 6.5s

    return () => clearInterval(updateInterval);
  }, [totalSelected]);

  // Launch celebratory confetti upon mounting
  useEffect(() => {
    // 1. Immediate Center & Side Explosions
    try {
      confetti({
        particleCount: 80,
        spread: 100,
        origin: { y: 0.6 },
        zIndex: 999999,
        colors: ["#10b981", "#059669", "#34d399", "#fbbf24", "#f59e0b", "#3b82f6"],
      });

      confetti({
        particleCount: 50,
        angle: 60,
        spread: 70,
        origin: { x: 0.1, y: 0.5 },
        zIndex: 999999,
        colors: ["#10b981", "#34d399", "#fbbf24", "#f59e0b"],
      });

      confetti({
        particleCount: 50,
        angle: 120,
        spread: 70,
        origin: { x: 0.9, y: 0.5 },
        zIndex: 999999,
        colors: ["#10b981", "#34d399", "#fbbf24", "#f59e0b"],
      });
    } catch {
      // ignore
    }

    // 2. Sustained celebratory shower for ~2.5 seconds
    const duration = 2500;
    const end = Date.now() + duration;

    const frame = () => {
      try {
        confetti({
          particleCount: 4,
          angle: 60,
          spread: 60,
          origin: { x: 0.1, y: 0.4 },
          zIndex: 999999,
          colors: ["#10b981", "#059669", "#34d399", "#fbbf24", "#f59e0b", "#2563eb"],
        });
        confetti({
          particleCount: 4,
          angle: 120,
          spread: 60,
          origin: { x: 0.9, y: 0.4 },
          zIndex: 999999,
          colors: ["#10b981", "#059669", "#34d399", "#fbbf24", "#f59e0b", "#2563eb"],
        });

        if (Date.now() < end) {
          requestAnimationFrame(frame);
        }
      } catch {
        // ignore
      }
    };

    const animId = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(animId);
  }, []);

  // Countdown timer
  useEffect(() => {
    if (timeLeft <= 0) return;

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
  };

  const handleClaim = () => {
    if (timeLeft <= 0) return;
    try {
      confetti({
        particleCount: 90,
        spread: 100,
        origin: { y: 0.6 },
        zIndex: 999999,
        colors: ["#10b981", "#34d399", "#fbbf24", "#f59e0b", "#3b82f6"],
      });
    } catch {
      // ignore
    }
    setIsOpen(false);
    if (onClaimOffer) {
      onClaimOffer();
    } else if (onContinue) {
      onContinue();
    }
    
    // Smooth scroll directly to the pricing and values section
    setTimeout(() => {
      const target = document.getElementById("oferta");
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }, 120);
  };

  const handleDismiss = () => {
    setIsOpen(false);
    if (onContinue) {
      onContinue();
    }
  };

  const isExpired = timeLeft <= 0;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          id="welcome-offer-modal-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-[99999] flex items-center justify-center p-4 sm:p-6 bg-slate-950/80 backdrop-blur-md overflow-y-auto"
        >
          <motion.div
            id="welcome-offer-modal-content"
            initial={{ opacity: 0, y: 35, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{
              type: "spring",
              damping: 25,
              stiffness: 300,
              duration: 0.4,
            }}
            className="relative w-full max-w-lg bg-white rounded-3xl shadow-2xl border border-slate-100 overflow-hidden text-center my-auto"
          >
            {/* Top decorative gradient bar */}
            <div className="h-2.5 w-full bg-gradient-to-r from-emerald-500 via-teal-400 to-emerald-600" />

            {/* Close button (X) in top right corner */}
            <button
              id="close-welcome-modal-x-btn"
              type="button"
              onClick={handleDismiss}
              className="absolute top-4 right-4 z-30 p-2 rounded-full text-slate-400 hover:text-slate-700 hover:bg-slate-100/90 active:scale-95 transition-all focus:outline-none focus:ring-2 focus:ring-emerald-500"
              aria-label="Fechar e ver a página"
              title="Fechar e ver a página"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="p-6 sm:p-8">
              {/* Brand Logo in Modal */}
              <div className="flex justify-center mb-2.5">
                <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-emerald-500/40 bg-white p-0.5 shadow-md flex items-center justify-center">
                  <img 
                    src="/logo.svg" 
                    alt="EvoluaFit" 
                    className="w-full h-full object-contain" 
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>

              {/* Badge & Celebration Icon */}
              <div className="flex flex-wrap items-center justify-center gap-2 mb-3">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.15, type: "spring", stiffness: 400, damping: 15 }}
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-black uppercase tracking-wider shadow-sm"
                >
                  <Sparkles className="w-3.5 h-3.5 text-emerald-600 animate-spin" style={{ animationDuration: "4s" }} />
                  Oportunidade Exclusiva
                </motion.div>

                {/* 🎯 Indicador de Seleção / Vaga Dinâmica (sempre >= 89) */}
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: numberUpdated ? 1.08 : 1 }}
                  transition={{ delay: 0.22, type: "spring", stiffness: 400, damping: 15 }}
                  className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full border text-xs font-bold shadow-sm transition-all duration-300 ${
                    numberUpdated
                      ? "bg-amber-100 border-amber-400 text-amber-950 ring-2 ring-amber-300"
                      : "bg-amber-50 border-amber-300 text-amber-900"
                  }`}
                >
                  <Users className={`w-3.5 h-3.5 ${numberUpdated ? "text-amber-700 animate-bounce" : "text-amber-600"} shrink-0`} />
                  <span>
                    Você é a pessoa nº{" "}
                    <motion.strong
                      key={currentSelected}
                      initial={{ opacity: 0, y: -4 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="text-amber-950 font-black"
                    >
                      {currentSelected}/{totalSelected}
                    </motion.strong>
                  </span>
                </motion.div>
              </div>

              {/* Main Headline */}
              <motion.h2
                initial={{ opacity: 0, y: 10, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ delay: 0.2, duration: 0.35 }}
                className="text-2xl sm:text-3xl font-black text-slate-900 leading-tight tracking-tight uppercase"
              >
                🎉 <span className="text-emerald-600">PARABÉNS</span>! VOCÊ FOI{" "}
                <span className="text-emerald-600 underline decoration-emerald-400 decoration-2 underline-offset-4">
                  SELECIONADO(A)
                </span>
                !
              </motion.h2>

              {/* Subtitle */}
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3, duration: 0.3 }}
                className="mt-2 text-base sm:text-lg font-bold text-slate-800"
              >
                Uma <span className="text-emerald-700 font-extrabold">CONDIÇÃO ESPECIAL</span> foi liberada para você.
              </motion.p>

              {/* Context text with dynamic highlight */}
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.35, duration: 0.3 }}
                className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed font-normal px-2"
              >
                Você foi a pessoa selecionada{" "}
                <motion.strong
                  key={`text-${currentSelected}`}
                  initial={{ scale: 0.95 }}
                  animate={{ scale: 1 }}
                  className="text-emerald-700 font-bold bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200 inline-block"
                >
                  nº {currentSelected} de {totalSelected}
                </motion.strong>{" "}
                para conhecer a condição exclusiva do{" "}
                <strong className="text-slate-900 font-semibold">{productName}</strong>.
              </motion.p>

              {/* Highlight Box: ACESSO ESPECIAL LIBERADO + APP EVOLUA FIT GRATUITO */}
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.4, duration: 0.3 }}
                className="my-3.5 p-3.5 sm:p-4 rounded-2xl bg-gradient-to-br from-emerald-50 via-teal-50/60 to-emerald-100/70 border-2 border-emerald-400 shadow-sm text-center relative overflow-hidden"
              >
                <div className="flex items-center justify-center gap-1.5 text-emerald-800 font-black text-xs sm:text-sm tracking-wide uppercase">
                  <LockOpen className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>CONDIÇÃO ESPECIAL LIBERADA</span>
                </div>
                
                {/* Specific Announcement of App Evolua Fit 39,90 -> Free */}
                <div className="mt-2 pt-2 border-t border-emerald-200/80">
                  <span className="text-[10px] sm:text-xs font-black uppercase text-emerald-950 block">
                    📲 APLICATIVO EVOLUA FIT (SEM MENSALIDADES)
                  </span>
                  <p className="text-xs sm:text-sm text-emerald-800 font-bold mt-0.5">
                    De <span className="line-through text-slate-400 font-mono">R$ 39,90</span> por{" "}
                    <span className="text-emerald-700 font-black text-sm sm:text-base bg-white px-2 py-0.5 rounded-md border border-emerald-300 shadow-2xs inline-block">
                      R$ 0,00 (100% GRATUITO)
                    </span>
                  </p>
                  <span className="text-[10px] text-emerald-700/90 block mt-1">
                    Liberado sem nenhuma mensalidade pelo seu acesso de hoje!
                  </span>
                </div>
              </motion.div>

              {/* Countdown section - 10 Minutos */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.45, duration: 0.3 }}
                className="mb-3.5 flex flex-col items-center justify-center bg-slate-50 border border-slate-200/80 rounded-2xl py-2.5 px-4"
              >
                <span className="text-[11px] sm:text-xs font-black text-slate-600 tracking-wider uppercase flex items-center gap-1.5 mb-1">
                  <Clock className="w-3.5 h-3.5 text-emerald-600" />
                  {isExpired ? "STATUS DA OFERTA" : "ESSA CONDIÇÃO EXPIRA EM:"}
                </span>

                {isExpired ? (
                  <div className="text-rose-600 font-black text-lg sm:text-xl tracking-tight uppercase animate-pulse">
                    CONDIÇÃO ENCERRADA
                  </div>
                ) : (
                  <div className="text-2xl sm:text-3xl font-black text-slate-900 font-mono tracking-widest bg-white px-5 py-1 rounded-xl shadow-xs border border-emerald-200/80">
                    <span className="text-emerald-600">{formatTime(timeLeft)}</span>
                  </div>
                )}
              </motion.div>

              {/* CTA Button */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.3 }}
              >
                <motion.button
                  id="welcome-offer-cta-btn"
                  onClick={handleClaim}
                  disabled={isExpired}
                  whileHover={!isExpired ? { scale: 1.02 } : {}}
                  whileTap={!isExpired ? { scale: 0.98 } : {}}
                  animate={
                    !isExpired
                      ? {
                          boxShadow: [
                            "0px 4px 14px rgba(16, 185, 129, 0.35)",
                            "0px 6px 24px rgba(16, 185, 129, 0.6)",
                            "0px 4px 14px rgba(16, 185, 129, 0.35)",
                          ],
                        }
                      : {}
                  }
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className={`w-full py-4 px-5 rounded-2xl font-black text-xs sm:text-sm md:text-base uppercase tracking-wider flex items-center justify-center gap-2 transition-colors shadow-lg ${
                    isExpired
                      ? "bg-slate-300 text-slate-500 cursor-not-allowed shadow-none"
                      : "bg-emerald-600 hover:bg-emerald-700 text-white cursor-pointer"
                  }`}
                >
                  <span>QUERO GARANTIR CONDIÇÃO + APP GRÁTIS</span>
                  <ArrowRight className="w-5 h-5 shrink-0" />
                </motion.button>
              </motion.div>

              {/* Trust/Discreet footer message */}
              <div className="mt-3.5 pt-2.5 border-t border-slate-100 flex items-center justify-center gap-1.5 text-[10.5px] sm:text-xs text-slate-400 font-medium">
                <ShieldCheck className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                <p className="leading-snug">
                  Esta oportunidade é apresentada diretamente nesta página e pode ser encerrada a qualquer momento.
                </p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};


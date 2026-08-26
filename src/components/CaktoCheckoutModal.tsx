import React, { useState, useEffect } from 'react';
import { 
  X, 
  ShieldCheck, 
  Lock, 
  Zap, 
  CheckCircle2, 
  ExternalLink, 
  CreditCard, 
  ArrowRight,
  Sparkles,
  QrCode,
  RotateCw,
  Maximize2
} from 'lucide-react';
import { buildCheckoutUrlWithUtms } from '../utils/checkout';

interface CaktoCheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  productName?: string;
  price?: number;
  checkoutUrl?: string;
}

export const CaktoCheckoutModal: React.FC<CaktoCheckoutModalProps> = ({
  isOpen,
  onClose,
  productName = "Método Manjaro Natural 25 Dias",
  price = 19.90,
  checkoutUrl = "https://pay.cakto.com.br/pm8j3dv_977099"
}) => {
  // Mode: 'form' (pre-fill customer info) | 'cakto_embed' (official Cakto embedded checkout)
  const [view, setView] = useState<'form' | 'cakto_embed'>('form');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [iframeKey, setIframeKey] = useState<number>(Date.now());
  const [isIframeLoading, setIsIframeLoading] = useState<boolean>(true);

  // Customer fields
  const [name, setName] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [cpf, setCpf] = useState<string>('');
  const [phone, setPhone] = useState<string>('');
  const [formErrors, setFormErrors] = useState<{ [key: string]: string }>({});

  // Masks
  const formatCPF = (value: string) => {
    return value
      .replace(/\D/g, '')
      .replace(/(\d{3})(\d)/, '$1.$2')
      .replace(/(\d{3})(\d)/, '$1.$2')
      .replace(/(\d{3})(\d{1,2})$/, '$1-$2')
      .substring(0, 14);
  };

  const formatPhone = (value: string) => {
    return value
      .replace(/\D/g, '')
      .replace(/^(\d{2})(\d)/g, '($1) $2')
      .replace(/(\d{5})(\d{4})$/, '$1-$2')
      .substring(0, 15);
  };

  // Build the official Cakto checkout URL with all user parameters and UTMs
  const getOfficialCaktoUrl = () => {
    const directBase = checkoutUrl && checkoutUrl.startsWith('http') 
      ? checkoutUrl 
      : 'https://pay.cakto.com.br/pm8j3dv_977099';
    
    let target = buildCheckoutUrlWithUtms(directBase);
    try {
      const url = new URL(target, window.location.origin);
      if (name.trim()) url.searchParams.set('name', name.trim());
      if (email.trim()) url.searchParams.set('email', email.trim());
      const cleanCpf = cpf.replace(/\D/g, '');
      if (cleanCpf) url.searchParams.set('cpf', cleanCpf);
      const cleanPhone = phone.replace(/\D/g, '');
      if (cleanPhone) url.searchParams.set('phone', cleanPhone);
      url.searchParams.set('payment_method', 'pix');
      target = url.toString();
    } catch (e) {}

    return target;
  };

  // Reset states when opened
  useEffect(() => {
    if (isOpen) {
      setView('form');
      setIsLoading(false);
      setFormErrors({});
      setIsIframeLoading(true);
      setIframeKey(Date.now());
    }
  }, [isOpen]);

  // Validation
  const validateForm = () => {
    const errors: { [key: string]: string } = {};
    if (!name.trim() || name.trim().split(' ').length < 2) {
      errors.name = 'Por favor, informe seu nome e sobrenome.';
    }
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      errors.email = 'Informe um e-mail válido para receber o acesso.';
    }
    const cleanCpf = cpf.replace(/\D/g, '');
    if (cleanCpf.length !== 11) {
      errors.cpf = 'Informe um CPF válido com 11 dígitos.';
    }
    const cleanPhone = phone.replace(/\D/g, '');
    if (cleanPhone.length < 10) {
      errors.phone = 'Informe seu WhatsApp com DDD.';
    }
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  // Transition to embedded official Cakto checkout
  const handleProceedToCakto = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!validateForm()) return;

    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setView('cakto_embed');
      setIsIframeLoading(true);
      setIframeKey(Date.now());
    }, 400);
  };

  // Open direct Cakto link in a new tab
  const handleOpenDirectTab = () => {
    const target = getOfficialCaktoUrl();
    window.open(target, '_blank', 'noopener,noreferrer');
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[99999] flex items-center justify-center p-2.5 sm:p-4 bg-slate-950/85 backdrop-blur-md overflow-y-auto overflow-x-hidden animate-fadeIn">
      <div 
        className={`relative w-full ${view === 'cakto_embed' ? 'max-w-2xl h-[92vh]' : 'max-w-md sm:max-w-lg'} bg-slate-900 border border-emerald-500/30 rounded-2xl sm:rounded-3xl shadow-2xl overflow-hidden text-white my-auto flex flex-col transition-all duration-300 max-w-[calc(100vw-20px)]`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Header Bar */}
        <div className="bg-gradient-to-r from-slate-950 via-slate-900 to-emerald-950 px-3.5 sm:px-5 py-2.5 sm:py-3.5 border-b border-slate-800 flex items-center justify-between gap-2 flex-shrink-0">
          <div className="flex items-center gap-2 sm:gap-2.5 min-w-0 flex-1">
            <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-emerald-500/20 border border-emerald-400/40 flex items-center justify-center text-emerald-400 font-bold flex-shrink-0">
              <Zap className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="text-[11px] sm:text-xs font-black uppercase tracking-wider text-emerald-400 truncate">Checkout Cakto</span>
                <span className="text-[9px] sm:text-[10px] bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 px-1.5 py-0.2 rounded-full font-mono font-bold flex items-center gap-1 shrink-0">
                  <ShieldCheck className="w-2.5 h-2.5 sm:w-3 sm:h-3" /> 100% SEGURO
                </span>
              </div>
              <p className="text-[10px] sm:text-[11px] text-slate-300 font-medium truncate">Acesso Imediato & 4 Bônus</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-slate-800/80 hover:bg-slate-700 text-slate-300 hover:text-white flex items-center justify-center transition-colors cursor-pointer flex-shrink-0"
            aria-label="Fechar checkout"
          >
            <X className="w-4 h-4 sm:w-5 sm:h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="overflow-y-auto overflow-x-hidden flex-1 flex flex-col">
          
          {/* VIEW 1: PRE-FILL FORM */}
          {view === 'form' && (
            <div className="p-3 sm:p-5 space-y-3 sm:space-y-4">
              {/* Product Mini Banner */}
              <div className="bg-slate-950/80 border border-slate-800 rounded-xl sm:rounded-2xl p-2.5 sm:p-3.5 flex items-center justify-between gap-2">
                <div className="min-w-0 flex-1">
                  <h4 className="font-extrabold text-[11px] sm:text-sm text-white truncate">{productName}</h4>
                  <p className="text-[10px] sm:text-[11px] text-emerald-400 font-semibold flex items-center gap-1 mt-0.5">
                    <CheckCircle2 className="w-3 h-3 sm:w-3.5 sm:h-3.5 shrink-0" /> 
                    <span className="truncate">4 Bônus + Garantia 7 Dias</span>
                  </p>
                </div>
                <div className="text-right flex-shrink-0 pl-1">
                  <span className="text-[9px] sm:text-[10px] line-through text-slate-400 block">R$ 89,90</span>
                  <span className="text-sm sm:text-lg font-black text-emerald-400 whitespace-nowrap">R$ {price.toFixed(2).replace('.', ',')}</span>
                </div>
              </div>

              <form onSubmit={handleProceedToCakto} className="space-y-2.5 sm:space-y-3.5">
                <div className="bg-emerald-950/30 border border-emerald-500/20 rounded-xl p-2 sm:p-2.5 text-[10px] sm:text-[11px] text-emerald-200 flex items-center gap-2">
                  <Sparkles className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-emerald-400 flex-shrink-0" />
                  <span className="leading-snug">Preencha seus dados para emitir o QR Code Pix oficial na Cakto:</span>
                </div>

                {/* Nome Completo */}
                <div>
                  <label className="block text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-slate-300 mb-0.5 sm:mb-1">
                    Nome Completo *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Ex: Maria Silva Oliveira"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 focus:border-emerald-500 rounded-xl px-3 py-2 sm:px-3.5 sm:py-2.5 text-xs sm:text-sm text-white placeholder:text-slate-600 focus:outline-none transition-colors"
                  />
                  {formErrors.name && <p className="text-rose-400 text-[10px] mt-0.5">{formErrors.name}</p>}
                </div>

                {/* E-mail */}
                <div>
                  <label className="block text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-slate-300 mb-0.5 sm:mb-1">
                    Seu Melhor E-mail (Para Receber o Acesso) *
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="Ex: maria.silva@gmail.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 focus:border-emerald-500 rounded-xl px-3 py-2 sm:px-3.5 sm:py-2.5 text-xs sm:text-sm text-white placeholder:text-slate-600 focus:outline-none transition-colors"
                  />
                  {formErrors.email && <p className="text-rose-400 text-[10px] mt-0.5">{formErrors.email}</p>}
                </div>

                {/* CPF e Telefone em 2 colunas */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3">
                  <div>
                    <label className="block text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-slate-300 mb-0.5 sm:mb-1">
                      CPF (Obrigatório para o Pix) *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="000.000.000-00"
                      value={cpf}
                      onChange={(e) => setCpf(formatCPF(e.target.value))}
                      className="w-full bg-slate-950 border border-slate-800 focus:border-emerald-500 rounded-xl px-3 py-2 sm:px-3.5 sm:py-2.5 text-xs sm:text-sm text-white placeholder:text-slate-600 focus:outline-none transition-colors"
                    />
                    {formErrors.cpf && <p className="text-rose-400 text-[10px] mt-0.5">{formErrors.cpf}</p>}
                  </div>

                  <div>
                    <label className="block text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-slate-300 mb-0.5 sm:mb-1">
                      WhatsApp com DDD *
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="(11) 99999-9999"
                      value={phone}
                      onChange={(e) => setPhone(formatPhone(e.target.value))}
                      className="w-full bg-slate-950 border border-slate-800 focus:border-emerald-500 rounded-xl px-3 py-2 sm:px-3.5 sm:py-2.5 text-xs sm:text-sm text-white placeholder:text-slate-600 focus:outline-none transition-colors"
                    />
                    {formErrors.phone && <p className="text-rose-400 text-[10px] mt-0.5">{formErrors.phone}</p>}
                  </div>
                </div>

                {/* Botão de Ação Primário: Gerar Pix Oficial */}
                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full mt-2 sm:mt-3 py-3 sm:py-3.5 px-3 sm:px-4 bg-gradient-to-r from-emerald-500 via-emerald-600 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-slate-950 font-black text-xs sm:text-sm md:text-base rounded-xl sm:rounded-2xl shadow-xl shadow-emerald-500/25 flex items-center justify-center gap-1.5 sm:gap-2 transform active:scale-95 transition-all duration-200 cursor-pointer"
                >
                  {isLoading ? (
                    <>
                      <div className="w-4 h-4 sm:w-5 sm:h-5 border-2 border-slate-950 border-t-transparent rounded-full animate-spin" />
                      <span className="text-xs sm:text-sm">Conectando com Cakto...</span>
                    </>
                  ) : (
                    <>
                      <QrCode className="w-4 h-4 sm:w-5 sm:h-5 shrink-0" />
                      <span className="truncate">GERAR QR CODE PIX • R$ {price.toFixed(2).replace('.', ',')}</span>
                      <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
                    </>
                  )}
                </button>

                {/* Botão Alternativo Direto */}
                <button
                  type="button"
                  onClick={handleOpenDirectTab}
                  className="w-full py-2 sm:py-2.5 px-3 sm:px-4 bg-slate-800/80 hover:bg-slate-800 text-slate-200 hover:text-white text-[10px] sm:text-xs font-bold rounded-xl border border-slate-700 flex items-center justify-center gap-1.5 sm:gap-2 transition-colors cursor-pointer"
                >
                  <CreditCard className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <span className="truncate">Abrir Checkout Oficial Cakto em Nova Aba</span>
                  <ExternalLink className="w-3 h-3 text-slate-400 shrink-0" />
                </button>

                {/* Selos de Confiança */}
                <div className="pt-2 border-t border-slate-800/80 grid grid-cols-2 sm:grid-cols-4 gap-1.5 sm:gap-2 text-center text-[9px] sm:text-[10px] text-slate-400 font-medium">
                  <div className="flex items-center justify-center gap-1">
                    <Lock className="w-3 h-3 text-emerald-400 shrink-0" /> 100% Seguro
                  </div>
                  <div className="flex items-center justify-center gap-1">
                    <Zap className="w-3 h-3 text-yellow-400 shrink-0" /> Pix Imediato
                  </div>
                  <div className="flex items-center justify-center gap-1">
                    <ShieldCheck className="w-3 h-3 text-emerald-400 shrink-0" /> 7 Dias Garantia
                  </div>
                  <div className="flex items-center justify-center gap-1">
                    <Sparkles className="w-3 h-3 text-teal-400 shrink-0" /> Cakto Oficial
                  </div>
                </div>
              </form>
            </div>
          )}

          {/* VIEW 2: EMBEDDED OFFICIAL CAKTO CHECKOUT */}
          {view === 'cakto_embed' && (
            <div className="flex-1 flex flex-col h-full bg-slate-950">
              {/* Controls bar */}
              <div className="bg-slate-900/95 px-3 sm:px-4 py-2 border-b border-slate-800 flex items-center justify-between text-xs gap-2">
                <button
                  onClick={() => setView('form')}
                  className="text-slate-400 hover:text-white font-medium flex items-center gap-1 cursor-pointer transition-colors text-[11px] sm:text-xs shrink-0"
                >
                  ← Voltar
                </button>
                <div className="flex items-center gap-1.5 sm:gap-2">
                  <button
                    onClick={() => {
                      setIsIframeLoading(true);
                      setIframeKey(Date.now());
                    }}
                    title="Recarregar tela"
                    className="p-1 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-colors cursor-pointer"
                  >
                    <RotateCw className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={handleOpenDirectTab}
                    className="px-2 py-1 bg-emerald-600/30 hover:bg-emerald-600/50 text-emerald-300 border border-emerald-500/40 rounded-lg font-bold flex items-center gap-1 transition-colors cursor-pointer text-[10px] sm:text-[11px]"
                  >
                    <Maximize2 className="w-3 h-3" />
                    <span>Tela Cheia</span>
                  </button>
                </div>
              </div>

              {/* Iframe View */}
              <div className="relative flex-1 w-full bg-slate-950 min-h-[450px] sm:min-h-[500px]">
                {isIframeLoading && (
                  <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-950/90 z-10 space-y-3">
                    <div className="w-7 h-7 sm:w-8 sm:h-8 border-3 border-emerald-400 border-t-transparent rounded-full animate-spin" />
                    <p className="text-xs text-slate-300 font-medium">Carregando Checkout Seguro Cakto...</p>
                  </div>
                )}
                
                <iframe
                  key={iframeKey}
                  src={getOfficialCaktoUrl()}
                  title="Checkout Cakto Oficial"
                  className="w-full h-full border-0 min-h-[450px] sm:min-h-[520px]"
                  onLoad={() => setIsIframeLoading(false)}
                  allow="payment; camera; microphone"
                  sandbox="allow-forms allow-modals allow-popups allow-presentation allow-same-origin allow-scripts allow-top-navigation"
                />
              </div>

              {/* Bottom Quick Help Bar */}
              <div className="p-2.5 sm:p-3 bg-slate-900 border-t border-slate-800 flex flex-wrap items-center justify-between text-xs gap-2">
                <div className="text-[10px] sm:text-[11px] text-slate-400 flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0" />
                  <span>Ambiente oficial <strong>Cakto</strong>.</span>
                </div>
                <button
                  onClick={handleOpenDirectTab}
                  className="text-emerald-400 hover:text-emerald-300 font-bold underline text-[10px] sm:text-[11px] cursor-pointer flex items-center gap-1"
                >
                  <span>Abrir no app Cakto</span>
                  <ExternalLink className="w-3 h-3" />
                </button>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};

export default CaktoCheckoutModal;

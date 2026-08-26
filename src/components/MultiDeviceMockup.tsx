import React from 'react';
import { Cpu, Smartphone, Tablet, Laptop, Sparkles, CheckCircle2, ShieldCheck, Award } from 'lucide-react';
import SmartImage from './SmartImage';
// @ts-ignore
import defaultGreenAppImg from '../assets/images/app_screen_mockup_green_1787707253513.jpg';

interface MultiDeviceMockupProps {
  imageUrl?: string;
}

export const MultiDeviceMockup = React.memo(function MultiDeviceMockup({ imageUrl }: MultiDeviceMockupProps) {
  const displayImage = imageUrl || defaultGreenAppImg;

  return (
    <div 
      className="w-full py-20 relative overflow-hidden border-b border-slate-950 bg-cover bg-center select-none"
      style={{ backgroundImage: `url(${displayImage})` }}
    >
      {/* Premium dark glass overlay with radial atmospheric gradient */}
      <div className="absolute inset-0 bg-slate-950/93 backdrop-blur-[4px] z-0"></div>
      <div className="absolute inset-0 bg-gradient-to-tr from-emerald-950/40 via-slate-950/60 to-teal-950/30 z-0"></div>
      <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-white/5 to-transparent z-0"></div>

      <div className="max-w-6xl mx-auto px-4 md:px-8 relative z-10">
        
        {/* Header section with subtitle */}
        <div className="text-center mb-14 space-y-3">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-[10px] md:text-xs font-black uppercase text-emerald-300 tracking-wide backdrop-blur-sm shadow-sm">
            <Sparkles className="w-3.5 h-3.5 text-emerald-400 animate-pulse" />
            Acesso Imediato em Qualquer Dispositivo
          </span>
          <h3 className="text-2xl md:text-3xl font-black uppercase text-white tracking-tight">
            Metodologia Completa na Palma da Sua Mão
          </h3>
          <p className="text-slate-300 text-xs md:text-sm max-w-2xl mx-auto leading-relaxed">
            Acesse as planilhas, receitas e conteúdos de suporte onde quiser. O guia foi feito sob medida para Celular, Tablet e Computador.
          </p>
        </div>

        {/* Dynamic Mockup Showcase Layout */}
        <div className="relative mt-8 flex flex-col lg:flex-row items-center justify-center gap-12 lg:gap-8 xl:gap-14">
          
          {/* LEFT COLUMN: Premium Highlighting list of interactive features */}
          <div className="w-full lg:w-[35%] space-y-6 text-left order-2 lg:order-1">
            <div className="bg-slate-900/80 backdrop-blur-md p-6 rounded-2xl border border-white/10 shadow-2xl space-y-5">
              <h4 className="font-extrabold text-white text-sm uppercase flex items-center gap-2 tracking-wide">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.6)]"></span>
                Compatibilidade Total No Dia a Dia
              </h4>
              
              <ul className="space-y-4">
                <li className="flex items-start gap-3 text-xs text-slate-200">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 mt-0.5 flex-shrink-0" />
                  <span><strong className="text-white">Notebook / Desktop:</strong> Ideal para imprimir, ler com calma as tabelas e entender a metodologia em tela cheia.</span>
                </li>
                <li className="flex items-start gap-3 text-xs text-slate-200">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 mt-0.5 flex-shrink-0" />
                  <span><strong className="text-white">Tablet / iPad:</strong> Perfeito para deixar no balcão da cozinha enquanto prepara suas receitas naturais.</span>
                </li>
                <li className="flex items-start gap-3 text-xs text-slate-200">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 mt-0.5 flex-shrink-0" />
                  <span><strong className="text-white">Smartphone / Celular:</strong> Leve na bolsa ou no bolso, consulte a lista de compras rapidamente no mercado.</span>
                </li>
              </ul>
            </div>

            <div className="flex items-center gap-4 px-5 py-4 rounded-xl bg-emerald-950/40 backdrop-blur-md border border-emerald-500/25 shadow-lg">
              <div className="p-2 sm:p-2.5 rounded-lg bg-emerald-600 text-white shadow-md">
                <Cpu className="w-5 h-5 animate-pulse" />
              </div>
              <div>
                <p className="text-xs font-black text-emerald-200 uppercase tracking-wide">Tecnologia Responsiva</p>
                <p className="text-[11px] text-emerald-300">Se adapta em tempo real a qualquer tamanho de visor.</p>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: Realistic CSS Device Mockup Orchestra (Laptop, Tablet & Smartphone) */}
          <div className="w-full lg:w-[65%] flex flex-col items-center justify-center order-1 lg:order-2">
            
            {/* Interactive devices wrapper - staggered perspective effect */}
            <div className="relative w-full max-w-[680px] h-[340px] xs:h-[400px] sm:h-[460px] md:h-[500px] flex items-center justify-center select-none">
              
              {/* 💻 DEVICE 1: NOTEBOOK / LAPTOP MOCKUP (Background centered) */}
              <div className="absolute top-4 w-[75%] sm:w-[70%] max-w-[460px] transition-all duration-500 hover:scale-[1.02] hover:z-30 z-10">
                {/* Screen */}
                <div className="relative aspect-[16/10] bg-slate-900 rounded-t-xl border-4 border-slate-800 p-1 overflow-hidden shadow-2xl">
                  {/* Web URL bar mock */}
                  <div className="w-full bg-slate-950/70 py-1 px-3 flex items-center justify-between rounded-t border-b border-slate-800/80 mb-1">
                    <div className="flex gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-red-500"></span>
                      <span className="w-1.5 h-1.5 rounded-full bg-yellow-500"></span>
                      <span className="w-1.5 h-1.5 rounded-full bg-green-500"></span>
                    </div>
                    <div className="text-[7px] font-mono text-emerald-400 bg-slate-900 rounded px-15 py-0.2">metodomanjaro.com</div>
                    <div className="w-3"></div>
                  </div>
                  {/* Direct screenshot content */}
                  <div className="w-full h-full bg-emerald-950/30 rounded overflow-hidden">
                    <SmartImage 
                      src={displayImage} 
                      alt="Notebook content" 
                      containerClassName="w-full h-full"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
                {/* Keyboard / base */}
                <div className="relative h-3 w-[114%] -left-[7%] bg-slate-800 rounded-b-xl shadow-2xl border-t border-slate-700">
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 w-16 h-1 bg-slate-700 rounded-b"></div>
                </div>
                <div className="absolute -top-6 left-1/2 -translate-x-1/2 flex items-center gap-1 px-2.5 py-0.5 bg-slate-950/90 border border-emerald-500/30 text-emerald-300 font-bold text-[8px] uppercase tracking-wider rounded-full shadow">
                  <Laptop className="w-2.5 h-2.5 text-emerald-400" /> Computador
                </div>
              </div>

              {/* 📁 DEVICE 2: PORTRAIT TABLET MOCKUP (Overlapping Left) */}
              <div className="absolute left-1 xs:left-4 bottom-2 w-[34%] sm:w-[28%] max-w-[170px] transition-all duration-500 hover:scale-[1.04] hover:z-35 z-20 shadow-2xl">
                <div className="relative aspect-[3/4.2] bg-slate-900 rounded-2xl border-[6px] border-slate-800 p-1 shadow-2xl overflow-hidden">
                  {/* Tablet front camera Notch */}
                  <div className="absolute top-1.5 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-slate-950 border border-slate-800"></div>
                  
                  {/* Tablet app preview container */}
                  <div className="w-full h-full bg-gradient-to-b from-slate-950 via-emerald-950/90 to-slate-900 rounded-xl overflow-hidden relative flex flex-col items-center justify-center p-3 text-center border border-emerald-500/20">
                    <div className="w-12 h-12 rounded-full bg-amber-500/10 border-2 border-amber-500 flex items-center justify-center shadow-[0_0_15px_rgba(245,158,11,0.25)] mb-2 animate-pulse">
                      <ShieldCheck className="w-7 h-7 text-amber-400" />
                    </div>
                    <span className="text-[8px] font-black uppercase text-amber-400 tracking-wider">Risco Zero</span>
                    <h5 className="text-[10px] sm:text-[11px] font-black text-white mt-1 leading-tight uppercase">Garantia de 7 Dias</h5>
                    <p className="text-[7px] text-slate-300 mt-1 leading-tight max-w-[100px]">Experimente sem compromisso. Devolução 100% garantida.</p>
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent pointer-events-none" />
                  </div>
                </div>
                <div className="absolute -bottom-5 left-1/2 -translate-x-1/2 flex items-center gap-1 px-2.5 py-0.5 bg-slate-950/90 border border-emerald-500/30 text-emerald-300 font-bold text-[8px] uppercase tracking-wider rounded-full shadow">
                  <Tablet className="w-2.5 h-2.5 text-emerald-400" /> Tablet
                </div>
              </div>

              {/* 📱 DEVICE 3: PORTRAIT SMARTPHONE MOCKUP (Overlapping Right) */}
              <div className="absolute right-1 xs:right-4 bottom-8 w-[25%] sm:w-[20%] max-w-[130px] transition-all duration-500 hover:scale-[1.05] hover:z-35 z-25 shadow-2xl">
                <div className="relative aspect-[9/18.5] bg-slate-900 rounded-3xl border-[5px] border-slate-800 p-0.8 shadow-2xl overflow-hidden">
                  
                  {/* Speaker Notch */}
                  <div className="absolute top-1 left-1/2 -translate-x-1/2 w-8 h-2 bg-slate-800 rounded-b-xl z-20 flex items-center justify-center">
                    <span className="block w-4 h-0.5 bg-slate-700 rounded-full"></span>
                  </div>
                  
                  {/* Screen Content */}
                  <div className="w-full h-full bg-gradient-to-b from-slate-950 via-emerald-950/90 to-slate-900 rounded-2.5xl overflow-hidden relative flex flex-col items-center justify-center p-2 text-center border border-emerald-500/20">
                    <div className="w-9 h-9 rounded-full bg-amber-500/10 border-2 border-amber-500 flex items-center justify-center shadow-[0_0_12px_rgba(245,158,11,0.25)] mb-1">
                      <Award className="w-5.5 h-5.5 text-amber-400" />
                    </div>
                    <span className="text-[7px] font-black uppercase text-amber-400 tracking-wider">Aprovado</span>
                    <h5 className="text-[8px] font-black text-white leading-none uppercase mt-0.5">Satisfação</h5>
                    <p className="text-[6px] text-slate-300 mt-1 max-w-[70px] leading-tight">100% Protegido</p>
                    {/* Glossy highlight line reflection */}
                    <div className="absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-white/10 via-transparent to-transparent -skew-x-12 pointer-events-none"></div>
                  </div>
                </div>
                <div className="absolute -bottom-5 left-1/2 -translate-x-1/2 flex items-center gap-1 px-2.5 py-0.5 bg-slate-950/90 border border-emerald-500/30 text-emerald-300 font-bold text-[8px] uppercase tracking-wider rounded-full shadow">
                  <Smartphone className="w-2.5 h-2.5 text-emerald-400" /> Celular
                </div>
              </div>

            </div>

          </div>

        </div>

      </div>
    </div>
  );
});

export default MultiDeviceMockup;

import { useState } from 'react';
import { LandingPageContent } from '../types';
import { 
  X, 
  RefreshCw, 
  Settings, 
  Sliders, 
  Palette, 
  DollarSign, 
  HelpCircle, 
  FileCode,
  CreditCard,
  CheckCircle2,
  ExternalLink,
  ShieldCheck,
  Zap
} from 'lucide-react';

interface LiveEditorProps {
  id: string;
  isOpen: boolean;
  onClose: () => void;
  content: LandingPageContent;
  onChange: (updated: LandingPageContent) => void;
  onReset: () => void;
}

export default function LiveEditor({
  id,
  isOpen,
  onClose,
  content,
  onChange,
  onReset
}: LiveEditorProps) {
  const [activeTab, setActiveTab] = useState<'text' | 'price' | 'cakto' | 'faq' | 'theme'>('cakto');

  if (!isOpen) return null;

  const updateField = (field: keyof LandingPageContent, value: any) => {
    onChange({
      ...content,
      [field]: value
    });
  };

  const updateCaktoField = (field: string, value: any) => {
    onChange({
      ...content,
      caktoConfig: {
        ...(content.caktoConfig || {
          mode: 'transparent',
          clientId: 'Ze8OMapOc70fyH4TZahdnArNmeb9smkmf9zwmp40',
          clientSecret: 'uodT4q7XEfMnZJH5O01keilaCCWczeqqsK0nfXFtDNYvWGp3lMMpIz0GjtL1ZjExpIUHNQGM5XfVS4OHx2mNLG8ocB51TU8Y5dWz1FqpNA4p23ExuSAaGpRDw8zsDiOX',
          checkoutUrl: 'https://pay.cakto.com.br/pm8j3dv_977099'
        }),
        [field]: value
      },
      checkoutUrl: field === 'checkoutUrl' ? value : (content.checkoutUrl || 'https://pay.cakto.com.br/pm8j3dv_977099')
    });
  };

  const handleCopyJson = () => {
    navigator.clipboard.writeText(JSON.stringify(content, null, 2));
    alert("Configuração copiada em formato JSON com sucesso!");
  };

  return (
    <div id={`live-editor-curtain-${id}`} className="fixed inset-y-0 right-0 w-80 md:w-96 bg-slate-900 text-slate-100 shadow-2xl z-50 border-l border-slate-800 flex flex-col font-sans transition-all duration-300">
      
      {/* Header Container */}
      <div className="p-4 bg-slate-950 border-b border-slate-800 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Settings className="w-5 h-5 text-emerald-400" />
          <div>
            <h4 className="font-extrabold text-sm text-white">Configurações & Cakto</h4>
            <p className="text-[10px] text-slate-400">Checkout Pix e personalização</p>
          </div>
        </div>
        <button 
          id="btn-close-editor" 
          onClick={onClose}
          className="p-1 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Mode selectors */}
      <div className="bg-slate-950 px-2 py-1 border-b border-slate-800 grid grid-cols-5 gap-1 text-[11px]">
        <button 
          onClick={() => setActiveTab('cakto')}
          className={`py-2 text-center rounded-lg font-bold flex flex-col items-center justify-center gap-0.5 transition-colors cursor-pointer ${activeTab === 'cakto' ? 'bg-emerald-950/80 text-emerald-300 border border-emerald-500/40' : 'text-slate-400 hover:text-slate-200'}`}
        >
          <CreditCard className="w-3.5 h-3.5" />
          <span className="text-[8px]">Cakto</span>
        </button>
        <button 
          onClick={() => setActiveTab('text')}
          className={`py-2 text-center rounded-lg font-bold flex flex-col items-center justify-center gap-0.5 transition-colors cursor-pointer ${activeTab === 'text' ? 'bg-purple-950/80 text-purple-300 border border-purple-500/40' : 'text-slate-400 hover:text-slate-200'}`}
        >
          <Sliders className="w-3.5 h-3.5" />
          <span className="text-[8px]">Textos</span>
        </button>
        <button 
          onClick={() => setActiveTab('price')}
          className={`py-2 text-center rounded-lg font-bold flex flex-col items-center justify-center gap-0.5 transition-colors cursor-pointer ${activeTab === 'price' ? 'bg-purple-950/80 text-purple-300 border border-purple-500/40' : 'text-slate-400 hover:text-slate-200'}`}
        >
          <DollarSign className="w-3.5 h-3.5" />
          <span className="text-[8px]">Oferta</span>
        </button>
        <button 
          onClick={() => setActiveTab('faq')}
          className={`py-2 text-center rounded-lg font-bold flex flex-col items-center justify-center gap-0.5 transition-colors cursor-pointer ${activeTab === 'faq' ? 'bg-purple-950/80 text-purple-300 border border-purple-500/40' : 'text-slate-400 hover:text-slate-200'}`}
        >
          <HelpCircle className="w-3.5 h-3.5" />
          <span className="text-[8px]">FAQ</span>
        </button>
        <button 
          onClick={() => setActiveTab('theme')}
          className={`py-2 text-center rounded-lg font-bold flex flex-col items-center justify-center gap-0.5 transition-colors cursor-pointer ${activeTab === 'theme' ? 'bg-purple-950/80 text-purple-300 border border-purple-500/40' : 'text-slate-400 hover:text-slate-200'}`}
        >
          <Palette className="w-3.5 h-3.5" />
          <span className="text-[8px]">Estilo</span>
        </button>
      </div>

      {/* Main Form Fields (Scrollable) */}
      <div id="editor-scroller-content" className="p-4 flex-grow overflow-y-auto space-y-4">

        {/* TAB CAKTO GATEWAY */}
        {activeTab === 'cakto' && (
          <div className="space-y-4 animate-fadeIn">
            <div className="bg-emerald-950/40 border border-emerald-500/30 rounded-xl p-3 text-[11px] text-emerald-200">
              <div className="flex items-center gap-1.5 font-bold text-emerald-300 mb-1">
                <ShieldCheck className="w-4 h-4" /> Gateway Cakto Pagamentos Ativo
              </div>
              O checkout agora coleta dados do cliente, gera o QR Code Pix com Copia e Cola e direciona para a carteira de pagamento oficial da Cakto.
            </div>

            <div>
              <label className="text-[10px] font-extrabold uppercase tracking-wider text-slate-300 block mb-1">
                Link do Checkout Cakto Oficial
              </label>
              <input 
                type="text"
                value={content.checkoutUrl || content.caktoConfig?.checkoutUrl || 'https://pay.cakto.com.br/pm8j3dv_977099'}
                onChange={(e) => {
                  updateField('checkoutUrl', e.target.value);
                  updateCaktoField('checkoutUrl', e.target.value);
                }}
                placeholder="https://pay.cakto.com.br/pm8j3dv_977099"
                className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-emerald-500 font-mono"
              />
            </div>

            <div>
              <label className="text-[10px] font-extrabold uppercase tracking-wider text-slate-300 block mb-1">
                Cliente ID / API Pública
              </label>
              <input 
                type="text"
                value={content.caktoConfig?.clientId || 'Ze8OMapOc70fyH4TZahdnArNmeb9smkmf9zwmp40'}
                onChange={(e) => updateCaktoField('clientId', e.target.value)}
                className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-emerald-500 font-mono"
              />
            </div>

            <div>
              <label className="text-[10px] font-extrabold uppercase tracking-wider text-slate-300 block mb-1">
                API Privada (Secret Key)
              </label>
              <input 
                type="password"
                value={content.caktoConfig?.clientSecret || 'uodT4q7XEfMnZJH5O01keilaCCWczeqqsK0nfXFtDNYvWGp3lMMpIz0GjtL1ZjExpIUHNQGM5XfVS4OHx2mNLG8ocB51TU8Y5dWz1FqpNA4p23ExuSAaGpRDw8zsDiOX'}
                onChange={(e) => updateCaktoField('clientSecret', e.target.value)}
                className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-emerald-500 font-mono"
              />
            </div>

            <div className="pt-2 border-t border-slate-800">
              <a
                href={content.checkoutUrl || 'https://pay.cakto.com.br/pm8j3dv_977099'}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-2 px-3 bg-slate-800 hover:bg-slate-750 text-emerald-400 text-xs font-bold rounded-lg flex items-center justify-center gap-1.5 transition-colors border border-emerald-500/20"
              >
                <span>Testar Link Cakto no Navegador</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        )}

        {/* TAB 1: TEXTS */}
        {activeTab === 'text' && (
          <div className="space-y-4 animate-fadeIn">
            <div>
              <label className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400 block mb-1">Aviso Superior (Urgência)</label>
              <textarea 
                value={content.notificationText}
                onChange={(e) => updateField('notificationText', e.target.value)}
                className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-purple-500 font-sans"
                rows={2}
              />
            </div>

            <div>
              <label className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400 block mb-1">Badge da Headline (Destaque)</label>
              <input 
                type="text"
                value={content.headlineHighlight}
                onChange={(e) => updateField('headlineHighlight', e.target.value)}
                className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-purple-500"
              />
            </div>

            <div>
              <label className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400 block mb-1">Headline Principal (Promessa)</label>
              <textarea 
                value={content.headlineMain}
                onChange={(e) => updateField('headlineMain', e.target.value)}
                className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-purple-500 font-sans"
                rows={4}
              />
            </div>

            <div>
              <label className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400 block mb-1">Subheadline (Subtexto)</label>
              <textarea 
                value={content.subheadline}
                onChange={(e) => updateField('subheadline', e.target.value)}
                className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-purple-500 font-sans"
                rows={4}
              />
            </div>

            <div className="pt-2 border-t border-slate-800">
              <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400 block mb-2">Estrutura de Fases (Fases de Emagrecimento)</span>
              
              <div className="space-y-3 bg-slate-950 p-2.5 rounded-lg border border-slate-800">
                <div>
                  <span className="text-[9px] text-slate-400 font-bold">Fase 1 Título</span>
                  <input 
                    type="text" 
                    value={content.phase1Title} 
                    onChange={(e) => updateField('phase1Title', e.target.value)} 
                    className="w-full bg-slate-800 border border-slate-700 rounded px-2 py-1 text-xs text-white"
                  />
                  <textarea 
                    value={content.phase1Desc} 
                    onChange={(e) => updateField('phase1Desc', e.target.value)} 
                    className="w-full bg-slate-800 border border-slate-700 rounded mt-1 px-2 py-1 text-[11px] text-slate-300"
                    rows={2}
                  />
                </div>
                <div>
                  <span className="text-[9px] text-slate-400 font-bold">Fase 2 Título</span>
                  <input 
                    type="text" 
                    value={content.phase2Title} 
                    onChange={(e) => updateField('phase2Title', e.target.value)} 
                    className="w-full bg-slate-800 border border-slate-700 rounded px-2 py-1 text-xs text-white"
                  />
                  <textarea 
                    value={content.phase2Desc} 
                    onChange={(e) => updateField('phase2Desc', e.target.value)} 
                    className="w-full bg-slate-800 border border-slate-700 rounded mt-1 px-2 py-1 text-[11px] text-slate-300"
                    rows={2}
                  />
                </div>
                <div>
                  <span className="text-[9px] text-slate-400 font-bold">Fase 3 Título</span>
                  <input 
                    type="text" 
                    value={content.phase3Title} 
                    onChange={(e) => updateField('phase3Title', e.target.value)} 
                    className="w-full bg-slate-800 border border-slate-700 rounded px-2 py-1 text-xs text-white"
                  />
                  <textarea 
                    value={content.phase3Desc} 
                    onChange={(e) => updateField('phase3Desc', e.target.value)} 
                    className="w-full bg-slate-800 border border-slate-700 rounded mt-1 px-2 py-1 text-[11px] text-slate-300"
                    rows={2}
                  />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: PRICING & OFERTA */}
        {activeTab === 'price' && (
          <div className="space-y-4 animate-fadeIn">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400 block mb-1">Preço Antigo (R$)</label>
                <input 
                  type="number"
                  value={content.priceOriginal}
                  onChange={(e) => updateField('priceOriginal', parseFloat(e.target.value) || 0)}
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-purple-500 font-mono"
                />
              </div>
              <div>
                <label className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400 block mb-1">Preço Desconto (R$)</label>
                <input 
                  type="number"
                  value={content.priceDiscounted}
                  onChange={(e) => updateField('priceDiscounted', parseFloat(e.target.value) || 0)}
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-purple-500 font-mono"
                />
              </div>
            </div>

            <div>
              <label className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400 block mb-1">Parcelas Máximas (Cartão)</label>
              <input 
                type="number"
                value={content.installmentsMax}
                onChange={(e) => updateField('installmentsMax', parseInt(e.target.value) || 1)}
                className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-xs text-white focus:outline-none"
              />
            </div>

            <div>
              <label className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400 block mb-1">Texto da Garantia</label>
              <textarea 
                value={content.guaranteeText}
                onChange={(e) => updateField('guaranteeText', e.target.value)}
                className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-purple-500 font-sans"
                rows={3}
              />
            </div>

            <div className="pt-3 border-t border-slate-800 space-y-2">
              <label className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400 block mb-1">Imagens do Carrossel de Resultados (URLs)</label>
              <p className="text-[9px] text-slate-500">Substitua os links abaixo para carregar os depoimentos dos seus alunos:</p>
              
              <div className="space-y-2">
                {(content.resultsCarouselImages || []).map((img, idx) => (
                  <div key={idx} className="flex gap-2 items-center">
                    <span className="text-[10px] text-purple-400 font-bold font-mono">#{idx + 1}</span>
                    <input 
                      type="text"
                      value={img}
                      onChange={(e) => {
                        const revised = [...(content.resultsCarouselImages || [])];
                        revised[idx] = e.target.value;
                        updateField('resultsCarouselImages', revised);
                      }}
                      className="flex-grow bg-slate-850 border border-slate-700/80 rounded px-2 py-1 text-[10px] text-white font-mono focus:border-purple-500 focus:outline-none"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: FAQ EDIT CONTEXT */}
        {activeTab === 'faq' && (
          <div className="space-y-4 animate-fadeIn">
            <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400 block">Gerenciar Perguntas e Respostas</span>
            
            {content.faqs.map((faq, idx) => (
              <div key={faq.id} className="p-3 bg-slate-950 border border-slate-850 rounded-xl space-y-2 relative">
                <div className="flex items-center justify-between">
                  <span className="text-[9px] font-bold text-slate-500">FAQ #{idx + 1}</span>
                </div>
                <input 
                  type="text"
                  value={faq.question}
                  onChange={(e) => {
                    const revised = [...content.faqs];
                    revised[idx] = { ...faq, question: e.target.value };
                    updateField('faqs', revised);
                  }}
                  placeholder="Pergunta"
                  className="w-full bg-slate-800 border border-slate-700 rounded px-2 py-1 text-xs text-white"
                />
                <textarea 
                  value={faq.answer}
                  onChange={(e) => {
                    const revised = [...content.faqs];
                    revised[idx] = { ...faq, answer: e.target.value };
                    updateField('faqs', revised);
                  }}
                  placeholder="Resposta"
                  className="w-full bg-slate-800 border border-slate-700 rounded px-2 py-1 text-[11px] text-slate-300"
                  rows={2}
                />
              </div>
            ))}
          </div>
        )}

        {/* TAB 4: PALETTE / BRAND STYLE */}
        {activeTab === 'theme' && (
          <div className="space-y-4 animate-fadeIn">
            <div>
              <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400 block mb-3">Selecione o Esquema de Cores</span>
              <div className="grid grid-cols-2 gap-2">
                {[
                  { key: 'purple', label: 'Roxo Detox', bg: 'bg-purple-600', text: 'text-purple-400' },
                  { key: 'rose', label: 'Rosa Beauty', bg: 'bg-rose-500', text: 'text-rose-400' },
                  { key: 'crimson', label: 'Vermelho Intenso', bg: 'bg-red-600', text: 'text-red-400' },
                  { key: 'indigo', label: 'Azul Premium', bg: 'bg-indigo-600', text: 'text-indigo-400' },
                  { key: 'amber', label: 'Laranja Termogênico', bg: 'bg-amber-500', text: 'text-amber-400' }
                ].map((color) => {
                  const isSelected = content.primaryColor === color.key;
                  return (
                    <button
                      key={color.key}
                      onClick={() => updateField('primaryColor', color.key)}
                      className={`p-3 rounded-xl border text-left flex items-center justify-between transition-all ${isSelected ? 'bg-slate-800 border-purple-400 text-white' : 'bg-slate-950 border-slate-850 text-slate-300 hover:border-slate-700'}`}
                    >
                      <span className="text-xs font-semibold">{color.label}</span>
                      <div className={`w-3.5 h-3.5 rounded-full ${color.bg} border border-white/20 shadow`}></div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Quick Stats overview */}
            <div className="bg-slate-950 border border-slate-850 rounded-2xl p-3 space-y-2 mt-4 text-[11px]">
              <span className="text-slate-400 font-bold uppercase tracking-wider block">Estilo Ativo</span>
              <div className="flex justify-between">
                <span className="text-slate-500">Fontes Aplicadas:</span>
                <span className="text-white font-mono font-semibold">Plus Jakarta Sans / Inter</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Modo Responsivo:</span>
                <span className="text-purple-400 font-semibold font-mono">100% Mobile & Desktop</span>
              </div>
            </div>
          </div>
        )}

      </div>

      {/* Editor Footer Actions (Export & Reset) */}
      <div className="p-4 bg-slate-950 border-t border-slate-850 flex flex-col gap-2">
        <button
          onClick={handleCopyJson}
          className="w-full bg-slate-800 hover:bg-slate-750 text-slate-100 font-extrabold text-xs uppercase py-3 rounded-xl flex items-center justify-center gap-2 transition-colors border border-slate-700"
        >
          <FileCode className="w-4 h-4 text-purple-400" />
          Copiar Configuração (JSON)
        </button>

        <button
          onClick={() => {
            if (window.confirm("Deseja realmente redefinir todos os textos e preços para o padrão do método?")) {
              onReset();
            }
          }}
          className="w-full bg-slate-900/50 hover:bg-red-950/20 text-slate-400 hover:text-red-400 font-bold text-xs py-2 rounded-lg flex items-center justify-center gap-1.5 transition-colors"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          Redefinir Valores Padrão
        </button>
      </div>
    </div>
  );
}

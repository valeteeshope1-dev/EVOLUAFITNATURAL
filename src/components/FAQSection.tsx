import React, { useState } from 'react';
import { FAQItem } from '../types';
import { Plus, Minus, HelpCircle } from 'lucide-react';

interface FAQSectionProps {
  id: string;
  items: FAQItem[];
}

export const FAQSection: React.FC<FAQSectionProps> = React.memo(({ id, items }) => {
  const [openId, setOpenId] = useState<string | null>(null);

  const toggle = (itemId: string) => {
    if (openId === itemId) {
      setOpenId(null);
    } else {
      setOpenId(itemId);
    }
  };

  return (
    <div id={`faq-accordion-box-${id}`} className="max-w-3xl mx-auto space-y-2">
      {items.map((item) => {
        const isOpen = openId === item.id;
        return (
          <div 
            key={item.id} 
            id={`faq-item-${item.id}`}
            className="bg-white rounded-xl border border-slate-100/90 shadow-sm overflow-hidden transition-all duration-200"
          >
            <button
              onClick={() => toggle(item.id)}
              className="w-full text-left px-3.5 py-2.5 flex items-center justify-between gap-3 font-semibold text-slate-800 hover:bg-slate-50 transition-colors"
            >
              <span className="flex items-center gap-2 text-xs sm:text-sm text-slate-850 font-bold leading-snug">
                <HelpCircle className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                {item.question}
              </span>
              <div className="flex-shrink-0 p-0.5 bg-slate-100 rounded text-slate-500">
                {isOpen ? <Minus className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
              </div>
            </button>
            
            {isOpen && (
              <div id={`faq-body-${item.id}`} className="px-3.5 pb-3 pt-1 text-slate-650 text-[11px] sm:text-xs leading-relaxed border-t border-slate-50 animate-fadeIn bg-slate-50/50">
                {item.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
});

export default FAQSection;

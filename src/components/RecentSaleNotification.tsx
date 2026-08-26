import React, { useState, useEffect } from 'react';
import { CheckCircle2 } from 'lucide-react';

const recentPurchasesList = [
  { name: 'Carla M. Oliveira', city: 'São Paulo - SP', time: 'há 2 minutos' },
  { name: 'Patrícia R. Costa', city: 'Belo Horizonte - MG', time: 'há 4 minutos' },
  { name: 'Fernanda S. Lima', city: 'Curitiba - PR', time: 'há 1 minuto' },
  { name: 'Juliana P. Martins', city: 'Rio de Janeiro - RJ', time: 'há 6 minutos' },
  { name: 'Aline V. Souza', city: 'Goiânia - GO', time: 'há 3 minutos' },
  { name: 'Renata B. Silva', city: 'Porto Alegre - RS', time: 'há 5 minutos' },
  { name: 'Mariana C. Santos', city: 'Salvador - BA', time: 'há 7 minutos' }
];

export default function RecentSaleNotification() {
  const [currentNotification, setCurrentNotification] = useState<typeof recentPurchasesList[0] | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let index = 0;

    // Dispara a primeira notificação após 6 segundos da página carregar
    const initialTimeout = setTimeout(() => {
      setCurrentNotification(recentPurchasesList[0]);
      setVisible(true);
      setTimeout(() => {
        setVisible(false);
      }, 5000);
      index = 1;
    }, 6000);

    // Intervalo de 18 segundos entre os ciclos (5s visível + 13s de descanso)
    const interval = setInterval(() => {
      setCurrentNotification(recentPurchasesList[index % recentPurchasesList.length]);
      setVisible(true);
      
      // Permanece visível confortavelmente por 5 segundos
      setTimeout(() => {
        setVisible(false);
      }, 5000);

      index++;
    }, 18000);

    return () => {
      clearTimeout(initialTimeout);
      clearInterval(interval);
    };
  }, []);

  if (!currentNotification) return null;

  return (
    <div 
      className={`fixed bottom-20 left-4 z-40 max-w-[280px] bg-slate-950/95 text-white border border-emerald-500/40 rounded-2xl p-3 shadow-2xl backdrop-blur-md transition-all duration-500 ease-out ${
        visible 
          ? 'opacity-100 translate-y-0 pointer-events-auto scale-100' 
          : 'opacity-0 translate-y-4 pointer-events-none scale-95'
      }`}
    >
      <div className="flex items-center gap-2.5">
        <div className="w-8 h-8 rounded-full bg-emerald-600 flex items-center justify-center text-white shrink-0 shadow-sm">
          <CheckCircle2 className="w-4 h-4" />
        </div>
        <div className="min-w-0 text-left">
          <p className="text-[11px] font-bold text-white leading-tight truncate">
            {currentNotification.name}
          </p>
          <p className="text-[10px] text-slate-400 leading-tight">
            {currentNotification.city} • <span className="text-emerald-400 font-semibold">{currentNotification.time}</span>
          </p>
          <p className="text-[9px] text-emerald-300 font-medium leading-none mt-0.5">
            Acabou de adquirir o produto
          </p>
        </div>
      </div>
    </div>
  );
}

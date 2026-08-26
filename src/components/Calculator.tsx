import React, { useState } from 'react';
import { Sparkles, Calculator as CalcIcon, Flame, Droplet, ArrowRight, UserCheck } from 'lucide-react';

interface CalculatorProps {
  id: string;
  checkoutUrl: string;
}

export const Calculator = React.memo(function Calculator({ id, checkoutUrl }: CalculatorProps) {
  const [currentWeight, setCurrentWeight] = useState<number>(85);
  const [targetWeight, setTargetWeight] = useState<number>(75);
  const [height, setHeight] = useState<number>(165);
  const [isCalculated, setIsCalculated] = useState<boolean>(false);
  const [simulationData, setSimulationData] = useState<{ day: number; weight: number }[]>([]);

  const handleCalculate = () => {
    if (currentWeight <= targetWeight) {
      alert("Seu peso atual deve ser maior que o peso desejado para simular o emagrecimento.");
      return;
    }

    const diff = currentWeight - targetWeight;
    const projectedLoss = Math.min(diff, Math.max(3, currentWeight * 0.08)); // Max loss around 8-10% of weight or realistic
    const actualProjectedEnd = parseFloat((currentWeight - projectedLoss).toFixed(1));

    const steps = [];
    for (let i = 1; i <= 25; i++) {
      const lostSoFar = (projectedLoss / 25) * i * (1 + Math.sin(i * 0.3) * 0.12); // Add minor natural waves
      steps.push({
        day: i,
        weight: parseFloat((currentWeight - lostSoFar).toFixed(1))
      });
    }

    setSimulationData(steps);
    setIsCalculated(true);
  };

  const waterIntake = parseFloat(((currentWeight * 35) / 1000).toFixed(2));
  const avgLoss = (currentWeight - (simulationData[24]?.weight || targetWeight)).toFixed(1);

  return (
    <div id={`calc-box-${id}`} className="bg-slate-900 text-white rounded-xl sm:rounded-3xl p-3 sm:p-6 md:p-8 shadow-2xl relative overflow-hidden border border-emerald-500/20">
      <div className="absolute top-0 right-0 -mr-16 -mt-16 w-48 h-48 bg-emerald-500/10 rounded-full blur-3xl"></div>
      
      <div className="flex items-center gap-1.5 sm:gap-3 mb-3 sm:mb-6">
        <div className="p-1.5 sm:p-3 bg-emerald-500/20 rounded-lg sm:rounded-2xl text-emerald-400 shrink-0">
          <CalcIcon className="w-4 h-4 sm:w-6 sm:h-6" />
        </div>
        <div>
          <h3 className="font-extrabold text-sm sm:text-xl md:text-2xl tracking-tight text-white mb-0.5 sm:mb-0">Simulador Manjaro Natural 25 Dias</h3>
          <p className="text-slate-400 text-[9px] sm:text-xs">Calcule sua meta realista e veja sua projeção de queima diária</p>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-1.5 sm:gap-4 mb-3 sm:mb-6">
        {/* Current Weight Input */}
        <div className="flex flex-col">
          <label className="text-slate-300 text-[8px] sm:text-xs font-semibold uppercase tracking-wider mb-1 sm:mb-2">Atual (kg)</label>
          <div className="relative">
            <input 
              type="number" 
              value={currentWeight}
              onChange={(e) => {
                const val = parseFloat(e.target.value);
                if (val > 0) setCurrentWeight(val);
              }}
              className="w-full bg-slate-800/80 border border-slate-700 rounded-lg sm:rounded-xl px-2 py-1.5 sm:px-4 sm:py-3 text-xs sm:text-lg text-white font-bold focus:outline-none focus:border-emerald-500 transition-colors"
            />
          </div>
        </div>

        {/* Target Weight Input */}
        <div className="flex flex-col">
          <label className="text-slate-300 text-[8px] sm:text-xs font-semibold uppercase tracking-wider mb-1 sm:mb-2">Meta (kg)</label>
          <div className="relative">
            <input 
              type="number" 
              value={targetWeight}
              onChange={(e) => {
                const val = parseFloat(e.target.value);
                if (val > 0) setTargetWeight(val);
              }}
              className="w-full bg-slate-800/80 border border-slate-700 rounded-lg sm:rounded-xl px-2 py-1.5 sm:px-4 sm:py-3 text-xs sm:text-lg text-white font-bold focus:outline-none focus:border-emerald-500 transition-colors"
            />
          </div>
        </div>

        {/* Height Input */}
        <div className="flex flex-col">
          <label className="text-slate-300 text-[8px] sm:text-xs font-semibold uppercase tracking-wider mb-1 sm:mb-2">Altura (cm)</label>
          <div className="relative">
            <input 
              type="number" 
              value={height}
              onChange={(e) => {
                const val = parseFloat(e.target.value);
                if (val > 0) setHeight(val);
              }}
              className="w-full bg-slate-800/80 border border-slate-700 rounded-lg sm:rounded-xl px-2 py-1.5 sm:px-4 sm:py-3 text-xs sm:text-lg text-white font-bold focus:outline-none focus:border-emerald-500 transition-colors"
            />
          </div>
        </div>
      </div>

      <button
        id="btn-simulate-loss"
        onClick={handleCalculate}
        className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold py-2 sm:py-3.5 px-3 sm:px-6 rounded-lg sm:rounded-2xl flex items-center justify-center gap-1 sm:gap-2 text-[10px] sm:text-base transition-all shadow-lg hover:shadow-emerald-500/20 active:scale-95 duration-150 cursor-pointer"
      >
        <Sparkles className="w-3.5 h-3.5 sm:w-5 sm:h-5 fill-current animate-pulse shrink-0" />
        Visualizar Minha Trajetória de 25 Dias
      </button>

      {/* Interactive Simulation Results */}
      {isCalculated && (
        <div id="simulation-results-block" className="mt-4 sm:mt-8 pt-4 sm:pt-6 border-t border-slate-800 animate-fadeIn">
          <div className="grid grid-cols-2 md:grid-cols-2 gap-2 sm:gap-6 items-stretch">
            
            {/* Numeric Indicators */}
            <div className="space-y-2 flex flex-col justify-between">
              <h4 className="text-emerald-400 font-extrabold text-[8px] sm:text-xs uppercase tracking-wider flex items-center gap-1">
                <span className="w-1 h-1 bg-emerald-400 rounded-full animate-ping shrink-0"></span>
                Diagnóstico Estimado:
              </h4>

              <div className="bg-slate-800/50 rounded-lg sm:rounded-2xl p-1.5 sm:p-4 border border-slate-700 flex items-center gap-1.5 sm:gap-4 flex-1">
                <div className="p-1 sm:p-3 bg-red-500/10 rounded-md sm:rounded-xl text-red-400 shrink-0">
                  <Flame className="w-3.5 h-3.5 sm:w-6 sm:h-6" />
                </div>
                <div>
                  <div className="text-slate-400 text-[7.5px] sm:text-xs font-medium leading-none">Previsão de perda</div>
                  <div className="text-[10px] sm:text-xl font-bold text-white mt-0.5 sm:mt-1">-{avgLoss} kg <span className="text-[8px] sm:text-xs text-slate-400 font-normal">/ 25d</span></div>
                </div>
              </div>

              <div className="bg-slate-800/50 rounded-lg sm:rounded-2xl p-1.5 sm:p-4 border border-slate-700 flex items-center gap-1.5 sm:gap-4 flex-1">
                <div className="p-1 sm:p-3 bg-emerald-500/10 rounded-md sm:rounded-xl text-emerald-400 shrink-0">
                  <Droplet className="w-3.5 h-3.5 sm:w-6 sm:h-6" />
                </div>
                <div>
                  <div className="text-slate-400 text-[7.5px] sm:text-xs font-medium leading-none">Água Recomendada</div>
                  <div className="text-[10px] sm:text-xl font-bold text-emerald-400 mt-0.5 sm:mt-1">{waterIntake}L <span className="text-[8px] sm:text-xs text-slate-400 font-normal">/ dia</span></div>
                </div>
              </div>
            </div>

            {/* Custom SVG chart representation */}
            <div className="bg-slate-800/40 border border-slate-850 rounded-lg sm:rounded-2xl p-2 sm:p-4 flex flex-col justify-between h-36 sm:h-64">
              <div>
                <span className="text-slate-300 font-bold text-[8px] sm:text-xs block leading-tight">Projeção diária</span>
                <span className="text-[7px] sm:text-[10px] text-slate-400">Meta: {targetWeight}kg • Ini: {currentWeight}kg</span>
              </div>
              
              {/* Responsive SVG Chart */}
              <div className="h-16 sm:h-36 w-full mt-1 flex items-end justify-between px-0.5">
                {simulationData.filter((_, idx) => idx % 2 === 0 || idx === 24).map((step, i) => {
                  const maxDiff = currentWeight - (simulationData[24]?.weight || targetWeight);
                  const currentDiff = currentWeight - step.weight;
                  const ratio = maxDiff > 0 ? currentDiff / maxDiff : 0.5;
                  // Calculate dynamic heights (from 20% to 100%)
                  const heightPercent = 20 + ratio * 70;

                  return (
                    <div key={i} className="flex flex-col items-center flex-grow group relative mx-0.5">
                      {/* Tooltip */}
                      <div className="absolute bottom-full mb-1 bg-slate-950 text-white font-extrabold text-[8px] rounded-md px-1 py-0.5 opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none z-10 shadow-lg border border-slate-800">
                        {step.weight} kg
                      </div>
                      
                      {/* Bar Fill */}
                      <div 
                        className="w-full bg-emerald-500/20 hover:bg-emerald-500/40 rounded-t border-t border-emerald-400/50 transition-all duration-500 cursor-help"
                        style={{ height: `${heightPercent}%` }}
                      ></div>
                      
                      {/* Indicator Day Label */}
                      <span className="text-[7px] sm:text-[9px] text-slate-400 font-mono mt-0.5">D{step.day}</span>
                    </div>
                  );
                })}
              </div>

              <div className="flex justify-between items-center text-[7px] sm:text-[10px] text-slate-400 pt-1 border-t border-slate-800/80 font-mono leading-none">
                <span>Ini: {currentWeight}kg</span>
                <span className="text-emerald-400">Fim: {simulationData[24]?.weight}kg</span>
              </div>
            </div>

          </div>

          <div className="mt-3 sm:mt-6 p-2 sm:p-4 bg-emerald-500/10 border border-emerald-500/20 rounded-lg sm:rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-2.5 sm:gap-4">
            <div className="flex items-center gap-1.5 sm:gap-3">
              <UserCheck className="w-3.5 h-3.5 sm:w-5 sm:h-5 text-emerald-400 flex-shrink-0" />
              <div className="text-[9px] sm:text-sm text-slate-200">
                Livre de riscos. Perfil compatível para perder <strong className="text-white">{avgLoss} kg</strong>.
              </div>
            </div>
            
            <a 
              href={checkoutUrl}
              className="w-full sm:w-auto bg-emerald-500 hover:bg-emerald-600 text-white font-extrabold text-[9px] sm:text-xs uppercase px-3 py-2 rounded-lg sm:rounded-xl flex items-center justify-center gap-1 transition-all whitespace-nowrap shadow-md cursor-pointer"
            >
              Começar Agora <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      )}
    </div>
  );
});

export default Calculator;

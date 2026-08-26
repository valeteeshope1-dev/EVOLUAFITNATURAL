import React, { useState, useEffect } from 'react';

// Shared state listener for synchronizing countdowns across the page with zero re-rendering of App.tsx
type CountdownState = { hours: number; minutes: number; seconds: number };
let currentCountdown: CountdownState = { hours: 23, minutes: 59, seconds: 59 };
const listeners = new Set<(state: CountdownState) => void>();

try {
  const saved = localStorage.getItem('manjaronatural25_countdown_hours_v2');
  if (saved) {
    const parsed = JSON.parse(saved);
    if (typeof parsed.hours === 'number' && typeof parsed.minutes === 'number' && typeof parsed.seconds === 'number') {
      currentCountdown = parsed;
    }
  }
} catch (e) {}

let intervalStarted = false;
function initCountdownTicker() {
  if (intervalStarted || typeof window === 'undefined') return;
  intervalStarted = true;

  setInterval(() => {
    let h = currentCountdown.hours;
    let m = currentCountdown.minutes;
    let s = currentCountdown.seconds;

    if (s > 0) {
      s--;
    } else {
      s = 59;
      if (m > 0) {
        m--;
      } else {
        m = 59;
        if (h > 0) {
          h--;
        } else {
          h = 23;
          m = 59;
          s = 59;
        }
      }
    }

    currentCountdown = { hours: h, minutes: m, seconds: s };
    if (s % 10 === 0) {
      try {
        localStorage.setItem('manjaronatural25_countdown_hours_v2', JSON.stringify(currentCountdown));
      } catch (e) {}
    }

    listeners.forEach((fn) => fn(currentCountdown));
  }, 1000);
}

export function useSharedCountdown() {
  const [time, setTime] = useState<CountdownState>(currentCountdown);

  useEffect(() => {
    initCountdownTicker();
    listeners.add(setTime);
    return () => {
      listeners.delete(setTime);
    };
  }, []);

  return time;
}

export const HeroCountdownBox: React.FC = React.memo(() => {
  const countdown = useSharedCountdown();
  return (
    <div className="flex items-center justify-center gap-1.5 sm:gap-3 my-2 select-none">
      <div className="bg-slate-900 border border-slate-700 text-white rounded-xl p-2 sm:p-3 min-w-[50px] sm:min-w-[65px] flex flex-col items-center justify-center shadow-lg">
        <span className="text-xl sm:text-4xl font-extrabold leading-none tracking-tight">
          {String(countdown.hours).padStart(2, '0')}
        </span>
        <span className="text-[8px] sm:text-[9px] uppercase tracking-widest text-slate-400 font-bold mt-1">Horas</span>
      </div>
      <span className="text-xl sm:text-3xl font-extrabold text-emerald-400">:</span>
      <div className="bg-slate-900 border border-slate-700 text-white rounded-xl p-2 sm:p-3 min-w-[50px] sm:min-w-[65px] flex flex-col items-center justify-center shadow-lg">
        <span className="text-xl sm:text-4xl font-extrabold leading-none tracking-tight">
          {String(countdown.minutes).padStart(2, '0')}
        </span>
        <span className="text-[8px] sm:text-[9px] uppercase tracking-widest text-slate-400 font-bold mt-1">Minutos</span>
      </div>
      <span className="text-xl sm:text-3xl font-extrabold text-emerald-400">:</span>
      <div className="bg-slate-900 border border-slate-700 text-white rounded-xl p-2 sm:p-3 min-w-[50px] sm:min-w-[65px] flex flex-col items-center justify-center shadow-lg">
        <span className="text-xl sm:text-4xl font-extrabold leading-none tracking-tight animate-pulse text-emerald-400">
          {String(countdown.seconds).padStart(2, '0')}
        </span>
        <span className="text-[8px] sm:text-[9px] uppercase tracking-widest text-slate-400 font-bold mt-1">Segundos</span>
      </div>
    </div>
  );
});

export const RibbonCountdownString: React.FC = React.memo(() => {
  const countdown = useSharedCountdown();
  return (
    <span>
      {String(countdown.hours).padStart(2, '0')}:{String(countdown.minutes).padStart(2, '0')}:{String(countdown.seconds).padStart(2, '0')}
    </span>
  );
});

export const OfferCountdownCard: React.FC = React.memo(() => {
  const countdown = useSharedCountdown();
  return (
    <div className="flex items-center justify-center gap-1.5 sm:gap-2">
      <div className="bg-slate-950/80 px-2 py-1.5 rounded-lg border border-emerald-500/30 text-center min-w-[42px]">
        <span className="block text-sm sm:text-base font-black text-white font-mono">
          {String(countdown.hours).padStart(2, '0')}
        </span>
        <span className="text-[7px] uppercase font-bold text-emerald-300">Horas</span>
      </div>
      <span className="text-emerald-400 font-black">:</span>
      <div className="bg-slate-950/80 px-2 py-1.5 rounded-lg border border-emerald-500/30 text-center min-w-[42px]">
        <span className="block text-sm sm:text-base font-black text-white font-mono">
          {String(countdown.minutes).padStart(2, '0')}
        </span>
        <span className="text-[7px] uppercase font-bold text-emerald-300">Min</span>
      </div>
      <span className="text-emerald-400 font-black">:</span>
      <div className="bg-slate-950/80 px-2 py-1.5 rounded-lg border border-emerald-500/30 text-center min-w-[42px]">
        <span className="block text-sm sm:text-base font-black text-emerald-400 font-mono animate-pulse">
          {String(countdown.seconds).padStart(2, '0')}
        </span>
        <span className="text-[7px] uppercase font-bold text-emerald-300">Seg</span>
      </div>
    </div>
  );
});

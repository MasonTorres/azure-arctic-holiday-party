import React, { useMemo } from 'react';

const BULB_COLORS = [
  { color: '#ef4444', bg: 'bg-red-500', shadow: 'shadow-red-500/80' },
  { color: '#fbbf24', bg: 'bg-amber-400', shadow: 'shadow-amber-400/80' },
  { color: '#10b981', bg: 'bg-emerald-400', shadow: 'shadow-emerald-400/80' },
  { color: '#38bdf8', bg: 'bg-sky-400', shadow: 'shadow-sky-400/80' },
  { color: '#ec4899', bg: 'bg-pink-400', shadow: 'shadow-pink-400/80' },
];

export const FairyLightsGarland: React.FC<{ count?: number; className?: string }> = ({
  count = 28,
  className = '',
}) => {
  const bulbs = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        id: i,
        ...BULB_COLORS[i % BULB_COLORS.length],
        isEven: i % 2 === 0,
        delay: `${(i * 0.18).toFixed(2)}s`,
      })),
    [count]
  );

  return (
    <div
      className={`w-full overflow-hidden pointer-events-none select-none flex items-start justify-between px-2 ${className}`}
      aria-hidden="true"
    >
      {bulbs.map((b) => (
        <div key={b.id} className="flex flex-col items-center relative">
          {/* Wire segment */}
          <div className="w-6 sm:w-10 h-1.5 border-b-2 border-emerald-700/70 rounded-b-full -mb-0.5" />
          {/* Socket */}
          <div className="w-1.5 h-1 bg-emerald-800 rounded-t-sm" />
          {/* Glowing Bulb */}
          <span
            style={{
              color: b.color,
              animationDelay: b.delay,
            }}
            className={`w-2.5 h-3.5 rounded-full ${b.bg} ${
              b.isEven ? 'bulb-twinkle-a' : 'bulb-twinkle-b'
            }`}
          />
        </div>
      ))}
    </div>
  );
};

export const FestiveBackdrop: React.FC = () => {
  const snowflakes = useMemo(
    () =>
      Array.from({ length: 38 }, (_, i) => ({
        id: i,
        left: `${(i * 2.73) % 100}%`,
        size: i % 5 === 0 ? 16 : i % 3 === 0 ? 13 : 10,
        duration: `${11 + (i % 9) * 2.2}s`,
        delay: `-${(i * 1.3) % 18}s`,
        opacity: i % 4 === 0 ? 0.75 : 0.45,
        char: i % 5 === 0 ? '❄️' : i % 8 === 0 ? '🎄' : i % 7 === 0 ? '✨' : '❅',
      })),
    []
  );

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden select-none" aria-hidden="true">
      {/* Bright Festive Holiday Glows */}
      <div className="absolute -top-28 left-[8%] w-[32rem] h-[20rem] bg-red-400/20 rounded-full blur-[110px]" />
      <div className="absolute -top-24 right-[10%] w-[34rem] h-[22rem] bg-emerald-400/20 rounded-full blur-[110px]" />
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[40rem] h-[18rem] bg-amber-300/20 rounded-full blur-[120px]" />
      <div className="absolute bottom-8 left-[15%] w-[28rem] h-[16rem] bg-sky-300/25 rounded-full blur-[100px]" />
      <div className="absolute bottom-6 right-[15%] w-[28rem] h-[16rem] bg-rose-300/20 rounded-full blur-[100px]" />

      {/* Falling Snowflakes & Sparkles */}
      {snowflakes.map((flake) => (
        <span
          key={flake.id}
          style={{
            left: flake.left,
            fontSize: `${flake.size}px`,
            animationDuration: flake.duration,
            animationDelay: flake.delay,
            opacity: flake.opacity,
          }}
          className="absolute -top-8 text-sky-500/80 drop-shadow-sm animate-snowfall"
        >
          {flake.char}
        </span>
      ))}

      {/* Subtle Bottom Snowy Pine Silhouette Strip */}
      <div className="absolute bottom-0 inset-x-0 h-11 bg-gradient-to-t from-white via-sky-50/90 to-transparent border-t border-sky-200/60 flex items-end justify-between px-6 pb-1.5">
        <div className="text-xs tracking-[0.55em] text-emerald-700/75 hidden sm:block">
          🌲 🎄 🌲 ⛄ 🌲 🎄 🌲 🦌 🌲 🎄 🌲
        </div>
        <div className="text-[11px] font-mono font-bold text-red-700/80">
          ❄️ NORTH POLE HYBRID REGION • LAPLAND-EDGE-01 ❄️
        </div>
        <div className="text-xs tracking-[0.55em] text-emerald-700/75 hidden md:block">
          🌲 🎄 🌲 🎅 🌲 🎄 🌲 🎁 🌲 🎄 🌲
        </div>
      </div>
    </div>
  );
};

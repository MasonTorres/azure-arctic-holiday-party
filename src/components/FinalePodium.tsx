import React, { useEffect } from 'react';
import { Player, SantaSubmission } from '../types';
import { AnimatedSantaSprite } from './AnimatedSantaSprite';
import confetti from 'canvas-confetti';
import { Trophy, Crown, Sparkles, RotateCcw, Award } from 'lucide-react';

interface FinalePodiumProps {
  players: Player[];
  santas: Record<string, SantaSubmission>;
  isAdmin: boolean;
  onRestartParty: () => void;
}

export const FinalePodium: React.FC<FinalePodiumProps> = ({
  players,
  santas,
  isAdmin,
  onRestartParty,
}) => {
  const sorted = [...players].sort((a, b) => b.score - a.score);
  const top3 = sorted.slice(0, 3);

  useEffect(() => {
    confetti({
      particleCount: 140,
      spread: 95,
      origin: { y: 0.55 },
    });
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-8">
      {/* Hero Banner */}
      <div className="text-center space-y-2">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-red-100 border border-red-300 text-red-800 text-xs font-mono font-extrabold shadow-sm">
          <Sparkles className="w-4 h-4 text-amber-500" />
          🎄 MERRY CHRISTMAS • NORTH POLE CONTROL PLANE: 100% HEALTHY 🎅
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold bg-gradient-to-r from-red-600 via-amber-600 to-emerald-600 bg-clip-text text-transparent drop-shadow-sm">
          🏆 Azure Arc Christmas Champions Podium 🦌
        </h1>
        <p className="text-slate-600 text-sm max-w-xl mx-auto">
          Merry Christmas & Happy Holidays to the entire Azure Arc Platform Team for keeping Santa’s hybrid sleigh fleet connected! 🎁❄️
        </p>
      </div>

      {/* Top 3 Podium Cards with Animated Santas */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-end">
        {top3.map((p, idx) => {
          const santa = santas[p.id];
          const medal = idx === 0 ? '🥇 1ST PLACE' : idx === 1 ? '🥈 2ND PLACE' : '🥉 3RD PLACE';
          const borderClass =
            idx === 0
              ? 'border-amber-400 bg-gradient-to-b from-amber-50 to-white md:-translate-y-4'
              : idx === 1
              ? 'border-slate-300 bg-gradient-to-b from-slate-50 to-white'
              : 'border-amber-600/50 bg-gradient-to-b from-orange-50/70 to-white';

          return (
            <div
              key={p.id}
              className={`border-2 rounded-2xl p-6 text-center space-y-3 shadow-xl ${borderClass}`}
            >
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100 border border-amber-300 text-xs font-mono font-extrabold text-amber-900">
                {idx === 0 && <Crown className="w-4 h-4 text-amber-600" />}
                {medal}
              </div>

              <div className="text-2xl font-extrabold text-slate-900 flex items-center justify-center gap-2">
                <span>{p.emoji}</span>
                <span>{p.name}</span>
              </div>
              <div className="text-xs text-sky-700 font-mono font-bold">{p.roleTitle}</div>

              {santa && (
                <div className="bg-gradient-to-b from-sky-50 to-emerald-50/60 rounded-xl border border-sky-200 py-2">
                  <AnimatedSantaSprite
                    imageDataUrl={santa.imageDataUrl}
                    danceStyle={idx === 0 ? 'bounce' : 'disco'}
                    playerColor={p.color}
                    width={175}
                    height={200}
                    phaseOffset={idx}
                  />
                </div>
              )}

              <div className="text-3xl font-extrabold font-mono text-amber-600">
                {p.score} <span className="text-sm font-normal text-slate-500">pts</span>
              </div>

              <div className="grid grid-cols-4 gap-1 text-[11px] font-mono text-slate-700 bg-slate-50 border border-slate-200 p-2.5 rounded-xl">
                <div>
                  <div className="text-slate-400 font-semibold">QUIZ</div>
                  <div className="font-extrabold text-sky-700">{p.quizScore}</div>
                </div>
                <div>
                  <div className="text-slate-400 font-semibold">PUZZLE</div>
                  <div className="font-extrabold text-emerald-700">{p.puzzlePiecesPlaced * 150}</div>
                </div>
                <div>
                  <div className="text-slate-400 font-semibold">RACE</div>
                  <div className="font-extrabold text-rose-700">{p.raceScore || 0}</div>
                </div>
                <div>
                  <div className="text-slate-400 font-semibold">SANTA</div>
                  <div className="font-extrabold text-amber-700">{p.santaVotesReceived * 250}</div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Full 10-Player Standings Table */}
      <div className="bg-white/95 border-2 border-red-200 rounded-2xl p-6 shadow-xl">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-base font-extrabold text-slate-900 flex items-center gap-2">
            <Award className="w-5 h-5 text-red-600" />
            Complete 10-Engineer North Pole Fleet Standings
          </h3>
          {isAdmin && (
            <button
              onClick={onRestartParty}
              className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 border border-slate-300 text-xs font-bold text-slate-800 flex items-center gap-1.5"
            >
              <RotateCcw className="w-3.5 h-3.5" /> Play Another Round (Host)
            </button>
          )}
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="border-b-2 border-slate-200 text-xs font-mono text-slate-500">
                <th className="py-2.5 px-3">RANK</th>
                <th className="py-2.5 px-3">ARC ENGINEER</th>
                <th className="py-2.5 px-3">ROLE</th>
                <th className="py-2.5 px-3">QUIZ PTS</th>
                <th className="py-2.5 px-3">PUZZLE TILES</th>
                <th className="py-2.5 px-3">RACE PTS</th>
                <th className="py-2.5 px-3">SANTA VOTES</th>
                <th className="py-2.5 px-3 text-right">TOTAL SCORE</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {sorted.map((p, i) => (
                <tr key={p.id} className="hover:bg-red-50/40">
                  <td className="py-3 px-3 font-mono font-bold text-slate-500">#{i + 1}</td>
                  <td className="py-3 px-3 font-extrabold text-slate-900 flex items-center gap-2">
                    <span>{p.emoji}</span>
                    <span>{p.name}</span>
                  </td>
                  <td className="py-3 px-3 text-xs text-slate-500">{p.roleTitle}</td>
                  <td className="py-3 px-3 font-mono font-bold text-sky-700">{p.quizScore}</td>
                  <td className="py-3 px-3 font-mono font-bold text-emerald-700">
                    {p.puzzlePiecesPlaced} tiles ({p.puzzlePiecesPlaced * 150} pts)
                  </td>
                  <td className="py-3 px-3 font-mono font-bold text-rose-700">
                    {p.raceScore || 0} pts
                  </td>
                  <td className="py-3 px-3 font-mono font-bold text-amber-700">
                    {p.santaVotesReceived} votes ({p.santaVotesReceived * 250} pts)
                  </td>
                  <td className="py-3 px-3 font-mono font-extrabold text-red-700 text-right text-base">
                    {p.score}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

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
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-red-500/20 border border-amber-400/50 text-amber-200 text-xs font-mono font-bold shadow">
          <Sparkles className="w-4 h-4 text-amber-400" />
          🎄 MERRY CHRISTMAS • NORTH POLE CONTROL PLANE: 100% HEALTHY 🎅
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold bg-gradient-to-r from-red-300 via-amber-200 to-emerald-300 bg-clip-text text-transparent drop-shadow">
          🏆 Azure Arc Christmas Champions Podium 🦌
        </h1>
        <p className="text-slate-300 text-sm max-w-xl mx-auto">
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
              ? 'border-amber-400 bg-gradient-to-b from-amber-500/20 to-[#0b1628] md:-translate-y-4'
              : idx === 1
              ? 'border-slate-300/60 bg-gradient-to-b from-slate-400/15 to-[#0b1628]'
              : 'border-amber-700/60 bg-gradient-to-b from-amber-700/15 to-[#0b1628]';

          return (
            <div
              key={p.id}
              className={`border-2 rounded-2xl p-6 text-center space-y-3 shadow-2xl ${borderClass}`}
            >
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-950/80 text-xs font-mono font-extrabold text-amber-300">
                {idx === 0 && <Crown className="w-4 h-4 text-amber-400" />}
                {medal}
              </div>

              <div className="text-2xl font-extrabold text-white flex items-center justify-center gap-2">
                <span>{p.emoji}</span>
                <span>{p.name}</span>
              </div>
              <div className="text-xs text-cyan-300 font-mono">{p.roleTitle}</div>

              {santa && (
                <div className="bg-[#06101e]/80 rounded-xl border border-slate-800 py-2">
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

              <div className="text-3xl font-extrabold font-mono text-amber-300">
                {p.score} <span className="text-sm font-normal text-slate-400">pts</span>
              </div>

              <div className="grid grid-cols-3 gap-1 text-[11px] font-mono text-slate-300 bg-slate-950/60 p-2.5 rounded-xl">
                <div>
                  <div className="text-slate-500">QUIZ</div>
                  <div className="font-bold text-cyan-300">{p.quizScore}</div>
                </div>
                <div>
                  <div className="text-slate-500">PUZZLE</div>
                  <div className="font-bold text-emerald-300">{p.puzzlePiecesPlaced * 150}</div>
                </div>
                <div>
                  <div className="text-slate-500">SANTA</div>
                  <div className="font-bold text-amber-300">{p.santaVotesReceived * 250}</div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Full 9-Player Standings Table */}
      <div className="bg-[#0b1628] border border-slate-800 rounded-2xl p-6 shadow-xl">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-base font-extrabold text-white flex items-center gap-2">
            <Award className="w-5 h-5 text-cyan-400" />
            Complete 9-Engineer North Pole Fleet Standings
          </h3>
          {isAdmin && (
            <button
              onClick={onRestartParty}
              className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-bold text-slate-200 flex items-center gap-1.5"
            >
              <RotateCcw className="w-3.5 h-3.5" /> Play Another Round (Host)
            </button>
          )}
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="border-b border-slate-800 text-xs font-mono text-slate-400">
                <th className="py-2.5 px-3">RANK</th>
                <th className="py-2.5 px-3">ARC ENGINEER</th>
                <th className="py-2.5 px-3">ROLE</th>
                <th className="py-2.5 px-3">QUIZ PTS</th>
                <th className="py-2.5 px-3">PUZZLE TILES</th>
                <th className="py-2.5 px-3">SANTA VOTES</th>
                <th className="py-2.5 px-3 text-right">TOTAL SCORE</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              {sorted.map((p, i) => (
                <tr key={p.id} className="hover:bg-slate-900/40">
                  <td className="py-3 px-3 font-mono font-bold text-slate-400">#{i + 1}</td>
                  <td className="py-3 px-3 font-bold text-white flex items-center gap-2">
                    <span>{p.emoji}</span>
                    <span>{p.name}</span>
                  </td>
                  <td className="py-3 px-3 text-xs text-slate-400">{p.roleTitle}</td>
                  <td className="py-3 px-3 font-mono text-cyan-300">{p.quizScore}</td>
                  <td className="py-3 px-3 font-mono text-emerald-300">
                    {p.puzzlePiecesPlaced} tiles ({p.puzzlePiecesPlaced * 150} pts)
                  </td>
                  <td className="py-3 px-3 font-mono text-amber-300">
                    {p.santaVotesReceived} votes ({p.santaVotesReceived * 250} pts)
                  </td>
                  <td className="py-3 px-3 font-mono font-extrabold text-amber-300 text-right text-base">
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

import React, { useState } from 'react';
import { GameStage, Player } from '../types';
import {
  Users,
  Bot,
  Crown,
  Play,
  Puzzle,
  Palette,
  Flag,
  Trophy,
  RotateCcw,
  Sliders,
  KeyRound,
  Sparkles,
} from 'lucide-react';
import { FairyLightsGarland } from './FestiveBackdrop';

interface PresenceBarProps {
  players: Player[];
  currentPlayerId: string;
  isAdmin: boolean;
  stage: GameStage;
  botsEnabled: boolean;
  onChangeStage: (stage: GameStage) => void;
  onToggleBots: () => void;
  onSendReaction: (emoji: string, label: string) => void;
  onResetAll: () => void;
  onElevateAdmin: (pin: string) => void;
  onStepDownAdmin: () => void;
}

const REACTIONS = [
  { emoji: '🎅', label: 'Ho Ho Ho!' },
  { emoji: '🎄', label: 'Merry Christmas' },
  { emoji: '🦌', label: 'Sleigh Scale-Out' },
  { emoji: '🎁', label: 'Ship Gift Pod' },
  { emoji: '❄️', label: 'Blizzard!' },
  { emoji: '🔥', label: 'Sev-1 Chimney!' },
];

export const PresenceBar: React.FC<PresenceBarProps> = ({
  players,
  currentPlayerId,
  isAdmin,
  stage,
  botsEnabled,
  onChangeStage,
  onToggleBots,
  onSendReaction,
  onResetAll,
  onElevateAdmin,
  onStepDownAdmin,
}) => {
  const [hostMenuOpen, setHostMenuOpen] = useState(true);
  const [showPinPrompt, setShowPinPrompt] = useState(false);
  const [pinInput, setPinInput] = useState('');
  const sortedPlayers = [...players].sort((a, b) => b.score - a.score);

  const stages: { id: GameStage; label: string; time: string; icon: React.ReactNode }[] = [
    { id: 'lobby', label: '1. Lobby', time: '0-5m', icon: <Users className="w-3.5 h-3.5" /> },
    { id: 'quiz', label: '2. Arc Quiz', time: '5-15m', icon: <Play className="w-3.5 h-3.5" /> },
    { id: 'puzzle', label: '3. Cluster Puzzle', time: '15-25m', icon: <Puzzle className="w-3.5 h-3.5" /> },
    { id: 'race', label: '4. Village Race', time: '25-32m', icon: <Flag className="w-3.5 h-3.5" /> },
    { id: 'santa', label: '5. Draw Santa', time: '32-42m', icon: <Palette className="w-3.5 h-3.5" /> },
    { id: 'finale', label: '6. Podium', time: '42-45m', icon: <Trophy className="w-3.5 h-3.5" /> },
  ];

  const currentStageInfo = stages.find((s) => s.id === stage) || stages[0];

  const handlePinSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onElevateAdmin(pinInput.trim());
    setPinInput('');
    setShowPinPrompt(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 border-b-2 border-red-300 backdrop-blur-md shadow-[0_6px_24px_rgba(220,38,38,0.1)]">
      {/* Candy Cane Festive Top Ribbon */}
      <div className="h-2 w-full candy-cane-bar" />

      {/* Top Row: Brand + Stage Navigation (Admin Only) + Host Controls (Admin Only) */}
      <div className="max-w-7xl mx-auto px-4 py-2.5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-red-600 via-amber-500 to-emerald-600 flex items-center justify-center text-xl shadow-md shadow-red-500/20 border border-amber-300">
            🎄
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-extrabold text-sm sm:text-base tracking-tight bg-gradient-to-r from-red-700 via-amber-600 to-emerald-700 bg-clip-text text-transparent">
                🎅 Azure Arc-tic Christmas Control Plane
              </span>
              <span className="text-[11px] font-mono font-bold px-2 py-0.5 rounded-full bg-red-100 text-red-800 border border-red-300">
                🎁 azcmagent v1.70
              </span>
            </div>
            <div className="text-[11px] text-emerald-700 font-medium flex items-center gap-1.5">
              <Sparkles className="w-3 h-3 text-amber-500" />
              <span>North Pole Holiday Party • {players.length}/10 Workshop Elves Connected</span>
            </div>
          </div>
        </div>

        {/* Center Area: Stage Switcher Pills ONLY for Host Admin; Simple Current Activity Badge for Regular Players */}
        {isAdmin ? (
          <nav className="flex items-center gap-1.5 bg-slate-100 p-1 rounded-xl border border-amber-400/70 overflow-x-auto shadow-inner">
            {stages.map((s) => {
              const active = stage === s.id;
              return (
                <button
                  key={s.id}
                  onClick={() => onChangeStage(s.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 transition whitespace-nowrap ${
                    active
                      ? 'bg-gradient-to-r from-red-600 via-amber-500 to-emerald-600 text-white shadow-md shadow-red-500/20'
                      : 'text-slate-700 hover:bg-white'
                  }`}
                >
                  {s.icon}
                  <span>{s.label}</span>
                  <span className={`text-[10px] font-mono ${active ? 'text-amber-100' : 'text-slate-500'}`}>
                    ({s.time})
                  </span>
                </button>
              );
            })}
          </nav>
        ) : (
          <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-red-50 via-amber-50 to-emerald-50 border border-amber-400 text-xs font-extrabold text-red-800 shadow-sm">
            <span>🎄</span>
            {currentStageInfo.icon}
            <span>Festive Mission: {currentStageInfo.label.replace(/^\d+\.\s*/, '')}</span>
            <span>🦌</span>
          </div>
        )}

        {/* Right Controls: Simulator & Admin Controls ONLY visible to Admin */}
        <div className="flex items-center gap-2">
          {isAdmin ? (
            <>
              <span className="px-2.5 py-1.5 rounded-lg bg-amber-100 border border-amber-400 text-amber-900 text-xs font-extrabold flex items-center gap-1.5">
                <Crown className="w-3.5 h-3.5 text-amber-600" />
                HOST ADMIN
              </span>

              <button
                onClick={onToggleBots}
                title="Populate up to 10 simulated Azure Arc teammates to preview multiplayer solo"
                className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 border transition ${
                  botsEnabled
                    ? 'bg-amber-100 border-amber-500 text-amber-900'
                    : 'bg-slate-100 border-slate-300 text-slate-700 hover:border-emerald-500'
                }`}
              >
                <Bot className="w-3.5 h-3.5" />
                {botsEnabled ? '🤖 10-Player Sim: ON' : '🤖 Fill to 10 Players (Sim)'}
              </button>

              <button
                onClick={onStepDownAdmin}
                title="Switch to regular Player View (hides all Admin & Simulator controls)"
                className="px-2.5 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 border border-slate-300 text-slate-700 text-xs font-mono font-semibold transition"
              >
                Player View
              </button>
            </>
          ) : (
            <div className="relative">
              <button
                onClick={() => setShowPinPrompt(!showPinPrompt)}
                title="Host Organizer Unlock"
                className="p-1.5 rounded-lg bg-slate-100 hover:bg-amber-50 border border-slate-300 text-slate-500 hover:text-amber-700 text-xs font-mono flex items-center gap-1 transition"
              >
                <KeyRound className="w-3.5 h-3.5" />
              </button>

              {showPinPrompt && (
                <form
                  onSubmit={handlePinSubmit}
                  className="absolute right-0 mt-2 w-56 p-3 rounded-xl bg-white border-2 border-amber-400 shadow-2xl z-50 space-y-2"
                >
                  <div className="text-[11px] font-bold text-amber-800 flex items-center gap-1.5">
                    <Crown className="w-3.5 h-3.5 text-amber-600" /> Enter Host Admin PIN
                  </div>
                  <div className="flex gap-1.5">
                    <input
                      type="password"
                      value={pinInput}
                      onChange={(e) => setPinInput(e.target.value)}
                      placeholder="Host PIN"
                      autoFocus
                      className="w-full px-2.5 py-1.5 rounded-lg bg-slate-50 border border-slate-300 font-mono text-xs text-slate-900"
                    />
                    <button
                      type="submit"
                      className="px-3 py-1.5 rounded-lg bg-amber-400 hover:bg-amber-500 text-slate-950 font-bold text-xs"
                    >
                      Unlock
                    </button>
                  </div>
                </form>
              )}
            </div>
          )}

          <button
            onClick={() => setHostMenuOpen(!hostMenuOpen)}
            className="p-1.5 rounded-lg bg-slate-100 border border-slate-300 text-slate-600 hover:text-slate-900"
            title="Toggle Live Reactions & Presence Strip"
          >
            <Sliders className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Second Row: Live Connected Players Strip (All 9 Teammates) + Emoji Reaction Bar */}
      {hostMenuOpen && (
        <div className="bg-gradient-to-r from-red-50/70 via-sky-50/80 to-emerald-50/70 border-t border-red-200/80 px-4 py-2">
          <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
            {/* Connected Agents Pills */}
            <div className="flex items-center gap-1.5 overflow-x-auto py-0.5">
              <span className="text-[11px] font-mono font-bold uppercase text-slate-600 mr-1 flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
                Live Fleet ({players.length}/10):
              </span>
              {sortedPlayers.map((p, idx) => {
                const isMe = p.id === currentPlayerId;
                return (
                  <div
                    key={p.id}
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs border transition shadow-sm ${
                      isMe
                        ? 'bg-red-50 border-red-400 text-slate-900 font-extrabold'
                        : 'bg-white border-slate-200 text-slate-800 font-semibold'
                    }`}
                    style={{ borderLeftColor: p.color, borderLeftWidth: '4px' }}
                  >
                    {p.isAdmin && (
                      <span title="Host Admin" className="text-amber-500">
                        👑
                      </span>
                    )}
                    {idx === 0 && p.score > 0 && !p.isAdmin && (
                      <Crown className="w-3 h-3 text-amber-500" />
                    )}
                    <span>{p.emoji}</span>
                    <span className="truncate max-w-[95px]">{p.name}</span>
                    {isMe && <span className="text-[10px] text-red-600 font-bold">(You)</span>}
                    <span className="font-mono text-[11px] font-bold px-1.5 py-0.2 rounded bg-amber-100 text-amber-900 border border-amber-300">
                      {p.score}
                    </span>
                  </div>
                );
              })}
            </div>

            {/* Instant Reaction Buttons */}
            <div className="flex items-center gap-1">
              <span className="text-[11px] font-semibold text-slate-600 mr-1 hidden sm:inline">React:</span>
              {REACTIONS.map((r) => (
                <button
                  key={r.label}
                  onClick={() => onSendReaction(r.emoji, r.label)}
                  title={`Send ${r.label}`}
                  className="px-2 py-1 rounded-lg bg-white hover:bg-red-50 border border-slate-200 hover:border-red-300 text-xs flex items-center gap-1 transition active:scale-95 shadow-sm"
                >
                  <span>{r.emoji}</span>
                  <span className="hidden lg:inline text-[11px] font-semibold text-slate-700">{r.label}</span>
                </button>
              ))}
              {isAdmin && (
                <button
                  onClick={onResetAll}
                  title="Host Admin: Reset all scores & game state"
                  className="ml-1 p-1.5 rounded-lg bg-rose-100 hover:bg-rose-200 border border-rose-300 text-rose-700 text-xs"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Glowing Christmas Fairy Lights Garland hanging below the header */}
      <FairyLightsGarland count={30} className="-mb-2 bg-white/60 pb-1" />
    </header>
  );
};

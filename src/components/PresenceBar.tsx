import React, { useState } from 'react';
import { GameStage, Player } from '../types';
import {
  Users,
  Bot,
  Crown,
  Play,
  Puzzle,
  Palette,
  Trophy,
  RotateCcw,
  Sliders,
  Lock,
  KeyRound,
} from 'lucide-react';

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
  { emoji: '⚡', label: 'Heartbeat OK' },
  { emoji: '❄️', label: 'Blizzard!' },
  { emoji: '🦌', label: 'Sleigh Scale-Out' },
  { emoji: '🔥', label: 'Sev-1 Outage!' },
  { emoji: '🚀', label: 'Ship to Prod' },
  { emoji: '🎄', label: 'Happy Holidays' },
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
    { id: 'santa', label: '4. Draw & Animate Santa', time: '25-38m', icon: <Palette className="w-3.5 h-3.5" /> },
    { id: 'finale', label: '5. Podium', time: '38-45m', icon: <Trophy className="w-3.5 h-3.5" /> },
  ];

  const currentStageInfo = stages.find((s) => s.id === stage) || stages[0];

  const handlePinSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onElevateAdmin(pinInput.trim());
    setPinInput('');
    setShowPinPrompt(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#070e1a]/95 border-b border-cyan-500/25 backdrop-blur-md">
      {/* Top Row: Brand + Stage Navigation (Admin Only) + Host Controls (Admin Only) */}
      <div className="max-w-7xl mx-auto px-4 py-2.5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center text-lg shadow-md shadow-cyan-500/20">
            🎄
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-extrabold text-sm sm:text-base tracking-tight text-white">
                Azure Arc-tic Control Plane
              </span>
              <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-cyan-500/15 text-cyan-300 border border-cyan-500/30">
                azcmagent v1.70
              </span>
            </div>
            <div className="text-[11px] text-slate-400">
              Teams Live Activity • {players.length}/9 Connected Machines
            </div>
          </div>
        </div>

        {/* Center Area: Stage Switcher Pills ONLY for Host Admin; Simple Current Activity Badge for Regular Players */}
        {isAdmin ? (
          <nav className="flex items-center gap-1.5 bg-[#050b14] p-1 rounded-xl border border-amber-500/40 overflow-x-auto">
            {stages.map((s) => {
              const active = stage === s.id;
              return (
                <button
                  key={s.id}
                  onClick={() => onChangeStage(s.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 transition whitespace-nowrap ${
                    active
                      ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-slate-950 shadow'
                      : 'text-slate-300 hover:bg-slate-800/70'
                  }`}
                >
                  {s.icon}
                  <span>{s.label}</span>
                  <span className={`text-[10px] font-mono ${active ? 'text-slate-900' : 'text-slate-500'}`}>
                    ({s.time})
                  </span>
                </button>
              );
            })}
          </nav>
        ) : (
          <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-[#050b14] border border-slate-800 text-xs font-bold text-cyan-300">
            {currentStageInfo.icon}
            <span>Current Activity: {currentStageInfo.label.replace(/^\d+\.\s*/, '')}</span>
          </div>
        )}

        {/* Right Controls: Simulator & Admin Controls ONLY visible to Admin */}
        <div className="flex items-center gap-2">
          {isAdmin ? (
            <>
              <span className="px-2.5 py-1.5 rounded-lg bg-amber-500/20 border border-amber-400/50 text-amber-300 text-xs font-extrabold flex items-center gap-1.5">
                <Crown className="w-3.5 h-3.5 text-amber-400" />
                HOST ADMIN
              </span>

              <button
                onClick={onToggleBots}
                title="Populate up to 9 simulated Azure Arc teammates to preview multiplayer solo"
                className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 border transition ${
                  botsEnabled
                    ? 'bg-amber-500/20 border-amber-400 text-amber-200'
                    : 'bg-slate-800/80 border-slate-700 text-slate-300 hover:border-cyan-400'
                }`}
              >
                <Bot className="w-3.5 h-3.5" />
                {botsEnabled ? '🤖 9-Player Sim: ON' : '🤖 Fill to 9 Players (Sim)'}
              </button>

              <button
                onClick={onStepDownAdmin}
                title="Switch to regular Player View (hides all Admin & Simulator controls)"
                className="px-2.5 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-300 text-xs font-mono transition"
              >
                Player View
              </button>
            </>
          ) : (
            <div className="relative">
              <button
                onClick={() => setShowPinPrompt(!showPinPrompt)}
                title="Host Organizer Unlock"
                className="p-1.5 rounded-lg bg-slate-900/70 hover:bg-slate-800 border border-slate-800 text-slate-500 hover:text-amber-300 text-xs font-mono flex items-center gap-1 transition"
              >
                <KeyRound className="w-3.5 h-3.5" />
              </button>

              {showPinPrompt && (
                <form
                  onSubmit={handlePinSubmit}
                  className="absolute right-0 mt-2 w-56 p-3 rounded-xl bg-[#0b1628] border border-amber-400/50 shadow-2xl z-50 space-y-2"
                >
                  <div className="text-[11px] font-bold text-amber-300 flex items-center gap-1.5">
                    <Crown className="w-3.5 h-3.5" /> Enter Host Admin PIN
                  </div>
                  <div className="flex gap-1.5">
                    <input
                      type="password"
                      value={pinInput}
                      onChange={(e) => setPinInput(e.target.value)}
                      placeholder="Host PIN"
                      autoFocus
                      className="w-full px-2.5 py-1.5 rounded-lg bg-slate-950 border border-slate-700 font-mono text-xs text-white"
                    />
                    <button
                      type="submit"
                      className="px-3 py-1.5 rounded-lg bg-amber-400 text-slate-950 font-bold text-xs"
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
            className="p-1.5 rounded-lg bg-slate-800/80 border border-slate-700 text-slate-300 hover:text-white"
            title="Toggle Live Reactions & Presence Strip"
          >
            <Sliders className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Second Row: Live Connected Players Strip (All 9 Teammates) + Emoji Reaction Bar */}
      {hostMenuOpen && (
        <div className="bg-[#050b14]/90 border-t border-slate-800/80 px-4 py-2">
          <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
            {/* Connected Agents Pills */}
            <div className="flex items-center gap-1.5 overflow-x-auto py-0.5">
              <span className="text-[11px] font-mono uppercase text-slate-400 mr-1 flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                Live Fleet ({players.length}/9):
              </span>
              {sortedPlayers.map((p, idx) => {
                const isMe = p.id === currentPlayerId;
                return (
                  <div
                    key={p.id}
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs border transition ${
                      isMe
                        ? 'bg-cyan-500/20 border-cyan-400 text-white font-bold'
                        : 'bg-[#0b1628] border-slate-800 text-slate-200'
                    }`}
                    style={{ borderLeftColor: p.color, borderLeftWidth: '3px' }}
                  >
                    {p.isAdmin && (
                      <span title="Host Admin" className="text-amber-400">
                        👑
                      </span>
                    )}
                    {idx === 0 && p.score > 0 && !p.isAdmin && (
                      <Crown className="w-3 h-3 text-amber-400" />
                    )}
                    <span>{p.emoji}</span>
                    <span className="truncate max-w-[95px]">{p.name}</span>
                    {isMe && <span className="text-[10px] text-cyan-300">(You)</span>}
                    <span className="font-mono text-[11px] px-1.5 py-0.2 rounded bg-slate-900 text-amber-300">
                      {p.score}
                    </span>
                  </div>
                );
              })}
            </div>

            {/* Instant Reaction Buttons */}
            <div className="flex items-center gap-1">
              <span className="text-[11px] text-slate-400 mr-1 hidden sm:inline">React:</span>
              {REACTIONS.map((r) => (
                <button
                  key={r.label}
                  onClick={() => onSendReaction(r.emoji, r.label)}
                  title={`Send ${r.label}`}
                  className="px-2 py-1 rounded-lg bg-slate-800/70 hover:bg-slate-700 border border-slate-700/70 text-xs flex items-center gap-1 transition active:scale-95"
                >
                  <span>{r.emoji}</span>
                  <span className="hidden lg:inline text-[11px] text-slate-300">{r.label}</span>
                </button>
              ))}
              {isAdmin && (
                <button
                  onClick={onResetAll}
                  title="Host Admin: Reset all scores & game state"
                  className="ml-1 p-1.5 rounded-lg bg-rose-950/50 hover:bg-rose-900/70 border border-rose-500/30 text-rose-300 text-xs"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

import React from 'react';
import { GameStage, Player } from '../types';
import {
  Server,
  Bot,
  Play,
  Puzzle,
  Palette,
  Flag,
  CheckCircle2,
  Clock,
  Terminal,
  Sparkles,
} from 'lucide-react';

interface LobbyStageProps {
  players: Player[];
  currentPlayerId: string;
  isAdmin: boolean;
  botsEnabled: boolean;
  onToggleBots: () => void;
  onStartStage: (stage: GameStage) => void;
}

export const LobbyStage: React.FC<LobbyStageProps> = ({
  players,
  currentPlayerId,
  isAdmin,
  botsEnabled,
  onToggleBots,
  onStartStage,
}) => {
  // Always render 10 Connected Machine slots for the 10-person Azure Arc team
  const slots = Array.from({ length: 10 }, (_, i) => players[i] || null);

  return (
    <div className="max-w-7xl mx-auto px-4 py-6 space-y-6">
      {/* Hero Banner */}
      <div className="bg-gradient-to-r from-red-50 via-amber-50/90 to-emerald-50 border-2 border-red-400/60 rounded-2xl overflow-hidden shadow-[0_12px_36px_rgba(220,38,38,0.12)] relative">
        <div className="h-2 w-full candy-cane-bar" />
        <div className="p-6 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/90 border border-red-300 text-red-800 text-xs font-mono font-bold shadow-sm">
              <Sparkles className="w-3.5 h-3.5 text-amber-500" />
              🎄 Resource Group: rg-northpole-prod • Target Capacity: 10 Christmas Workshop Elves 🦌
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold bg-gradient-to-r from-red-700 via-amber-600 to-emerald-700 bg-clip-text text-transparent">
              Welcome to Santa’s Hybrid Control Plane! 🎅🎄🎁
            </h2>
            <p className="text-slate-700 text-sm leading-relaxed">
              Move your mouse around—every connected teammate can see your festive live cursor!{' '}
              {isAdmin ? (
                <>
                  Once all 10 Arc agents show <code className="text-emerald-700 font-mono font-bold">Status: Connected</code>, kick off Mission 1 or toggle the 10-Player Simulator to test solo.
                </>
              ) : (
                <>
                  Grab some hot cocoa ☕ while all 10 Azure Arc engineers connect their machines to the North Pole workshop fleet!
                </>
              )}
            </p>
          </div>

          {isAdmin && (
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <button
                onClick={onToggleBots}
                className={`px-4 py-3 rounded-xl font-bold text-xs sm:text-sm flex items-center gap-2 border transition shadow-sm ${
                  botsEnabled
                    ? 'bg-amber-100 border-amber-500 text-amber-900'
                    : 'bg-white border-emerald-400 text-emerald-800 hover:bg-emerald-50'
                }`}
              >
                <Bot className="w-4 h-4" />
                {botsEnabled ? 'Remove Simulated Elves' : '🦌 Simulate Full 10-Player Team'}
              </button>

              <button
                onClick={() => onStartStage('quiz')}
                className="px-5 py-3 rounded-xl bg-gradient-to-r from-red-600 via-amber-500 to-emerald-600 hover:from-red-500 hover:to-emerald-500 text-white font-extrabold text-sm flex items-center gap-2 shadow-lg shadow-red-500/25 border border-amber-300/60 transition"
              >
                <Play className="w-4 h-4 fill-current" />
                🎄 Start Game 1: Heartbeat Quiz
              </button>
            </div>
          )}
        </div>
      </div>

      {/* 45-Minute Agenda Cards (Launch buttons shown ONLY to Host Admin) */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-gradient-to-b from-red-50/90 to-white border-2 border-red-300/80 rounded-2xl p-5 flex flex-col justify-between snow-cap-top shadow-md">
          <div>
            <div className="flex items-center justify-between text-xs font-mono font-bold text-red-700 mb-2">
              <span>🎅 MISSION 01 • 10 MINS</span>
              <span className="px-2 py-0.5 rounded-full bg-red-100 text-red-800 border border-red-300">18 QUESTIONS</span>
            </div>
            <h3 className="text-lg font-extrabold text-slate-900 flex items-center gap-2">
              🔔 Jingle Bell Heartbeat Trivia
            </h3>
            <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
              Fast-finger holiday quiz on `azcmagent`, HIMDS, Arc Gateway, Custom Locations & Christmas curveballs. Speed bonus rewards the fastest elf!
            </p>
          </div>
          {isAdmin && (
            <button
              onClick={() => onStartStage('quiz')}
              className="mt-4 w-full py-2.5 rounded-xl bg-red-600 hover:bg-red-500 text-white text-xs font-bold flex items-center justify-center gap-1.5 transition shadow-sm"
            >
              <Play className="w-3.5 h-3.5" /> 🎄 Launch Trivia Arena (Host)
            </button>
          )}
        </div>

        <div className="bg-gradient-to-b from-emerald-50/90 to-white border-2 border-emerald-300/80 rounded-2xl p-5 flex flex-col justify-between snow-cap-top shadow-md">
          <div>
            <div className="flex items-center justify-between text-xs font-mono font-bold text-emerald-700 mb-2">
              <span>🦌 MISSION 02 • 10 MINS</span>
              <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-300">4×4 & 6×6</span>
            </div>
            <h3 className="text-lg font-extrabold text-slate-900 flex items-center gap-2">
              🧩 Workshop Blueprint Stitch-Up
            </h3>
            <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
              Warm up with a 4×4 Santa picture, then stitch together the 6×6 Team Holiday Stage with live cursors!
            </p>
          </div>
          {isAdmin && (
            <button
              onClick={() => onStartStage('puzzle')}
              className="mt-4 w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold flex items-center justify-center gap-1.5 transition shadow-sm"
            >
              <Puzzle className="w-3.5 h-3.5" /> 🎄 Launch Collaborative Puzzle (Host)
            </button>
          )}
        </div>

        <div className="bg-gradient-to-b from-sky-50/90 to-white border-2 border-sky-300/80 rounded-2xl p-5 flex flex-col justify-between snow-cap-top shadow-md">
          <div>
            <div className="flex items-center justify-between text-xs font-mono font-bold text-sky-800 mb-2">
              <span>🏎️ MISSION 03 • 10 MINS</span>
              <span className="px-2 py-0.5 rounded-full bg-sky-100 text-sky-900 border border-sky-300">3-LAP CIRCUIT</span>
            </div>
            <h3 className="text-lg font-extrabold text-slate-900 flex items-center gap-2">
              🏁 Santa’s Village Grand Prix
            </h3>
            <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
              Hop into your custom sleigh-kart and race everyone around a 2D snowy track through Santa’s Village with candy-cane nitro boost pads!
            </p>
          </div>
          {isAdmin && (
            <button
              onClick={() => onStartStage('race')}
              className="mt-4 w-full py-2.5 rounded-xl bg-sky-600 hover:bg-sky-500 text-white text-xs font-extrabold flex items-center justify-center gap-1.5 transition shadow-sm"
            >
              <Flag className="w-3.5 h-3.5" /> 🏁 Launch Village Race (Host)
            </button>
          )}
        </div>

        <div className="bg-gradient-to-b from-amber-50/90 to-white border-2 border-amber-300/80 rounded-2xl p-5 flex flex-col justify-between snow-cap-top shadow-md">
          <div>
            <div className="flex items-center justify-between text-xs font-mono font-bold text-amber-800 mb-2">
              <span>🎁 MISSION 04 • 10 MINS</span>
              <span className="px-2 py-0.5 rounded-full bg-amber-100 text-amber-900 border border-amber-300">LIVE PUPPET RIG</span>
            </div>
            <h3 className="text-lg font-extrabold text-slate-900 flex items-center gap-2">
              🎨 Draw & Animate Your Santa
            </h3>
            <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
              Draw your best Santa in the 3-zone studio, watch our puppet engine animate all 10 Santas in a live North Pole Parade, and vote for Christmas awards!
            </p>
          </div>
          {isAdmin && (
            <button
              onClick={() => onStartStage('santa')}
              className="mt-4 w-full py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-extrabold flex items-center justify-center gap-1.5 transition shadow-sm"
            >
              <Palette className="w-3.5 h-3.5" /> 🎄 Launch Santa Studio (Host)
            </button>
          )}
        </div>
      </div>

      {/* 10-Player Connected Machines Fleet Grid */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-sm font-mono font-bold uppercase tracking-wider text-slate-700 flex items-center gap-2">
            <Terminal className="w-4 h-4 text-emerald-600" />
            Microsoft.HybridCompute/machines • 10-Node Team Cluster ({players.length}/10 Connected)
          </h3>
          <span className="text-xs text-slate-500 font-mono">
            Agent Version: 1.70 • Heartbeat Interval: Real-time WebSocket
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
          {slots.map((player, index) => {
            if (!player) {
              return (
                <div
                  key={`empty-${index}`}
                  className="bg-white/60 border-2 border-dashed border-sky-200 rounded-xl p-4 flex items-center justify-between text-slate-400"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-xl bg-sky-50 border border-sky-200 flex items-center justify-center font-mono text-xs text-sky-700 font-bold">
                      0{index + 1}
                    </div>
                    <div>
                      <div className="text-xs font-mono font-semibold text-slate-600">
                        arc-node-0{index + 1}.northpole.local
                      </div>
                      <div className="text-[11px] flex items-center gap-1 text-slate-400 mt-0.5">
                        <Clock className="w-3 h-3" /> Awaiting agent onboarding...
                      </div>
                    </div>
                  </div>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-100 text-slate-500 border border-slate-200">
                    Pending
                  </span>
                </div>
              );
            }

            const isMe = player.id === currentPlayerId;
            return (
              <div
                key={player.id}
                className={`bg-white border-2 rounded-xl p-4 flex items-center justify-between transition shadow-sm ${
                  isMe ? 'border-red-400 ring-2 ring-red-400/20' : 'border-slate-200'
                }`}
                style={{ borderLeftColor: player.color, borderLeftWidth: '5px' }}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div
                    className="w-11 h-11 rounded-xl flex items-center justify-center text-2xl shrink-0"
                    style={{ backgroundColor: `${player.color}22` }}
                  >
                    {player.emoji}
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5">
                      <span className="font-extrabold text-sm text-slate-900 truncate">{player.name}</span>
                      {isMe && (
                        <span className="text-[10px] font-mono font-bold px-1.5 py-0.2 rounded bg-red-100 text-red-700 border border-red-300">
                          YOU
                        </span>
                      )}
                      {player.isBot && (
                        <span className="text-[10px] font-mono font-bold px-1.5 py-0.2 rounded bg-amber-100 text-amber-800 border border-amber-300">
                          SIM
                        </span>
                      )}
                    </div>
                    <div className="text-xs text-slate-500 truncate">{player.roleTitle}</div>
                    <div className="text-[10px] font-mono font-bold text-emerald-600 flex items-center gap-1 mt-1">
                      <CheckCircle2 className="w-3 h-3" /> Connected • v1.70
                    </div>
                  </div>
                </div>

                <div className="text-right shrink-0 ml-2">
                  <div className="text-xs text-slate-400 font-mono font-semibold">SCORE</div>
                  <div className="text-lg font-extrabold font-mono text-amber-600">{player.score}</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

import React from 'react';
import { GameStage, Player } from '../types';
import {
  Server,
  Bot,
  Play,
  Puzzle,
  Palette,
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
  // Always render 9 Connected Machine slots for the 9-person Azure Arc team
  const slots = Array.from({ length: 9 }, (_, i) => players[i] || null);

  return (
    <div className="max-w-7xl mx-auto px-4 py-6 space-y-6">
      {/* Hero Banner */}
      <div className="bg-gradient-to-r from-[#260b14]/95 via-[#0f2544]/95 to-[#08241d]/95 border-2 border-red-500/40 rounded-2xl overflow-hidden shadow-[0_12px_40px_rgba(220,38,38,0.16)] relative">
        <div className="h-1.5 w-full candy-cane-bar" />
        <div className="p-6 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-500/20 border border-amber-400/40 text-amber-200 text-xs font-mono">
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              🎄 Resource Group: rg-northpole-prod • Target Capacity: 9 Christmas Workshop Elves 🦌
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold bg-gradient-to-r from-red-200 via-amber-100 to-emerald-200 bg-clip-text text-transparent">
              Welcome to Santa’s Hybrid Control Plane! 🎅🎄🎁
            </h2>
            <p className="text-slate-200 text-sm leading-relaxed">
              Move your mouse around—every connected teammate can see your festive live cursor!{' '}
              {isAdmin ? (
                <>
                  Once all 9 Arc agents show <code className="text-emerald-400 font-mono">Status: Connected</code>, kick off Mission 1 or toggle the 9-Player Simulator to test solo.
                </>
              ) : (
                <>
                  Grab some hot cocoa ☕ while all 9 Azure Arc engineers connect their machines to the North Pole workshop fleet!
                </>
              )}
            </p>
          </div>

          {isAdmin && (
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <button
                onClick={onToggleBots}
                className={`px-4 py-3 rounded-xl font-bold text-xs sm:text-sm flex items-center gap-2 border transition ${
                  botsEnabled
                    ? 'bg-amber-500/20 border-amber-400 text-amber-200'
                    : 'bg-[#070e1a] border-emerald-400/50 text-emerald-200 hover:bg-emerald-500/10'
                }`}
              >
                <Bot className="w-4 h-4" />
                {botsEnabled ? 'Remove Simulated Elves' : '🦌 Simulate Full 9-Player Team'}
              </button>

              <button
                onClick={() => onStartStage('quiz')}
                className="px-5 py-3 rounded-xl bg-gradient-to-r from-red-600 via-amber-500 to-emerald-600 hover:from-red-500 hover:to-emerald-500 text-white font-extrabold text-sm flex items-center gap-2 shadow-lg shadow-red-500/25 border border-amber-300/40 transition"
              >
                <Play className="w-4 h-4 fill-current" />
                🎄 Start Game 1: Heartbeat Quiz
              </button>
            </div>
          )}
        </div>
      </div>

      {/* 45-Minute Agenda Cards (Launch buttons shown ONLY to Host Admin) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-gradient-to-b from-[#1e0c18]/90 to-[#0b1628]/95 border border-red-500/35 rounded-2xl p-5 flex flex-col justify-between snow-cap-top shadow-lg">
          <div>
            <div className="flex items-center justify-between text-xs font-mono text-red-300 mb-2">
              <span>🎅 MISSION 01 • 10 MINS</span>
              <span className="px-2 py-0.5 rounded-full bg-red-500/20 text-amber-200">18 QUESTIONS</span>
            </div>
            <h3 className="text-lg font-bold text-white flex items-center gap-2">
              🔔 Jingle Bell Heartbeat Trivia
            </h3>
            <p className="text-xs text-slate-300 mt-1.5 leading-relaxed">
              Fast-finger holiday quiz on `azcmagent`, HIMDS, Arc Gateway, Custom Locations & Christmas curveballs. Speed bonus rewards the fastest elf!
            </p>
          </div>
          {isAdmin && (
            <button
              onClick={() => onStartStage('quiz')}
              className="mt-4 w-full py-2.5 rounded-xl bg-red-500/20 hover:bg-red-500/30 border border-red-400/40 text-amber-100 text-xs font-bold flex items-center justify-center gap-1.5 transition"
            >
              <Play className="w-3.5 h-3.5" /> 🎄 Launch Trivia Arena (Host)
            </button>
          )}
        </div>

        <div className="bg-gradient-to-b from-[#09221c]/90 to-[#0b1628]/95 border border-emerald-500/35 rounded-2xl p-5 flex flex-col justify-between snow-cap-top shadow-lg">
          <div>
            <div className="flex items-center justify-between text-xs font-mono text-emerald-300 mb-2">
              <span>🦌 MISSION 02 • 10 MINS</span>
              <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-200">36 TILES (4/PLAYER)</span>
            </div>
            <h3 className="text-lg font-bold text-white flex items-center gap-2">
              🧩 Workshop Blueprint Stitch-Up
            </h3>
            <p className="text-xs text-slate-300 mt-1.5 leading-relaxed">
              The North Pole Hybrid Architecture blueprint shattered in a blizzard into a 6×6 grid! Drag & snap tiles together simultaneously with live cursors.
            </p>
          </div>
          {isAdmin && (
            <button
              onClick={() => onStartStage('puzzle')}
              className="mt-4 w-full py-2.5 rounded-xl bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-400/40 text-emerald-100 text-xs font-bold flex items-center justify-center gap-1.5 transition"
            >
              <Puzzle className="w-3.5 h-3.5" /> 🎄 Launch Collaborative Puzzle (Host)
            </button>
          )}
        </div>

        <div className="bg-gradient-to-b from-[#241909]/90 to-[#0b1628]/95 border border-amber-500/35 rounded-2xl p-5 flex flex-col justify-between snow-cap-top shadow-lg">
          <div>
            <div className="flex items-center justify-between text-xs font-mono text-amber-300 mb-2">
              <span>🎁 MISSION 03 • 15 MINS</span>
              <span className="px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-200">LIVE PUPPET RIG</span>
            </div>
            <h3 className="text-lg font-bold text-white flex items-center gap-2">
              🎨 Draw & Animate Your Santa
            </h3>
            <p className="text-xs text-slate-300 mt-1.5 leading-relaxed">
              Draw your best Santa in the 3-zone studio, watch our puppet engine animate all 9 Santas in a live North Pole Parade, and vote for Christmas awards!
            </p>
          </div>
          {isAdmin && (
            <button
              onClick={() => onStartStage('santa')}
              className="mt-4 w-full py-2.5 rounded-xl bg-amber-500/20 hover:bg-amber-500/30 border border-amber-400/40 text-amber-100 text-xs font-bold flex items-center justify-center gap-1.5 transition"
            >
              <Palette className="w-3.5 h-3.5" /> 🎄 Launch Santa Studio & Parade (Host)
            </button>
          )}
        </div>
      </div>

      {/* 9-Player Connected Machines Fleet Grid */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-sm font-mono uppercase tracking-wider text-slate-300 flex items-center gap-2">
            <Terminal className="w-4 h-4 text-cyan-400" />
            Microsoft.HybridCompute/machines • 9-Node Team Cluster ({players.length}/9 Connected)
          </h3>
          <span className="text-xs text-slate-400 font-mono">
            Agent Version: 1.70 • Heartbeat Interval: Real-time WebSocket
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
          {slots.map((player, index) => {
            if (!player) {
              return (
                <div
                  key={`empty-${index}`}
                  className="bg-[#070e1a]/60 border border-dashed border-slate-800 rounded-xl p-4 flex items-center justify-between text-slate-500"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center font-mono text-xs">
                      0{index + 1}
                    </div>
                    <div>
                      <div className="text-xs font-mono font-semibold text-slate-400">
                        arc-node-0{index + 1}.northpole.local
                      </div>
                      <div className="text-[11px] flex items-center gap-1 text-slate-500 mt-0.5">
                        <Clock className="w-3 h-3" /> Awaiting agent onboarding...
                      </div>
                    </div>
                  </div>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-900 text-slate-500">
                    Pending
                  </span>
                </div>
              );
            }

            const isMe = player.id === currentPlayerId;
            return (
              <div
                key={player.id}
                className={`bg-[#0b1628] border rounded-xl p-4 flex items-center justify-between transition shadow-md ${
                  isMe ? 'border-cyan-400 ring-1 ring-cyan-400/30' : 'border-slate-800'
                }`}
                style={{ borderLeftColor: player.color, borderLeftWidth: '4px' }}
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
                      <span className="font-bold text-sm text-white truncate">{player.name}</span>
                      {isMe && (
                        <span className="text-[10px] font-mono px-1.5 py-0.2 rounded bg-cyan-500/20 text-cyan-300">
                          YOU
                        </span>
                      )}
                      {player.isBot && (
                        <span className="text-[10px] font-mono px-1.5 py-0.2 rounded bg-amber-500/20 text-amber-300">
                          SIM
                        </span>
                      )}
                    </div>
                    <div className="text-xs text-slate-400 truncate">{player.roleTitle}</div>
                    <div className="text-[10px] font-mono text-emerald-400 flex items-center gap-1 mt-1">
                      <CheckCircle2 className="w-3 h-3" /> Connected • v1.70
                    </div>
                  </div>
                </div>

                <div className="text-right shrink-0 ml-2">
                  <div className="text-xs text-slate-400 font-mono">SCORE</div>
                  <div className="text-lg font-extrabold font-mono text-amber-300">{player.score}</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

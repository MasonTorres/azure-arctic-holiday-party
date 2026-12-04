import React, { useState } from 'react';
import { ARC_AVATARS, AvatarRole } from '../data/triviaData';
import { Terminal, ShieldCheck, HelpCircle, Sparkles, Server, ArrowRight, Crown, Lock, Gift } from 'lucide-react';
import { FairyLightsGarland } from './FestiveBackdrop';

interface AccessGateProps {
  acceptedVersions: string[];
  onlineCount: number;
  onJoin: (profile: { name: string; avatar: AvatarRole; adminPin?: string }) => void;
}

export const AccessGate: React.FC<AccessGateProps> = ({
  acceptedVersions,
  onlineCount,
  onJoin,
}) => {
  const [step, setStep] = useState<'code' | 'profile'>('code');
  const [versionInput, setVersionInput] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [showHint, setShowHint] = useState(false);
  const [playerName, setPlayerName] = useState('');
  const [selectedAvatar, setSelectedAvatar] = useState<AvatarRole>(ARC_AVATARS[0]);
  const [claimAdmin, setClaimAdmin] = useState<boolean>(false);
  const [adminPinInput, setAdminPinInput] = useState<string>('');
  const [pinError, setPinError] = useState<string | null>(null);

  const handleVerifyVersion = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = versionInput.trim().toLowerCase().replace(/^v/, '');
    const isValid =
      acceptedVersions.some((v) => cleaned === v.toLowerCase() || cleaned.startsWith(v.toLowerCase())) ||
      cleaned === '1.70' ||
      cleaned === '1.69' ||
      cleaned === '1.71' ||
      cleaned === 'arctic';

    if (isValid) {
      setErrorMsg(null);
      setStep('profile');
    } else {
      setErrorMsg(
        `[ERROR 403] Agent version "${versionInput || 'empty'}" rejected by North Pole HCRP endpoint. Expected current release (e.g. 1.70).`
      );
    }
  };

  const handleProfileSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!playerName.trim()) return;
    if (claimAdmin && adminPinInput.trim() !== '1225' && adminPinInput.trim().toLowerCase() !== 'admin') {
      setPinError('Invalid Host Admin PIN');
      return;
    }
    setPinError(null);
    onJoin({
      name: playerName.trim(),
      avatar: selectedAvatar,
      adminPin: claimAdmin ? '1225' : undefined,
    });
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden">
      {/* Ambient Christmas & Northern Lights Glow */}
      <div className="absolute -top-32 left-1/4 w-96 h-96 bg-red-600/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-32 right-1/4 w-96 h-96 bg-emerald-500/25 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/4 right-10 w-72 h-72 bg-amber-400/15 rounded-full blur-3xl pointer-events-none" />

      {/* Top Viewport Fairy Lights */}
      <div className="fixed top-0 inset-x-0 z-20">
        <div className="h-1.5 w-full candy-cane-bar" />
        <FairyLightsGarland count={32} />
      </div>

      <div className="w-full max-w-2xl bg-[#0b1628]/95 border-2 border-red-500/40 rounded-2xl shadow-[0_0_50px_rgba(220,38,38,0.18)] overflow-hidden backdrop-blur-xl z-10 relative">
        {/* Candy Cane Top Trim */}
        <div className="h-2 w-full candy-cane-bar" />

        {/* Hanging Corner Ornaments */}
        <div className="hidden sm:flex flex-col items-center absolute top-2 left-5 pointer-events-none animate-sway z-20">
          <div className="w-0.5 h-5 bg-amber-300/60" />
          <span className="text-xl drop-shadow-[0_2px_8px_rgba(239,68,68,0.8)]">🔴</span>
        </div>
        <div
          style={{ animationDelay: '1.1s' }}
          className="hidden sm:flex flex-col items-center absolute top-2 right-5 pointer-events-none animate-sway z-20"
        >
          <div className="w-0.5 h-7 bg-amber-300/60" />
          <span className="text-xl drop-shadow-[0_2px_8px_rgba(251,191,36,0.8)]">🌟</span>
        </div>

        {/* Terminal Header */}
        <div className="bg-gradient-to-r from-[#190a12] via-[#091526] to-[#081c18] px-5 py-3.5 border-b border-red-500/25 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <span className="w-3 h-3 rounded-full bg-red-500 shadow-[0_0_8px_#ef4444]" />
            <span className="w-3 h-3 rounded-full bg-amber-400 shadow-[0_0_8px_#fbbf24]" />
            <span className="w-3 h-3 rounded-full bg-emerald-500 shadow-[0_0_8px_#10b981]" />
            <span className="ml-2 font-mono text-xs text-amber-200 flex items-center gap-1.5">
              <Terminal className="w-3.5 h-3.5 text-emerald-400" />
              azcmagent connect --resource-group rg-northpole-prod --location lapland-edge
            </span>
          </div>
          <span className="text-xs font-mono px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-400/40 shadow-sm">
            🎄 {onlineCount}/9 Elves Online
          </span>
        </div>

        <div className="p-6 sm:p-8">
          {/* Festive Header Banner */}
          <div className="text-center mb-6">
            <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-gradient-to-r from-red-500/20 via-amber-500/15 to-emerald-500/20 border border-amber-400/40 text-amber-200 text-xs font-bold uppercase tracking-wider mb-3 shadow-sm">
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              🎅 Azure Arc Platform Team Christmas Party 🎄
              <Gift className="w-3.5 h-3.5 text-red-400" />
            </div>
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight bg-gradient-to-r from-red-300 via-amber-200 to-emerald-300 bg-clip-text text-transparent drop-shadow">
              🎄 Operation North Pole Onboarding 🦌
            </h1>
            <p className="text-slate-300 text-sm mt-2">
              Santa’s hybrid sleigh & toy workshop fleet lost heartbeat in a Christmas Eve blizzard! Authenticate your Arc agent to join the festive recovery squad.
            </p>
          </div>

          {step === 'code' ? (
            <form onSubmit={handleVerifyVersion} className="space-y-5">
              {/* Terminal Log Box */}
              <div className="bg-[#050b14] border border-slate-800 rounded-xl p-4 font-mono text-xs sm:text-sm space-y-1.5 text-slate-300">
                <div className="text-slate-500"># Probing North Pole Hybrid Compute Resource Provider...</div>
                <div className="text-emerald-400">✔ Outbound TCP 443 connectivity to *.his.arc.azure.com: OK</div>
                <div className="text-emerald-400">✔ Local HIMDS Managed Identity service: ACTIVE</div>
                <div className="text-amber-300">
                  ⚠ SECURITY GATE: Verify your Azure Arc Connected Machine Agent (`azcmagent`) release version to establish trust.
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-cyan-200 mb-2">
                  🔒 Access Question: What is the current version of the Arc Connected Machine agent?
                </label>
                <div className="flex gap-2">
                  <div className="relative flex-1">
                    <span className="absolute left-3.5 top-1/2 -translate-y-1/2 font-mono text-cyan-400 text-sm">
                      azcmagent v
                    </span>
                    <input
                      type="text"
                      value={versionInput}
                      onChange={(e) => setVersionInput(e.target.value)}
                      placeholder="1.70"
                      autoFocus
                      className="w-full pl-28 pr-4 py-3 bg-[#050b14] border border-cyan-500/40 rounded-xl font-mono text-white placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-cyan-400"
                    />
                  </div>
                  <button
                    type="submit"
                    className="px-6 py-3 rounded-xl bg-gradient-to-r from-red-600 via-rose-500 to-emerald-600 hover:from-red-500 hover:to-emerald-500 text-white font-extrabold flex items-center gap-2 transition shadow-lg shadow-red-500/25 border border-amber-300/30"
                  >
                    🎄 Connect <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {errorMsg && (
                <div className="p-3 rounded-lg bg-rose-950/60 border border-rose-500/40 text-rose-300 font-mono text-xs">
                  {errorMsg}
                </div>
              )}

              <div className="flex items-center justify-between pt-2 border-t border-slate-800/80 text-xs text-slate-400">
                <button
                  type="button"
                  onClick={() => setShowHint(!showHint)}
                  className="inline-flex items-center gap-1.5 text-cyan-400 hover:text-cyan-300 font-mono"
                >
                  <HelpCircle className="w-3.5 h-3.5" />
                  {showHint ? 'Hide CLI Hint' : 'Run `azcmagent version --hint`'}
                </button>
                <span>Teams Call Interactive Session • 9 Players</span>
              </div>

              {showHint && (
                <div className="p-3 rounded-lg bg-cyan-950/40 border border-cyan-500/30 text-cyan-200 font-mono text-xs">
                  💡 <strong>CLI Output:</strong> Latest Microsoft Learn release is <strong>1.70</strong> (Nov 2026) or <strong>1.69</strong> (Oct 2026). Type <code className="bg-slate-900 px-1.5 py-0.5 rounded text-amber-300">1.70</code> to connect!
                </div>
              )}
            </form>
          ) : (
            <form onSubmit={handleProfileSubmit} className="space-y-6">
              <div className="flex items-center gap-2 px-3.5 py-2 rounded-lg bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-xs font-mono">
                <ShieldCheck className="w-4 h-4 shrink-0" />
                Agent v1.70 verified! Now configure your North Pole Engineer identity for the leaderboard & live cursors:
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-200 mb-2">
                  Your Display Name (shown above your live cursor & Santa):
                </label>
                <input
                  type="text"
                  value={playerName}
                  onChange={(e) => setPlayerName(e.target.value)}
                  placeholder="e.g. Alex (or your Teams name)"
                  maxLength={22}
                  autoFocus
                  required
                  className="w-full px-4 py-3 bg-[#050b14] border border-cyan-500/40 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-cyan-400"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-200 mb-2">
                  Choose Your Holiday Azure Arc Persona (9 Team Roles):
                </label>
                <div className="grid grid-cols-3 gap-2.5">
                  {ARC_AVATARS.map((av) => {
                    const active = selectedAvatar.id === av.id;
                    return (
                      <button
                        key={av.id}
                        type="button"
                        onClick={() => setSelectedAvatar(av)}
                        className={`p-2.5 rounded-xl border text-left transition flex items-center gap-2.5 ${
                          active
                            ? 'bg-cyan-500/20 border-cyan-400 ring-2 ring-cyan-400/40'
                            : 'bg-[#050b14]/80 border-slate-800 hover:border-slate-700'
                        }`}
                      >
                        <span className="text-2xl">{av.emoji}</span>
                        <div className="min-w-0">
                          <div className="text-xs font-bold text-white truncate">{av.name}</div>
                          <div className="text-[10px] text-slate-400 truncate">{av.title}</div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              <button
                type="submit"
                disabled={!playerName.trim()}
                className="w-full py-3.5 rounded-xl bg-gradient-to-r from-red-600 via-amber-500 to-emerald-600 hover:from-red-500 hover:via-amber-400 hover:to-emerald-500 disabled:opacity-40 text-slate-950 font-extrabold text-base flex items-center justify-center gap-2 shadow-lg shadow-red-500/25 border border-amber-300/40 transition"
              >
                <Server className="w-5 h-5" />
                🎅 Register Arc Agent & Enter Christmas Lobby 🎄
              </button>

              {/* Discreet Host Organizer Toggle */}
              <div className="pt-1 text-center">
                {!claimAdmin ? (
                  <button
                    type="button"
                    onClick={() => setClaimAdmin(true)}
                    className="text-[11px] font-mono text-slate-500 hover:text-slate-300 inline-flex items-center gap-1 transition"
                  >
                    <Lock className="w-3 h-3" /> Organizer / Host Sign-In
                  </button>
                ) : (
                  <div className="p-3 rounded-xl bg-[#050b14] border border-amber-500/30 space-y-2 text-left">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-amber-300 flex items-center gap-1.5">
                        <Crown className="w-3.5 h-3.5 text-amber-400" /> Host Admin Verification
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          setClaimAdmin(false);
                          setAdminPinInput('');
                          setPinError(null);
                        }}
                        className="text-[11px] font-mono text-slate-400 hover:text-white"
                      >
                        Cancel
                      </button>
                    </div>
                    <div className="flex items-center gap-2">
                      <Lock className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                      <input
                        type="password"
                        value={adminPinInput}
                        onChange={(e) => setAdminPinInput(e.target.value)}
                        placeholder="Enter Host PIN"
                        className="flex-1 px-3 py-1.5 bg-slate-900 border border-amber-500/40 rounded-lg font-mono text-xs text-white"
                      />
                    </div>
                    {pinError && <div className="text-xs font-mono text-rose-400">{pinError}</div>}
                  </div>
                )}
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

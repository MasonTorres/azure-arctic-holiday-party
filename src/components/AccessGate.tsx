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
        <div className="h-2 w-full candy-cane-bar" />
        <FairyLightsGarland count={32} />
      </div>

      <div className="w-full max-w-2xl bg-white/95 border-2 border-red-400/60 rounded-2xl shadow-[0_20px_60px_rgba(220,38,38,0.16)] overflow-hidden backdrop-blur-xl z-10 relative">
        {/* Candy Cane Top Trim */}
        <div className="h-2 w-full candy-cane-bar" />

        {/* Hanging Corner Ornaments */}
        <div className="hidden sm:flex flex-col items-center absolute top-2 left-5 pointer-events-none animate-sway z-20">
          <div className="w-0.5 h-5 bg-amber-500/80" />
          <span className="text-xl drop-shadow-[0_2px_8px_rgba(239,68,68,0.5)]">🔴</span>
        </div>
        <div
          style={{ animationDelay: '1.1s' }}
          className="hidden sm:flex flex-col items-center absolute top-2 right-5 pointer-events-none animate-sway z-20"
        >
          <div className="w-0.5 h-7 bg-amber-500/80" />
          <span className="text-xl drop-shadow-[0_2px_8px_rgba(251,191,36,0.6)]">🌟</span>
        </div>

        {/* Terminal Header */}
        <div className="bg-gradient-to-r from-red-50 via-amber-50/80 to-emerald-50 px-5 py-3.5 border-b border-red-200 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <span className="w-3 h-3 rounded-full bg-red-500 shadow-[0_0_6px_#ef4444]" />
            <span className="w-3 h-3 rounded-full bg-amber-400 shadow-[0_0_6px_#fbbf24]" />
            <span className="w-3 h-3 rounded-full bg-emerald-500 shadow-[0_0_6px_#10b981]" />
            <span className="ml-2 font-mono text-xs text-slate-700 font-semibold flex items-center gap-1.5">
              <Terminal className="w-3.5 h-3.5 text-emerald-600" />
              azcmagent connect --resource-group rg-northpole-prod --location lapland-edge
            </span>
          </div>
          <span className="text-xs font-mono font-bold px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-400 shadow-sm">
            🎄 {onlineCount}/10 Elves Online
          </span>
        </div>

        <div className="p-6 sm:p-8">
          {/* Festive Header Banner */}
          <div className="text-center mb-6">
            <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-gradient-to-r from-red-100 via-amber-100 to-emerald-100 border border-red-300 text-red-800 text-xs font-extrabold uppercase tracking-wider mb-3 shadow-sm">
              <Sparkles className="w-3.5 h-3.5 text-amber-500" />
              🎅 Azure Arc Platform Team Christmas Party 🎄
              <Gift className="w-3.5 h-3.5 text-red-600" />
            </div>
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight bg-gradient-to-r from-red-600 via-amber-600 to-emerald-600 bg-clip-text text-transparent">
              🎄 Operation North Pole Onboarding 🦌
            </h1>
            <p className="text-slate-600 text-sm mt-2">
              Santa’s hybrid sleigh & toy workshop fleet lost heartbeat in a Christmas Eve blizzard! Authenticate your Arc agent to join the festive recovery squad.
            </p>
          </div>

          {step === 'code' ? (
            <form onSubmit={handleVerifyVersion} className="space-y-5">
              {/* Terminal Log Box */}
              <div className="bg-slate-900 border border-slate-300 rounded-xl p-4 font-mono text-xs sm:text-sm space-y-1.5 text-slate-200 shadow-inner">
                <div className="text-slate-400"># Probing North Pole Hybrid Compute Resource Provider...</div>
                <div className="text-emerald-400">✔ Outbound TCP 443 connectivity to *.his.arc.azure.com: OK</div>
                <div className="text-emerald-400">✔ Local HIMDS Managed Identity service: ACTIVE</div>
                <div className="text-amber-300">
                  ⚠ SECURITY GATE: Verify your Azure Arc Connected Machine Agent (`azcmagent`) release version to establish trust.
                </div>
              </div>

              <div>
                <label className="block text-sm font-bold text-slate-800 mb-2">
                  🔒 Access Question: What is the current version of the Arc Connected Machine agent?
                </label>
                <div className="flex gap-2">
                  <div className="relative flex-1">
                    <span className="absolute left-3.5 top-1/2 -translate-y-1/2 font-mono font-bold text-sky-700 text-sm">
                      azcmagent v
                    </span>
                    <input
                      type="text"
                      value={versionInput}
                      onChange={(e) => setVersionInput(e.target.value)}
                      placeholder="1.70"
                      autoFocus
                      className="w-full pl-28 pr-4 py-3 bg-sky-50/70 border-2 border-sky-300 rounded-xl font-mono font-bold text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-red-400 focus:border-red-400"
                    />
                  </div>
                  <button
                    type="submit"
                    className="px-6 py-3 rounded-xl bg-gradient-to-r from-red-600 via-rose-500 to-emerald-600 hover:from-red-500 hover:to-emerald-500 text-white font-extrabold flex items-center gap-2 transition shadow-lg shadow-red-500/25 border border-amber-300/60"
                  >
                    🎄 Connect <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {errorMsg && (
                <div className="p-3 rounded-lg bg-rose-50 border border-rose-300 text-rose-800 font-mono text-xs">
                  {errorMsg}
                </div>
              )}

              <div className="flex items-center justify-between pt-2 border-t border-slate-200 text-xs text-slate-500">
                <button
                  type="button"
                  onClick={() => setShowHint(!showHint)}
                  className="inline-flex items-center gap-1.5 text-sky-700 hover:text-sky-600 font-mono font-semibold"
                >
                  <HelpCircle className="w-3.5 h-3.5" />
                  {showHint ? 'Hide CLI Hint' : 'Run `azcmagent version --hint`'}
                </button>
                <span>Teams Call Interactive Session • 10 Players</span>
              </div>

              {showHint && (
                <div className="p-3 rounded-lg bg-amber-50 border border-amber-300 text-slate-800 font-mono text-xs">
                  💡 <strong>CLI Output:</strong> Latest Microsoft Learn release is <strong>1.70</strong> (Nov 2026) or <strong>1.69</strong> (Oct 2026). Type <code className="bg-white border border-amber-300 px-1.5 py-0.5 rounded text-red-700 font-bold">1.70</code> to connect!
                </div>
              )}
            </form>
          ) : (
            <form onSubmit={handleProfileSubmit} className="space-y-6">
              <div className="flex items-center gap-2 px-3.5 py-2.5 rounded-lg bg-emerald-50 border border-emerald-300 text-emerald-800 text-xs font-mono font-semibold">
                <ShieldCheck className="w-4 h-4 shrink-0 text-emerald-600" />
                Agent v1.70 verified! Now configure your North Pole Engineer identity for the leaderboard & live cursors:
              </div>

              <div>
                <label className="block text-sm font-bold text-slate-800 mb-2">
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
                  className="w-full px-4 py-3 bg-sky-50/70 border-2 border-sky-300 rounded-xl text-slate-900 font-semibold placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-red-400"
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-slate-800 mb-2">
                  Choose Your Holiday Azure Arc Persona (10 Team Roles):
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
                            ? 'bg-red-50 border-red-500 ring-2 ring-red-400/40 shadow-sm'
                            : 'bg-slate-50 border-slate-200 hover:border-sky-300 hover:bg-sky-50/40'
                        }`}
                      >
                        <span className="text-2xl">{av.emoji}</span>
                        <div className="min-w-0">
                          <div className="text-xs font-bold text-slate-900 truncate">{av.name}</div>
                          <div className="text-[10px] text-slate-500 truncate">{av.title}</div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              <button
                type="submit"
                disabled={!playerName.trim()}
                className="w-full py-3.5 rounded-xl bg-gradient-to-r from-red-600 via-amber-500 to-emerald-600 hover:from-red-500 hover:via-amber-400 hover:to-emerald-500 disabled:opacity-40 text-white font-extrabold text-base flex items-center justify-center gap-2 shadow-lg shadow-red-500/25 border border-amber-300/60 transition"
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
                    className="text-[11px] font-mono text-slate-500 hover:text-slate-800 inline-flex items-center gap-1 transition"
                  >
                    <Lock className="w-3 h-3" /> Organizer / Host Sign-In
                  </button>
                ) : (
                  <div className="p-3 rounded-xl bg-amber-50 border border-amber-300 space-y-2 text-left">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-amber-900 flex items-center gap-1.5">
                        <Crown className="w-3.5 h-3.5 text-amber-600" /> Host Admin Verification
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          setClaimAdmin(false);
                          setAdminPinInput('');
                          setPinError(null);
                        }}
                        className="text-[11px] font-mono text-slate-600 hover:text-slate-900"
                      >
                        Cancel
                      </button>
                    </div>
                    <div className="flex items-center gap-2">
                      <Lock className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                      <input
                        type="password"
                        value={adminPinInput}
                        onChange={(e) => setAdminPinInput(e.target.value)}
                        placeholder="Enter Host PIN"
                        className="flex-1 px-3 py-1.5 bg-white border border-amber-400 rounded-lg font-mono text-xs text-slate-900"
                      />
                    </div>
                    {pinError && <div className="text-xs font-mono text-rose-600">{pinError}</div>}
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

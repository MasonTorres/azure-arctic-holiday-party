import React, { useEffect, useRef, useState } from 'react';
import { DanceStyle, Player, SantaSubmission } from '../types';
import { AnimatedSantaSprite } from './AnimatedSantaSprite';
import { generateBotSantaDataUrl } from '../data/northPoleArt';
import {
  Palette,
  Sparkles,
  Undo2,
  Trash2,
  Rocket,
  Wand2,
  Trophy,
  Flame,
  Zap,
  Eye,
  ArrowRight,
  Music,
} from 'lucide-react';

interface SantaStudioProps {
  santas: Record<string, SantaSubmission>;
  players: Player[];
  currentPlayer: Player;
  isAdmin: boolean;
  subPhase: 'draw' | 'parade';
  globalDanceStyle: DanceStyle;
  onSetSubPhase: (sub: 'draw' | 'parade') => void;
  onSetGlobalDance: (style: DanceStyle) => void;
  onSubmitSanta: (payload: {
    podName: string;
    tagline: string;
    imageDataUrl: string;
    danceStyle: DanceStyle;
  }) => void;
  onVoteSanta: (
    targetPlayerId: string,
    category: 'prodReady' | 'funniestOutage' | 'arcSpirit'
  ) => void;
  onGoToFinale: () => void;
}

const PALETTE_COLORS = [
  { name: 'Santa Red', hex: '#ef4444' },
  { name: 'Snow White', hex: '#ffffff' },
  { name: 'Arc Cyan', hex: '#38bdf8' },
  { name: 'Arc Blue', hex: '#0078d4' },
  { name: 'Star Gold', hex: '#facc15' },
  { name: 'Holly Green', hex: '#10b981' },
  { name: 'Warm Peach', hex: '#fed7aa' },
  { name: 'Rich Brown', hex: '#92400e' },
  { name: 'Coal Slate', hex: '#0f172a' },
  { name: 'Neon Pink', hex: '#f472b6' },
];

const STAMPS = [
  { label: '⚡ Arc Badge', text: 'ARC v1.70' },
  { label: '🕶️ Cool Shades', text: '🕶️' },
  { label: '🦌 Antlers', text: '🦌' },
  { label: '🎁 Gift Pod', text: '🎁' },
  { label: '🎄 Tree', text: '🎄' },
  { label: '⭐ Gold Star', text: '⭐' },
  { label: '🔥 Sev-1', text: '🔥' },
];

export const SantaStudio: React.FC<SantaStudioProps> = ({
  santas,
  players,
  currentPlayer,
  isAdmin,
  subPhase,
  globalDanceStyle,
  onSetSubPhase,
  onSetGlobalDance,
  onSubmitSanta,
  onVoteSanta,
  onGoToFinale,
}) => {
  const [localTab, setLocalTab] = useState<'draw' | 'parade'>(subPhase);

  useEffect(() => {
    setLocalTab(subPhase);
  }, [subPhase]);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [brushColor, setBrushColor] = useState('#ef4444');
  const [brushSize, setBrushSize] = useState(10);
  const [isEraser, setIsEraser] = useState(false);
  const [activeStamp, setActiveStamp] = useState<string | null>(null);
  const [showRigGuide, setShowRigGuide] = useState(true);
  const [isDrawing, setIsDrawing] = useState(false);
  const [history, setHistory] = useState<string[]>([]);
  const [previewUrl, setPreviewUrl] = useState<string>('');
  const [podName, setPodName] = useState(
    `santa-${currentPlayer.name.toLowerCase().replace(/[^a-z0-9]/g, '') || 'arc'}-pod`
  );
  const [tagline, setTagline] = useState('Zero-Downtime Chimney Delivery');
  const [danceStyle, setDanceStyle] = useState<DanceStyle>('disco');
  const [syncGlobalDance, setSyncGlobalDance] = useState(false);

  const santaList = Object.values(santas).sort((a, b) => a.submittedAt - b.submittedAt);

  // Initialize starter Santa on first mount so preview works right away
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const existing = santas[currentPlayer.id];
    if (existing) {
      const img = new Image();
      img.onload = () => {
        const ctx = canvas.getContext('2d');
        if (!ctx) return;
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(img, 0, 0);
        setPreviewUrl(existing.imageDataUrl);
      };
      img.src = existing.imageDataUrl;
    } else {
      handleAutoSketchStarter();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const saveSnapshot = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const url = canvas.toDataURL('image/png');
    setPreviewUrl(url);
    setHistory((prev) => [...prev.slice(-14), url]);
  };

  const handleAutoSketchStarter = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const starterUrl = generateBotSantaDataUrl(
      Math.floor(Math.random() * 6),
      currentPlayer.color || '#ef4444'
    );
    const img = new Image();
    img.onload = () => {
      const ctx = canvas.getContext('2d');
      if (!ctx) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, 0, 0);
      saveSnapshot();
    };
    img.src = starterUrl;
  };

  const getCanvasPoint = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current!;
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((e.clientX - rect.left) / rect.width) * canvas.width,
      y: ((e.clientY - rect.top) / rect.height) * canvas.height,
    };
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const pt = getCanvasPoint(e);

    if (activeStamp) {
      ctx.save();
      ctx.globalCompositeOperation = 'source-over';
      if (activeStamp === 'ARC v1.70') {
        ctx.fillStyle = '#0284c7';
        ctx.strokeStyle = '#38bdf8';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.roundRect(pt.x - 42, pt.y - 14, 84, 28, 8);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#ffffff';
        ctx.font = 'bold 13px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('ARC v1.70', pt.x, pt.y);
      } else {
        ctx.font = '38px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(activeStamp, pt.x, pt.y);
      }
      ctx.restore();
      saveSnapshot();
      return;
    }

    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    setIsDrawing(true);
    ctx.beginPath();
    ctx.moveTo(pt.x, pt.y);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.lineWidth = brushSize;
    ctx.globalCompositeOperation = isEraser ? 'destination-out' : 'source-over';
    ctx.strokeStyle = brushColor;
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!isDrawing) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const pt = getCanvasPoint(e);
    ctx.lineTo(pt.x, pt.y);
    ctx.stroke();
  };

  const handlePointerUp = () => {
    if (!isDrawing) return;
    setIsDrawing(false);
    saveSnapshot();
  };

  const handleUndo = () => {
    if (history.length <= 1) return;
    const nextHist = history.slice(0, -1);
    const prevUrl = nextHist[nextHist.length - 1];
    setHistory(nextHist);
    const img = new Image();
    img.onload = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext('2d')!;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, 0, 0);
      setPreviewUrl(prevUrl);
    };
    img.src = prevUrl;
  };

  const handleClear = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d')!;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    saveSnapshot();
  };

  const handleDeploy = () => {
    const canvas = canvasRef.current;
    const dataUrl = canvas ? canvas.toDataURL('image/png') : previewUrl;
    if (!dataUrl) return;
    onSubmitSanta({
      podName: podName.trim() || `santa-${currentPlayer.name.toLowerCase()}`,
      tagline: tagline.trim() || 'Connected to North Pole Arc',
      imageDataUrl: dataUrl,
      danceStyle,
    });
    setLocalTab('parade');
    if (isAdmin) {
      onSetSubPhase('parade');
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-5 space-y-5">
      {/* Sub-navigation Header */}
      <div className="bg-gradient-to-r from-[#240b15]/95 via-[#0b1628]/95 to-[#09221c]/95 border-2 border-amber-500/40 rounded-2xl overflow-hidden shadow-xl">
        <div className="h-1.5 w-full candy-cane-bar" />
        <div className="p-4 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-red-500/20 border border-amber-400/40 flex items-center justify-center text-amber-300 text-xl">
            🎅
          </div>
          <div>
            <h2 className="text-lg font-extrabold text-white">
              🎄 Santa’s Workshop Studio: Draw & Animate Your Santa
            </h2>
            <p className="text-xs text-slate-300">
              Draw your Santa inside the 3 puppet zones—our engine slices Head, Torso & Boots to animate all {santaList.length}/{players.length} Santas in the Christmas Parade!
            </p>
          </div>
        </div>

        {isAdmin && (
          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                setLocalTab('draw');
                onSetSubPhase('draw');
              }}
              className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition ${
                localTab === 'draw'
                  ? 'bg-amber-400 text-slate-950 shadow'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              <Palette className="w-3.5 h-3.5" /> 1. Drawing Studio (All)
            </button>

            <button
              onClick={() => {
                setLocalTab('parade');
                onSetSubPhase('parade');
              }}
              className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition ${
                localTab === 'parade'
                  ? 'bg-gradient-to-r from-cyan-400 to-emerald-400 text-slate-950 shadow'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5" /> 2. Live Animated Parade ({santaList.length} Deployed)
            </button>

            <button
              onClick={onGoToFinale}
              className="px-4 py-2 rounded-xl bg-gradient-to-r from-red-600 via-amber-500 to-emerald-600 text-white font-extrabold text-xs flex items-center gap-1.5 shadow"
            >
              🏆 Final Podium (Host) <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        )}
        </div>
      </div>

      {localTab === 'draw' ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left 4 Columns: Brush Palette, Stamps & Rig Controls */}
          <div className="lg:col-span-4 bg-[#0b1628] border border-slate-800 rounded-2xl p-5 space-y-5">
            <div>
              <div className="text-xs font-mono uppercase text-cyan-300 font-bold mb-2">
                1. Paint Colors
              </div>
              <div className="grid grid-cols-5 gap-2">
                {PALETTE_COLORS.map((c) => (
                  <button
                    key={c.hex}
                    onClick={() => {
                      setBrushColor(c.hex);
                      setIsEraser(false);
                      setActiveStamp(null);
                    }}
                    title={c.name}
                    style={{ backgroundColor: c.hex }}
                    className={`h-9 rounded-xl border-2 transition ${
                      !isEraser && !activeStamp && brushColor === c.hex
                        ? 'border-white scale-110 ring-2 ring-cyan-400'
                        : 'border-slate-700 opacity-85 hover:opacity-100'
                    }`}
                  />
                ))}
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between text-xs font-mono text-slate-300 mb-1.5">
                <span>Brush Thickness</span>
                <span>{brushSize}px</span>
              </div>
              <input
                type="range"
                min={3}
                max={28}
                value={brushSize}
                onChange={(e) => setBrushSize(Number(e.target.value))}
                className="w-full accent-cyan-400"
              />
            </div>

            {/* Quick Fun Stamps */}
            <div>
              <div className="text-xs font-mono uppercase text-amber-300 font-bold mb-2">
                2. Click-to-Place Holiday & Arc Stamps
              </div>
              <div className="flex flex-wrap gap-1.5">
                {STAMPS.map((st) => {
                  const active = activeStamp === st.text;
                  return (
                    <button
                      key={st.label}
                      onClick={() => setActiveStamp(active ? null : st.text)}
                      className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold border transition ${
                        active
                          ? 'bg-amber-400 text-slate-950 border-amber-300 font-bold'
                          : 'bg-[#070e1a] border-slate-800 text-slate-300 hover:border-slate-600'
                      }`}
                    >
                      {st.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Canvas Actions */}
            <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-800">
              <button
                onClick={handleAutoSketchStarter}
                className="col-span-2 py-2.5 rounded-xl bg-cyan-500/15 hover:bg-cyan-500/25 border border-cyan-400/40 text-cyan-200 text-xs font-bold flex items-center justify-center gap-1.5"
              >
                <Wand2 className="w-4 h-4" /> Auto-Sketch Starter Santa (Customize!)
              </button>

              <button
                onClick={handleUndo}
                className="py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold flex items-center justify-center gap-1.5"
              >
                <Undo2 className="w-3.5 h-3.5" /> Undo
              </button>

              <button
                onClick={handleClear}
                className="py-2 rounded-xl bg-rose-950/60 hover:bg-rose-900/70 border border-rose-500/30 text-rose-200 text-xs font-semibold flex items-center justify-center gap-1.5"
              >
                <Trash2 className="w-3.5 h-3.5" /> Clear Canvas
              </button>

              <button
                onClick={() => setShowRigGuide(!showRigGuide)}
                className="col-span-2 py-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 text-xs font-mono flex items-center justify-center gap-1.5"
              >
                <Eye className="w-3.5 h-3.5" />
                {showRigGuide ? 'Hide 3-Zone Puppet Rig Lines' : 'Show 3-Zone Puppet Rig Lines'}
              </button>
            </div>
          </div>

          {/* Center 4 Columns: Interactive 360x440 Drawing Canvas with 3-Zone Puppet Guides */}
          <div className="lg:col-span-4 flex flex-col items-center">
            <div className="relative bg-[#071120] border-2 border-cyan-500/40 rounded-2xl overflow-hidden shadow-2xl">
              {/* 3-Zone Articulation Overlay Guides */}
              {showRigGuide && (
                <div className="absolute inset-0 pointer-events-none z-10 flex flex-col justify-between">
                  <div className="h-[33%] border-b border-dashed border-cyan-400/40 px-3 py-1.5 flex justify-between items-start">
                    <span className="text-[10px] font-mono text-cyan-300/80 bg-slate-950/70 px-1.5 py-0.5 rounded">
                      ZONE 1: HEAD & SANTA HAT (Bobs & Tilts)
                    </span>
                  </div>
                  <div className="h-[38%] border-b border-dashed border-amber-400/40 px-3 py-1.5 flex justify-between items-start">
                    <span className="text-[10px] font-mono text-amber-300/80 bg-slate-950/70 px-1.5 py-0.5 rounded">
                      ZONE 2: BEARD, BELLY & ARMS (Sways & Breathes)
                    </span>
                  </div>
                  <div className="h-[29%] px-3 py-1.5 flex justify-between items-end">
                    <span className="text-[10px] font-mono text-emerald-300/80 bg-slate-950/70 px-1.5 py-0.5 rounded">
                      ZONE 3: LEGS & BOOTS (Left/Right Stepping!)
                    </span>
                  </div>
                </div>
              )}

              <canvas
                ref={canvasRef}
                width={360}
                height={440}
                onPointerDown={handlePointerDown}
                onPointerMove={handlePointerMove}
                onPointerUp={handlePointerUp}
                className="w-[340px] sm:w-[360px] h-[415px] sm:h-[440px] cursor-crosshair touch-none"
              />
            </div>
          </div>

          {/* Right 4 Columns: Live Animated Puppet Preview & Deployment Form */}
          <div className="lg:col-span-4 bg-[#0b1628] border border-slate-800 rounded-2xl p-5 flex flex-col justify-between space-y-4">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono uppercase text-emerald-400 font-bold flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5" /> Live Puppet Animation Preview
                </span>
                <span className="text-[11px] font-mono text-slate-400">60 FPS Rig</span>
              </div>

              <div className="bg-gradient-to-b from-[#06101e] to-[#0f2942] border border-cyan-500/30 rounded-2xl p-2 flex flex-col items-center justify-center">
                {previewUrl && (
                  <AnimatedSantaSprite
                    imageDataUrl={previewUrl}
                    danceStyle={danceStyle}
                    playerColor={currentPlayer.color}
                    width={200}
                    height={230}
                  />
                )}
              </div>

              {/* Choose Dance Move */}
              <div>
                <label className="block text-xs font-mono uppercase text-slate-300 mb-1.5">
                  Choose Animation Choreography:
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {(
                    [
                      { id: 'disco', label: '🕺 Disco Groove' },
                      { id: 'sprint', label: '🚨 Sev-1 Sprint' },
                      { id: 'sleigh', label: '🛷 Arc Sleigh Ride' },
                      { id: 'bounce', label: '🤸 Zero-Downtime Flip' },
                    ] as { id: DanceStyle; label: string }[]
                  ).map((d) => (
                    <button
                      key={d.id}
                      type="button"
                      onClick={() => setDanceStyle(d.id)}
                      className={`py-2 px-2.5 rounded-xl text-xs font-bold border transition ${
                        danceStyle === d.id
                          ? 'bg-cyan-500/20 border-cyan-400 text-cyan-200'
                          : 'bg-[#070e1a] border-slate-800 text-slate-400 hover:text-white'
                      }`}
                    >
                      {d.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Pod Name & Tagline */}
              <div className="space-y-2 pt-1">
                <div>
                  <label className="block text-xs text-slate-400 mb-1">
                    Santa Kubernetes Pod Name:
                  </label>
                  <input
                    type="text"
                    value={podName}
                    onChange={(e) => setPodName(e.target.value)}
                    maxLength={28}
                    className="w-full px-3 py-2 rounded-xl bg-[#070e1a] border border-slate-700 font-mono text-xs text-cyan-300"
                  />
                </div>
                <div>
                  <label className="block text-xs text-slate-400 mb-1">
                    Holiday Deployment Status Message:
                  </label>
                  <input
                    type="text"
                    value={tagline}
                    onChange={(e) => setTagline(e.target.value)}
                    maxLength={40}
                    className="w-full px-3 py-2 rounded-xl bg-[#070e1a] border border-slate-700 text-xs text-white"
                  />
                </div>
              </div>
            </div>

            <button
              onClick={handleDeploy}
              className="w-full py-3.5 rounded-xl bg-gradient-to-r from-emerald-500 via-cyan-500 to-blue-500 hover:from-emerald-400 hover:to-blue-400 text-slate-950 font-extrabold text-sm flex items-center justify-center gap-2 shadow-lg shadow-cyan-500/20 transition"
            >
              <Rocket className="w-4 h-4" />
              Deploy & Animate to North Pole Parade!
            </button>
          </div>
        </div>
      ) : (
        /* PARADE & VOTING STAGE */
        <div className="space-y-5">
          {/* Synchronized Choreography Bar */}
          <div className="bg-gradient-to-r from-[#081b33] via-[#0c2b45] to-[#082438] border border-cyan-400/30 rounded-2xl p-4 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2.5">
              <Music className="w-5 h-5 text-amber-400 animate-bounce" />
              <div>
                <div className="text-sm font-extrabold text-white">
                  🎄 North Pole Animated Santa Parade • Vote for Your Favorites (+250 pts/vote)!
                </div>
                <div className="text-xs text-slate-300">
                  Every teammate’s hand-drawn Santa is rigged & animated live below. Click the award badges under any Santa to cast your votes!
                </div>
              </div>
            </div>

            {isAdmin ? (
              <div className="flex flex-wrap items-center gap-1.5">
                <button
                  onClick={() => setSyncGlobalDance(!syncGlobalDance)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition ${
                    syncGlobalDance
                      ? 'bg-amber-400 text-slate-950 border-amber-300'
                      : 'bg-slate-900 border-slate-700 text-slate-300'
                  }`}
                >
                  {syncGlobalDance ? '✨ Sync All Moves: ON' : 'Sync All Moves: OFF'}
                </button>
                {(
                  [
                    { id: 'disco', label: '🕺 All Disco' },
                    { id: 'sprint', label: '🚨 All Sprint' },
                    { id: 'sleigh', label: '🛷 All Sleigh' },
                    { id: 'bounce', label: '🤸 All Flip' },
                  ] as { id: DanceStyle; label: string }[]
                ).map((d) => (
                  <button
                    key={d.id}
                    onClick={() => {
                      setSyncGlobalDance(true);
                      onSetGlobalDance(d.id);
                    }}
                    className={`px-2.5 py-1.5 rounded-lg text-xs font-bold border transition ${
                      syncGlobalDance && globalDanceStyle === d.id
                        ? 'bg-cyan-500 text-slate-950 border-cyan-300'
                        : 'bg-[#070e1a] border-slate-800 text-slate-300 hover:border-cyan-400'
                    }`}
                  >
                    {d.label}
                  </button>
                ))}
              </div>
            ) : (
              <button
                onClick={() => setLocalTab('draw')}
                className="px-3 py-1.5 rounded-lg bg-[#070e1a] hover:bg-slate-800 border border-slate-700 text-slate-300 text-xs font-semibold flex items-center gap-1.5 transition"
              >
                <Palette className="w-3.5 h-3.5" /> Edit My Santa
              </button>
            )}
          </div>

          {/* 9-Player Animated Santa Parade Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {santaList.map((sub, idx) => {
              const totalVotes =
                sub.votes.prodReady.length +
                sub.votes.funniestOutage.length +
                sub.votes.arcSpirit.length;
              const votedProd = sub.votes.prodReady.includes(currentPlayer.id);
              const votedFunny = sub.votes.funniestOutage.includes(currentPlayer.id);
              const votedSpirit = sub.votes.arcSpirit.includes(currentPlayer.id);

              return (
                <div
                  key={sub.playerId}
                  className="bg-gradient-to-b from-[#09172a] via-[#0c213b] to-[#0f2c47] border border-cyan-500/30 rounded-2xl p-4 flex flex-col justify-between shadow-xl relative overflow-hidden"
                >
                  {/* Top Pod Header */}
                  <div className="flex items-center justify-between gap-2 z-10">
                    <div className="flex items-center gap-2 min-w-0">
                      <span className="text-xl">{sub.playerEmoji}</span>
                      <div className="min-w-0">
                        <div className="font-extrabold text-sm text-white truncate">
                          {sub.playerName}
                        </div>
                        <div className="text-[11px] font-mono text-cyan-300 truncate">
                          pod/{sub.podName}
                        </div>
                      </div>
                    </div>
                    <span className="px-2.5 py-1 rounded-full bg-amber-400/20 border border-amber-400/40 text-amber-300 font-mono text-xs font-bold shrink-0">
                      ⭐ {totalVotes} {totalVotes === 1 ? 'vote' : 'votes'}
                    </span>
                  </div>

                  {/* Animated Sprite Stage */}
                  <div className="my-2 relative flex items-center justify-center bg-[#06101e]/70 rounded-xl border border-slate-800/80 py-2">
                    <AnimatedSantaSprite
                      imageDataUrl={sub.imageDataUrl}
                      danceStyle={syncGlobalDance ? globalDanceStyle : sub.danceStyle}
                      playerColor={sub.playerColor}
                      width={205}
                      height={235}
                      phaseOffset={idx * 0.9}
                    />
                    {/* Snowy ground strip */}
                    <div className="absolute bottom-0 inset-x-0 h-3 bg-gradient-to-t from-slate-200/30 to-transparent rounded-b-xl pointer-events-none" />
                  </div>

                  {/* Tagline */}
                  <div className="text-center text-xs italic text-slate-300 mb-3">
                    "{sub.tagline}"
                  </div>

                  {/* 3 Award Vote Buttons */}
                  <div className="grid grid-cols-3 gap-1.5 pt-2 border-t border-slate-800/90">
                    <button
                      onClick={() => onVoteSanta(sub.playerId, 'prodReady')}
                      className={`p-2 rounded-xl border text-[11px] font-bold flex flex-col items-center gap-1 transition ${
                        votedProd
                          ? 'bg-amber-400/25 border-amber-400 text-amber-200'
                          : 'bg-[#06101e] border-slate-800 text-slate-300 hover:border-amber-400/50'
                      }`}
                    >
                      <Trophy className="w-3.5 h-3.5 text-amber-400" />
                      <span>Prod-Ready</span>
                      <span className="font-mono text-[10px] text-amber-300">
                        ({sub.votes.prodReady.length})
                      </span>
                    </button>

                    <button
                      onClick={() => onVoteSanta(sub.playerId, 'funniestOutage')}
                      className={`p-2 rounded-xl border text-[11px] font-bold flex flex-col items-center gap-1 transition ${
                        votedFunny
                          ? 'bg-rose-500/25 border-rose-400 text-rose-200'
                          : 'bg-[#06101e] border-slate-800 text-slate-300 hover:border-rose-400/50'
                      }`}
                    >
                      <Flame className="w-3.5 h-3.5 text-rose-400" />
                      <span>Best Outage</span>
                      <span className="font-mono text-[10px] text-rose-300">
                        ({sub.votes.funniestOutage.length})
                      </span>
                    </button>

                    <button
                      onClick={() => onVoteSanta(sub.playerId, 'arcSpirit')}
                      className={`p-2 rounded-xl border text-[11px] font-bold flex flex-col items-center gap-1 transition ${
                        votedSpirit
                          ? 'bg-cyan-500/25 border-cyan-400 text-cyan-200'
                          : 'bg-[#06101e] border-slate-800 text-slate-300 hover:border-cyan-400/50'
                      }`}
                    >
                      <Zap className="w-3.5 h-3.5 text-cyan-400" />
                      <span>Arc Spirit</span>
                      <span className="font-mono text-[10px] text-cyan-300">
                        ({sub.votes.arcSpirit.length})
                      </span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};

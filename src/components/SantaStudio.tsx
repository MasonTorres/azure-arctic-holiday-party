import React, { useEffect, useRef, useState } from 'react';
import { DanceStyle, Player, SantaSubmission } from '../types';
import { AnimatedSantaSprite } from './AnimatedSantaSprite';
import { generateBotSantaDataUrl } from '../data/northPoleArt';
import {
  TEAM_CARICATURES,
  TeamMemberCaricature,
  drawTeamMemberCaricature,
} from '../data/teamCaricatures';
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
  Eraser,
  PaintBucket,
  Brush,
  ChevronLeft,
  ChevronRight,
  Users,
  Award,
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
  const [toolMode, setToolMode] = useState<'brush' | 'bucket' | 'eraser' | 'stamp'>('brush');
  const [activeStamp, setActiveStamp] = useState<string | null>(null);
  const [showRigGuide, setShowRigGuide] = useState(true);
  const [showGhostSilhouette, setShowGhostSilhouette] = useState(true);
  const [isDrawing, setIsDrawing] = useState(false);
  const [history, setHistory] = useState<string[]>([]);
  const [previewUrl, setPreviewUrl] = useState<string>('');
  const [podName, setPodName] = useState(
    `santa-${currentPlayer.name.toLowerCase().replace(/[^a-z0-9]/g, '') || 'arc'}-pod`
  );
  const [tagline, setTagline] = useState('Zero-Downtime Chimney Delivery');
  const [danceStyle, setDanceStyle] = useState<DanceStyle>('disco');
  const [syncGlobalDance, setSyncGlobalDance] = useState(false);
  const [roamParadeOnScreen, setRoamParadeOnScreen] = useState(true);
  const [spotlightIndex, setSpotlightIndex] = useState<number | null>(null);
  const [blindVoteMode, setBlindVoteMode] = useState(true);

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

  const hexToRgba = (hex: string): [number, number, number, number] => {
    const clean = hex.replace('#', '');
    const num = parseInt(clean, 16);
    return [(num >> 16) & 255, (num >> 8) & 255, num & 255, 255];
  };

  const floodFillCanvas = (startX: number, startY: number, fillHex: string) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const w = canvas.width;
    const h = canvas.height;
    const x0 = Math.max(0, Math.min(w - 1, Math.floor(startX)));
    const y0 = Math.max(0, Math.min(h - 1, Math.floor(startY)));

    const imgData = ctx.getImageData(0, 0, w, h);
    const data = imgData.data;
    const [fr, fg, fb, fa] = hexToRgba(fillHex);

    const startIdx = (y0 * w + x0) * 4;
    const sr = data[startIdx];
    const sg = data[startIdx + 1];
    const sb = data[startIdx + 2];
    const sa = data[startIdx + 3];

    // Avoid no-op if already same color
    if (
      Math.abs(sr - fr) < 8 &&
      Math.abs(sg - fg) < 8 &&
      Math.abs(sb - fb) < 8 &&
      Math.abs(sa - fa) < 8
    ) {
      return;
    }

    const tolerance = 38;
    const matchesStart = (idx: number) =>
      Math.abs(data[idx] - sr) <= tolerance &&
      Math.abs(data[idx + 1] - sg) <= tolerance &&
      Math.abs(data[idx + 2] - sb) <= tolerance &&
      Math.abs(data[idx + 3] - sa) <= tolerance;

    const visited = new Uint8Array(w * h);
    const stack: number[] = [x0, y0];
    visited[y0 * w + x0] = 1;

    while (stack.length > 0) {
      const cy = stack.pop()!;
      const cx = stack.pop()!;
      const pIdx = (cy * w + cx) * 4;

      data[pIdx] = fr;
      data[pIdx + 1] = fg;
      data[pIdx + 2] = fb;
      data[pIdx + 3] = fa;

      const neighbors = [
        [cx + 1, cy],
        [cx - 1, cy],
        [cx, cy + 1],
        [cx, cy - 1],
      ];
      for (let i = 0; i < 4; i++) {
        const nx = neighbors[i][0];
        const ny = neighbors[i][1];
        if (nx >= 0 && nx < w && ny >= 0 && ny < h) {
          const vIdx = ny * w + nx;
          if (!visited[vIdx]) {
            visited[vIdx] = 1;
            if (matchesStart(vIdx * 4)) {
              stack.push(nx, ny);
            }
          }
        }
      }
    }

    ctx.putImageData(imgData, 0, 0);
    saveSnapshot();
  };

  const handleStampTeammateHead = (memberId: TeamMemberCaricature['id']) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Clear Zone 1 (Head area: y 0..145) and stamp ONLY the selected teammate's caricature head + Santa hat!
    ctx.save();
    ctx.clearRect(40, 0, 280, 145);

    // Clip tightly around the head & neck circle so any raised arms or shoulders from the full caricature are excluded
    ctx.beginPath();
    ctx.ellipse(180, 82, 54, 62, 0, 0, Math.PI * 2);
    ctx.clip();

    // Draw the teammate caricature scaled so their head sits centered at (180, 92)
    drawTeamMemberCaricature(ctx, memberId, 180, 178, 0.85, {
      t: 0,
      isDancing: false,
      danceMove: 'groove',
    });
    ctx.restore();

    // Crown them with a festive Santa Hat right on top (unclipped within Zone 1)!
    ctx.save();
    ctx.fillStyle = '#ef4444';
    ctx.strokeStyle = '#991b1b';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(132, 42);
    ctx.quadraticCurveTo(185, -4, 244, 34);
    ctx.lineTo(226, 48);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // White fur brim
    ctx.fillStyle = '#ffffff';
    ctx.strokeStyle = '#cbd5e1';
    ctx.beginPath();
    ctx.roundRect(128, 34, 102, 14, 7);
    ctx.fill();
    ctx.stroke();

    // Pom-pom
    ctx.beginPath();
    ctx.arc(246, 34, 10, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.restore();
    saveSnapshot();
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

    if (toolMode === 'stamp' && activeStamp) {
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

    if (toolMode === 'bucket') {
      floodFillCanvas(pt.x, pt.y, brushColor);
      return;
    }

    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    setIsDrawing(true);
    ctx.beginPath();
    ctx.moveTo(pt.x, pt.y);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.lineWidth = brushSize;
    ctx.globalCompositeOperation = toolMode === 'eraser' ? 'destination-out' : 'source-over';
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
                🎄 Santa’s Workshop Studio: 5-Part Articulated Rig & Live Parade
              </h2>
              <p className="text-xs text-slate-300">
                Draw your Santa or stamp a teammate’s caricature head—our 5-part rig animates Head, Left Arm, Torso, Right Arm & Boots at 60 FPS!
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
          {/* Left 4 Columns: Tool Modes, Colors, Teammate Head Stamps & Rig Controls */}
          <div className="lg:col-span-4 bg-[#0b1628] border border-slate-800 rounded-2xl p-5 space-y-4">
            {/* Tool Switcher: Brush, Paint Bucket, Eraser */}
            <div>
              <div className="text-xs font-mono uppercase text-cyan-300 font-bold mb-2">
                1. Drawing Tool
              </div>
              <div className="grid grid-cols-3 gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setToolMode('brush');
                    setActiveStamp(null);
                  }}
                  className={`py-2 px-3 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 border transition ${
                    toolMode === 'brush'
                      ? 'bg-cyan-500 text-slate-950 border-cyan-300 shadow'
                      : 'bg-[#070e1a] border-slate-800 text-slate-300 hover:border-slate-600'
                  }`}
                >
                  <Brush className="w-3.5 h-3.5" /> Brush
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setToolMode('bucket');
                    setActiveStamp(null);
                  }}
                  className={`py-2 px-3 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 border transition ${
                    toolMode === 'bucket'
                      ? 'bg-amber-400 text-slate-950 border-amber-300 shadow'
                      : 'bg-[#070e1a] border-slate-800 text-slate-300 hover:border-slate-600'
                  }`}
                >
                  <PaintBucket className="w-3.5 h-3.5" /> Fill Bucket
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setToolMode('eraser');
                    setActiveStamp(null);
                  }}
                  className={`py-2 px-3 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 border transition ${
                    toolMode === 'eraser'
                      ? 'bg-rose-500 text-white border-rose-300 shadow'
                      : 'bg-[#070e1a] border-slate-800 text-slate-300 hover:border-slate-600'
                  }`}
                >
                  <Eraser className="w-3.5 h-3.5" /> Eraser
                </button>
              </div>
            </div>

            {/* Paint Colors */}
            <div>
              <div className="text-xs font-mono uppercase text-cyan-300 font-bold mb-2">
                2. Paint Colors {toolMode === 'bucket' && '(Click Canvas to Flood-Fill!)'}
              </div>
              <div className="grid grid-cols-5 gap-2">
                {PALETTE_COLORS.map((c) => (
                  <button
                    key={c.hex}
                    onClick={() => {
                      setBrushColor(c.hex);
                      if (toolMode === 'eraser' || toolMode === 'stamp') {
                        setToolMode('brush');
                      }
                      setActiveStamp(null);
                    }}
                    title={c.name}
                    style={{ backgroundColor: c.hex }}
                    className={`h-8 rounded-xl border-2 transition ${
                      (toolMode === 'brush' || toolMode === 'bucket') && brushColor === c.hex
                        ? 'border-white scale-110 ring-2 ring-cyan-400'
                        : 'border-slate-700 opacity-85 hover:opacity-100'
                    }`}
                  />
                ))}
              </div>
            </div>

            {/* Brush Size */}
            <div>
              <div className="flex items-center justify-between text-xs font-mono text-slate-300 mb-1">
                <span>{toolMode === 'eraser' ? 'Eraser Size' : 'Brush Thickness'}</span>
                <span>{brushSize}px</span>
              </div>
              <input
                type="range"
                min={3}
                max={32}
                value={brushSize}
                onChange={(e) => setBrushSize(Number(e.target.value))}
                className="w-full accent-cyan-400"
              />
            </div>

            {/* Stamp Teammate Head into Zone 1 */}
            <div>
              <div className="text-xs font-mono uppercase text-emerald-300 font-bold mb-1.5 flex items-center gap-1.5">
                <Users className="w-3.5 h-3.5" /> 3. Stamp Teammate Head (Zone 1)
              </div>
              <p className="text-[11px] text-slate-400 mb-2">
                One-click stamps any teammate’s caricature head + Santa hat into the Head zone!
              </p>
              <div className="grid grid-cols-4 gap-1.5">
                {TEAM_CARICATURES.map((tm) => (
                  <button
                    key={tm.id}
                    type="button"
                    onClick={() => handleStampTeammateHead(tm.id)}
                    className="px-2 py-1.5 rounded-lg bg-[#070e1a] hover:bg-emerald-500/20 border border-slate-800 hover:border-emerald-400/60 text-[11px] font-bold text-slate-200 hover:text-emerald-200 transition truncate"
                    title={`Stamp ${tm.name}'s head into Zone 1`}
                  >
                    🎅 {tm.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Quick Fun Props Stamps */}
            <div>
              <div className="text-xs font-mono uppercase text-amber-300 font-bold mb-1.5">
                4. Click-to-Place Holiday & Arc Props
              </div>
              <div className="flex flex-wrap gap-1.5">
                {STAMPS.map((st) => {
                  const active = toolMode === 'stamp' && activeStamp === st.text;
                  return (
                    <button
                      key={st.label}
                      onClick={() => {
                        if (active) {
                          setActiveStamp(null);
                          setToolMode('brush');
                        } else {
                          setActiveStamp(st.text);
                          setToolMode('stamp');
                        }
                      }}
                      className={`px-2.5 py-1 rounded-lg text-xs font-semibold border transition ${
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
                className="col-span-2 py-2 rounded-xl bg-cyan-500/15 hover:bg-cyan-500/25 border border-cyan-400/40 text-cyan-200 text-xs font-bold flex items-center justify-center gap-1.5"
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
                className="py-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 text-[11px] font-mono flex items-center justify-center gap-1"
              >
                <Eye className="w-3.5 h-3.5" />
                {showRigGuide ? 'Hide Rig Zones' : 'Show Rig Zones'}
              </button>

              <button
                onClick={() => setShowGhostSilhouette(!showGhostSilhouette)}
                className="py-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 text-[11px] font-mono flex items-center justify-center gap-1"
              >
                <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                {showGhostSilhouette ? 'Hide Ghost Guide' : 'Show Ghost Guide'}
              </button>
            </div>
          </div>

          {/* Center 4 Columns: Interactive 360x440 Drawing Canvas with 5-Part Puppet Rig & Ghost Mannequin */}
          <div className="lg:col-span-4 flex flex-col items-center">
            <div className="relative bg-[#071120] border-2 border-cyan-500/40 rounded-2xl overflow-hidden shadow-2xl">
              {/* Faint Santa Mannequin Ghost Silhouette (Non-exported visual guide) */}
              {showGhostSilhouette && (
                <svg
                  viewBox="0 0 360 440"
                  className="absolute inset-0 w-full h-full pointer-events-none z-0 opacity-20"
                >
                  {/* Head & Hat Guide */}
                  <circle cx="180" cy="82" r="44" fill="none" stroke="#38bdf8" strokeWidth="2" strokeDasharray="4 4" />
                  {/* Left Arm Guide (x: 0..100) */}
                  <rect x="20" y="152" width="68" height="115" rx="28" fill="none" stroke="#f59e0b" strokeWidth="2" strokeDasharray="4 4" />
                  {/* Center Torso Guide (x: 80..280) */}
                  <ellipse cx="180" cy="235" rx="76" ry="78" fill="none" stroke="#f59e0b" strokeWidth="2" strokeDasharray="4 4" />
                  {/* Right Arm Guide (x: 260..340) */}
                  <rect x="272" y="152" width="68" height="115" rx="28" fill="none" stroke="#f59e0b" strokeWidth="2" strokeDasharray="4 4" />
                  {/* Left Boot Guide */}
                  <rect x="112" y="320" width="54" height="96" rx="18" fill="none" stroke="#10b981" strokeWidth="2" strokeDasharray="4 4" />
                  {/* Right Boot Guide */}
                  <rect x="194" y="320" width="54" height="96" rx="18" fill="none" stroke="#10b981" strokeWidth="2" strokeDasharray="4 4" />
                </svg>
              )}

              {/* 5-Zone Articulation Overlay Guides */}
              {showRigGuide && (
                <div className="absolute inset-0 pointer-events-none z-10 flex flex-col justify-between">
                  <div className="h-[33%] border-b border-dashed border-cyan-400/40 px-3 py-1.5 flex justify-between items-start">
                    <span className="text-[10px] font-mono text-cyan-300/90 bg-slate-950/80 px-1.5 py-0.5 rounded">
                      ZONE 1: HEAD & HAT (Bobs & Tilts)
                    </span>
                  </div>
                  <div className="h-[38%] border-b border-dashed border-amber-400/40 relative flex">
                    {/* Left Arm Sub-Zone (0..28%) */}
                    <div className="w-[28%] h-full border-r border-dashed border-amber-400/35 p-1 flex items-end justify-center">
                      <span className="text-[9px] font-mono text-amber-200/90 bg-slate-950/80 px-1 py-0.5 rounded text-center">
                        LEFT ARM (Waves!)
                      </span>
                    </div>
                    {/* Center Torso Sub-Zone (28..72%) */}
                    <div className="w-[44%] h-full p-1.5 flex items-start justify-center">
                      <span className="text-[9px] font-mono text-amber-300/90 bg-slate-950/80 px-1.5 py-0.5 rounded text-center">
                        TORSO & COAT
                      </span>
                    </div>
                    {/* Right Arm Sub-Zone (72..100%) */}
                    <div className="w-[28%] h-full border-l border-dashed border-amber-400/35 p-1 flex items-end justify-center">
                      <span className="text-[9px] font-mono text-amber-200/90 bg-slate-950/80 px-1 py-0.5 rounded text-center">
                        RIGHT ARM (Waves!)
                      </span>
                    </div>
                  </div>
                  <div className="h-[29%] relative flex">
                    <div className="w-1/2 h-full border-r border-dashed border-emerald-400/35 p-1.5 flex items-end justify-center">
                      <span className="text-[9px] font-mono text-emerald-300/90 bg-slate-950/80 px-1.5 py-0.5 rounded">
                        LEFT BOOT (Steps)
                      </span>
                    </div>
                    <div className="w-1/2 h-full p-1.5 flex items-end justify-center">
                      <span className="text-[9px] font-mono text-emerald-300/90 bg-slate-950/80 px-1.5 py-0.5 rounded">
                        RIGHT BOOT (Steps)
                      </span>
                    </div>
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
                className="relative z-10 w-[340px] sm:w-[360px] h-[415px] sm:h-[440px] cursor-crosshair touch-none"
              />
            </div>
            <div className="mt-2 text-[11px] font-mono text-slate-400 text-center">
              💡 Tip: Draw Santa’s arms outstretched into the Left & Right Arm boxes so they wave!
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
          {/* Synchronized Choreography & Runway Controls Bar */}
          <div className="bg-gradient-to-r from-[#081b33] via-[#0c2b45] to-[#082438] border border-cyan-400/30 rounded-2xl p-4 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2.5">
              <Music className="w-5 h-5 text-amber-400 animate-bounce" />
              <div>
                <div className="text-sm font-extrabold text-white flex items-center gap-2">
                  🎄 North Pole Animated Santa Parade • 1 Golden Trophy Per Category (+250 pts/vote)!
                </div>
                <div className="text-xs text-slate-300">
                  Award your 3 category trophies (<span className="text-amber-300 font-semibold">🏆 Prod-Ready</span>,{' '}
                  <span className="text-rose-300 font-semibold">🔥 Best Outage</span>,{' '}
                  <span className="text-cyan-300 font-semibold">⚡ Arc Spirit</span>) to any Santa below!
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                onClick={() => setRoamParadeOnScreen(!roamParadeOnScreen)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition ${
                  roamParadeOnScreen
                    ? 'bg-emerald-500/25 border-emerald-400 text-emerald-200'
                    : 'bg-[#070e1a] border-slate-700 text-slate-300'
                }`}
              >
                {roamParadeOnScreen ? '🎅 Roaming Stage: ON' : '🎅 Roaming Stage: OFF'}
              </button>

              <button
                onClick={() =>
                  setSpotlightIndex(spotlightIndex === null && santaList.length > 0 ? 0 : null)
                }
                className={`px-3 py-1.5 rounded-lg text-xs font-bold border flex items-center gap-1 transition ${
                  spotlightIndex !== null
                    ? 'bg-amber-400 text-slate-950 border-amber-300 shadow'
                    : 'bg-[#070e1a] border-slate-700 text-slate-300 hover:border-amber-400/60'
                }`}
              >
                <Award className="w-3.5 h-3.5" />
                {spotlightIndex !== null ? 'Exit Runway Spotlight' : '✨ Runway Spotlight'}
              </button>

              <button
                onClick={() => setBlindVoteMode(!blindVoteMode)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition ${
                  blindVoteMode
                    ? 'bg-purple-500/25 border-purple-400 text-purple-200'
                    : 'bg-[#070e1a] border-slate-700 text-slate-300'
                }`}
                title="Hide artist names for unbiased blind voting!"
              >
                {blindVoteMode ? '🎭 Blind Judging: ON' : '👀 Artist Names: SHOWN'}
              </button>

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
          </div>

          {/* Your 3 Golden Trophy Votes Status Bar */}
          {(() => {
            const myProdPick = santaList.find((s) => s.votes.prodReady.includes(currentPlayer.id));
            const myFunnyPick = santaList.find((s) =>
              s.votes.funniestOutage.includes(currentPlayer.id)
            );
            const mySpiritPick = santaList.find((s) =>
              s.votes.arcSpirit.includes(currentPlayer.id)
            );
            return (
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="bg-[#09172a]/90 border border-amber-400/30 rounded-xl px-3.5 py-2.5 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Trophy className="w-4 h-4 text-amber-400 shrink-0" />
                    <span className="text-xs font-bold text-amber-200">Your Prod-Ready Trophy:</span>
                  </div>
                  <span className="text-xs font-mono text-white truncate max-w-[140px]">
                    {myProdPick
                      ? `pod/${myProdPick.podName}`
                      : 'Not cast yet (Click below!)'}
                  </span>
                </div>
                <div className="bg-[#09172a]/90 border border-rose-400/30 rounded-xl px-3.5 py-2.5 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Flame className="w-4 h-4 text-rose-400 shrink-0" />
                    <span className="text-xs font-bold text-rose-200">Your Best Outage Trophy:</span>
                  </div>
                  <span className="text-xs font-mono text-white truncate max-w-[140px]">
                    {myFunnyPick
                      ? `pod/${myFunnyPick.podName}`
                      : 'Not cast yet (Click below!)'}
                  </span>
                </div>
                <div className="bg-[#09172a]/90 border border-cyan-400/30 rounded-xl px-3.5 py-2.5 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Zap className="w-4 h-4 text-cyan-400 shrink-0" />
                    <span className="text-xs font-bold text-cyan-200">Your Arc Spirit Trophy:</span>
                  </div>
                  <span className="text-xs font-mono text-white truncate max-w-[140px]">
                    {mySpiritPick
                      ? `pod/${mySpiritPick.podName}`
                      : 'Not cast yet (Click below!)'}
                  </span>
                </div>
              </div>
            );
          })()}

          {/* Unified North Pole Parade Stage OR Host Runway Spotlight */}
          {spotlightIndex !== null && santaList[spotlightIndex] ? (
            (() => {
              const spot = santaList[spotlightIndex];
              const votedProd = spot.votes.prodReady.includes(currentPlayer.id);
              const votedFunny = spot.votes.funniestOutage.includes(currentPlayer.id);
              const votedSpirit = spot.votes.arcSpirit.includes(currentPlayer.id);
              return (
                <div className="bg-gradient-to-b from-[#1a0a1e] via-[#09192e] to-[#08221e] border-2 border-amber-400/60 rounded-2xl p-6 shadow-2xl flex flex-col items-center relative overflow-hidden">
                  <div className="flex items-center justify-between w-full max-w-2xl mb-2">
                    <button
                      onClick={() =>
                        setSpotlightIndex(
                          (spotlightIndex - 1 + santaList.length) % santaList.length
                        )
                      }
                      className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-xs font-bold flex items-center gap-1"
                    >
                      <ChevronLeft className="w-4 h-4" /> Prev Santa
                    </button>
                    <div className="text-center">
                      <div className="text-xs font-mono uppercase tracking-widest text-amber-300">
                        ✨ North Pole Runway Spotlight ({spotlightIndex + 1} of {santaList.length})
                      </div>
                      <div className="text-lg font-extrabold text-white">
                        {blindVoteMode
                          ? `Mystery Santa #${spotlightIndex + 1} (pod/${spot.podName})`
                          : `${spot.playerEmoji} ${spot.playerName} — pod/${spot.podName}`}
                      </div>
                    </div>
                    <button
                      onClick={() => setSpotlightIndex((spotlightIndex + 1) % santaList.length)}
                      className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-xs font-bold flex items-center gap-1"
                    >
                      Next Santa <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="my-2 bg-[#050d1a]/80 border border-amber-400/30 rounded-2xl px-10 py-4 shadow-inner">
                    <AnimatedSantaSprite
                      imageDataUrl={spot.imageDataUrl}
                      danceStyle={syncGlobalDance ? globalDanceStyle : spot.danceStyle}
                      playerColor={spot.playerColor}
                      width={260}
                      height={300}
                    />
                  </div>

                  <div className="text-sm italic text-cyan-200 mb-4">"{spot.tagline}"</div>

                  <div className="grid grid-cols-3 gap-3 w-full max-w-lg">
                    <button
                      onClick={() => onVoteSanta(spot.playerId, 'prodReady')}
                      className={`p-2.5 rounded-xl border text-xs font-bold flex items-center justify-center gap-1.5 transition ${
                        votedProd
                          ? 'bg-amber-400 text-slate-950 border-amber-200 shadow-lg'
                          : 'bg-[#06101e] border-slate-700 text-slate-200 hover:border-amber-400'
                      }`}
                    >
                      <Trophy className="w-4 h-4" /> Prod-Ready ({spot.votes.prodReady.length})
                    </button>
                    <button
                      onClick={() => onVoteSanta(spot.playerId, 'funniestOutage')}
                      className={`p-2.5 rounded-xl border text-xs font-bold flex items-center justify-center gap-1.5 transition ${
                        votedFunny
                          ? 'bg-rose-500 text-white border-rose-300 shadow-lg'
                          : 'bg-[#06101e] border-slate-700 text-slate-200 hover:border-rose-400'
                      }`}
                    >
                      <Flame className="w-4 h-4" /> Best Outage ({spot.votes.funniestOutage.length})
                    </button>
                    <button
                      onClick={() => onVoteSanta(spot.playerId, 'arcSpirit')}
                      className={`p-2.5 rounded-xl border text-xs font-bold flex items-center justify-center gap-1.5 transition ${
                        votedSpirit
                          ? 'bg-cyan-400 text-slate-950 border-cyan-200 shadow-lg'
                          : 'bg-[#06101e] border-slate-700 text-slate-200 hover:border-cyan-400'
                      }`}
                    >
                      <Zap className="w-4 h-4" /> Arc Spirit ({spot.votes.arcSpirit.length})
                    </button>
                  </div>
                </div>
              );
            })()
          ) : (
            roamParadeOnScreen &&
            santaList.length > 0 && (
              <div className="bg-gradient-to-b from-[#061326] via-[#0c2340] to-[#133252] border-2 border-cyan-400/40 rounded-2xl p-4 relative overflow-hidden shadow-2xl">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-mono uppercase tracking-wider text-cyan-300 font-bold">
                    🏔️ Unified North Pole Dance Stage — All {santaList.length} Deployed Santas Dancing Together!
                  </span>
                  <span className="text-[11px] font-mono text-amber-300">
                    Click any Santa to open Runway Spotlight ✨
                  </span>
                </div>
                <div className="flex flex-wrap items-end justify-center gap-3 py-2 relative z-10">
                  {santaList.map((sub, idx) => (
                    <div
                      key={sub.playerId}
                      onClick={() => setSpotlightIndex(idx)}
                      className="flex flex-col items-center cursor-pointer group hover:scale-105 transition-transform"
                      title="Click to spotlight this Santa!"
                    >
                      <AnimatedSantaSprite
                        imageDataUrl={sub.imageDataUrl}
                        danceStyle={syncGlobalDance ? globalDanceStyle : sub.danceStyle}
                        playerColor={sub.playerColor}
                        width={125}
                        height={145}
                        phaseOffset={idx * 0.75}
                      />
                      <span className="mt-1 px-2 py-0.5 rounded-full bg-slate-950/85 border border-cyan-500/40 text-[10px] font-mono text-cyan-200 group-hover:border-amber-400 group-hover:text-amber-300">
                        {blindVoteMode ? `pod/${sub.podName}` : `${sub.playerEmoji} ${sub.playerName}`}
                      </span>
                    </div>
                  ))}
                </div>
                <div className="absolute bottom-0 inset-x-0 h-5 bg-gradient-to-t from-white/25 to-transparent pointer-events-none" />
              </div>
            )
          )}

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
                      <span className="text-xl">{blindVoteMode ? '🎅' : sub.playerEmoji}</span>
                      <div className="min-w-0">
                        <div className="font-extrabold text-sm text-white truncate">
                          {blindVoteMode ? `Mystery Santa #${idx + 1}` : sub.playerName}
                        </div>
                        <div className="text-[11px] font-mono text-cyan-300 truncate">
                          pod/{sub.podName}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        onClick={() => setSpotlightIndex(idx)}
                        className="px-2 py-1 rounded-lg bg-slate-800/80 hover:bg-slate-700 text-[10px] font-mono text-cyan-200"
                        title="Spotlight on Runway"
                      >
                        🔍 Spotlight
                      </button>
                      <span className="px-2.5 py-1 rounded-full bg-amber-400/20 border border-amber-400/40 text-amber-300 font-mono text-xs font-bold">
                        ⭐ {totalVotes} {totalVotes === 1 ? 'vote' : 'votes'}
                      </span>
                    </div>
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

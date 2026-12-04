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

  // Initialize or restore Santa onto the drawing canvas whenever entering 'draw' tab
  useEffect(() => {
    if (localTab !== 'draw') return;
    const canvas = canvasRef.current;
    if (!canvas) return;

    const existing = santas[currentPlayer.id];
    const sourceUrl = previewUrl || existing?.imageDataUrl;

    if (sourceUrl) {
      const img = new Image();
      img.onload = () => {
        const ctx = canvas.getContext('2d');
        if (!ctx) return;
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(img, 0, 0);
        if (!previewUrl) {
          setPreviewUrl(sourceUrl);
          setHistory((prev) => (prev.length === 0 ? [sourceUrl] : prev));
        }
      };
      img.src = sourceUrl;
    } else {
      handleAutoSketchStarter();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [localTab]);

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
    <div className="max-w-[1560px] mx-auto px-4 py-4 space-y-4">
      {/* Sub-navigation Header */}
      <div className="bg-gradient-to-r from-red-50 via-amber-50/90 to-emerald-50 border-2 border-amber-400/70 rounded-2xl overflow-hidden shadow-xl">
        <div className="h-2 w-full candy-cane-bar" />
        <div className="p-4 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-red-100 border border-red-300 flex items-center justify-center text-red-700 text-xl">
              🎅
            </div>
            <div>
              <h2 className="text-lg font-extrabold text-slate-900">
                🎄 Santa’s Workshop Studio: Draw & Animate Your Santa
              </h2>
              <p className="text-xs text-slate-600">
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
                className={`px-4 py-2 rounded-xl text-xs font-extrabold flex items-center gap-1.5 transition ${
                  localTab === 'draw'
                    ? 'bg-amber-400 text-slate-950 shadow'
                    : 'bg-white border border-slate-300 text-slate-700 hover:bg-slate-100'
                }`}
              >
                <Palette className="w-3.5 h-3.5" /> 1. Drawing Studio (All)
              </button>

              <button
                onClick={() => {
                  setLocalTab('parade');
                  onSetSubPhase('parade');
                }}
                className={`px-4 py-2 rounded-xl text-xs font-extrabold flex items-center gap-1.5 transition ${
                  localTab === 'parade'
                    ? 'bg-gradient-to-r from-emerald-500 to-sky-500 text-white shadow'
                    : 'bg-white border border-slate-300 text-slate-700 hover:bg-slate-100'
                }`}
              >
                <Sparkles className="w-3.5 h-3.5" /> 2. Live Animated Parade ({santaList.length} Deployed)
              </button>

              <button
                onClick={onGoToFinale}
                className="px-4 py-2 rounded-xl bg-gradient-to-r from-red-600 via-amber-500 to-emerald-600 text-white font-extrabold text-xs flex items-center gap-1.5 shadow"
              >
                🏎️ Next: Village Race (Host) <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          )}
        </div>
      </div>

      {localTab === 'draw' ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          {/* Left 3 Columns: Tool Modes, Colors, Teammate Head Stamps & Rig Controls */}
          <div className="lg:col-span-3 bg-white/95 border-2 border-red-200 rounded-2xl p-4 space-y-4 shadow-xl snow-cap-top">
            {/* Tool Switcher: Brush, Paint Bucket, Eraser */}
            <div>
              <div className="text-xs font-mono uppercase text-red-700 font-extrabold mb-2">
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
                      ? 'bg-sky-500 text-white border-sky-600 shadow'
                      : 'bg-slate-50 border-slate-200 text-slate-700 hover:border-slate-400'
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
                      ? 'bg-amber-400 text-slate-950 border-amber-500 shadow'
                      : 'bg-slate-50 border-slate-200 text-slate-700 hover:border-slate-400'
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
                      ? 'bg-rose-500 text-white border-rose-600 shadow'
                      : 'bg-slate-50 border-slate-200 text-slate-700 hover:border-slate-400'
                  }`}
                >
                  <Eraser className="w-3.5 h-3.5" /> Eraser
                </button>
              </div>
            </div>

            {/* Paint Colors */}
            <div>
              <div className="text-xs font-mono uppercase text-red-700 font-extrabold mb-2">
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
                    className={`h-8 rounded-xl border-2 transition shadow-sm ${
                      (toolMode === 'brush' || toolMode === 'bucket') && brushColor === c.hex
                        ? 'border-slate-900 scale-110 ring-2 ring-red-400'
                        : 'border-slate-300 opacity-90 hover:opacity-100'
                    }`}
                  />
                ))}
              </div>
            </div>

            {/* Brush Size */}
            <div>
              <div className="flex items-center justify-between text-xs font-mono font-bold text-slate-700 mb-1">
                <span>{toolMode === 'eraser' ? 'Eraser Size' : 'Brush Thickness'}</span>
                <span>{brushSize}px</span>
              </div>
              <input
                type="range"
                min={3}
                max={32}
                value={brushSize}
                onChange={(e) => setBrushSize(Number(e.target.value))}
                className="w-full accent-red-500"
              />
            </div>

            {/* Stamp Teammate Head into Zone 1 */}
            <div>
              <div className="text-xs font-mono uppercase text-emerald-700 font-extrabold mb-1.5 flex items-center gap-1.5">
                <Users className="w-3.5 h-3.5" /> 3. Stamp Teammate Head (Zone 1)
              </div>
              <p className="text-[11px] text-slate-500 mb-2">
                One-click stamps any teammate’s caricature head + Santa hat into the Head zone!
              </p>
              <div className="grid grid-cols-2 gap-1.5">
                {TEAM_CARICATURES.map((tm) => (
                  <button
                    key={tm.id}
                    type="button"
                    onClick={() => handleStampTeammateHead(tm.id)}
                    className="px-2.5 py-1.5 rounded-lg bg-slate-50 hover:bg-emerald-50 border border-slate-200 hover:border-emerald-400 text-xs font-bold text-slate-800 hover:text-emerald-800 transition flex items-center justify-center gap-1.5 shadow-sm"
                    title={`Stamp ${tm.name}'s head into Zone 1`}
                  >
                    <span>🎅</span>
                    <span>{tm.name}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Quick Fun Props Stamps */}
            <div>
              <div className="text-xs font-mono uppercase text-amber-700 font-extrabold mb-1.5">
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
                      className={`px-2.5 py-1 rounded-lg text-xs font-bold border transition ${
                        active
                          ? 'bg-amber-400 text-slate-950 border-amber-500 font-extrabold'
                          : 'bg-slate-50 border-slate-200 text-slate-700 hover:border-slate-400'
                      }`}
                    >
                      {st.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Canvas Actions */}
            <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-200">
              <button
                onClick={handleAutoSketchStarter}
                className="col-span-2 py-2 rounded-xl bg-sky-50 hover:bg-sky-100 border border-sky-300 text-sky-900 text-xs font-extrabold flex items-center justify-center gap-1.5"
              >
                <Wand2 className="w-4 h-4 text-sky-600" /> Auto-Sketch Starter Santa (Customize!)
              </button>

              <button
                onClick={handleUndo}
                className="py-2 rounded-xl bg-slate-100 hover:bg-slate-200 border border-slate-300 text-slate-800 text-xs font-bold flex items-center justify-center gap-1.5"
              >
                <Undo2 className="w-3.5 h-3.5" /> Undo
              </button>

              <button
                onClick={handleClear}
                className="py-2 rounded-xl bg-rose-50 hover:bg-rose-100 border border-rose-300 text-rose-800 text-xs font-bold flex items-center justify-center gap-1.5"
              >
                <Trash2 className="w-3.5 h-3.5" /> Clear Canvas
              </button>

              <button
                onClick={() => setShowRigGuide(!showRigGuide)}
                className="col-span-2 py-2 rounded-xl bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-700 text-xs font-mono font-bold flex items-center justify-center gap-1.5"
              >
                <Eye className="w-3.5 h-3.5" />
                {showRigGuide ? 'Hide 3-Zone Puppet Rig Lines' : 'Show 3-Zone Puppet Rig Lines'}
              </button>
            </div>
          </div>

          {/* Center 6 Columns: Large Interactive Drawing Canvas with 3-Zone Puppet Guides */}
          <div className="lg:col-span-6 flex flex-col items-center">
            <div className="relative bg-gradient-to-b from-sky-100 via-sky-50 to-white border-2 border-sky-400 rounded-2xl overflow-hidden shadow-2xl">
              {/* 3-Zone Articulation Overlay Guides */}
              {showRigGuide && (
                <div className="absolute inset-0 pointer-events-none z-10 flex flex-col justify-between">
                  <div className="h-[33%] border-b-2 border-dashed border-sky-400/70 px-4 py-2 flex justify-between items-start">
                    <span className="text-xs font-mono font-bold text-sky-900 bg-white/90 border border-sky-300 px-2 py-0.5 rounded shadow-sm">
                      ZONE 1: HEAD & SANTA HAT (Bobs & Tilts)
                    </span>
                  </div>
                  <div className="h-[38%] border-b-2 border-dashed border-amber-400/70 px-4 py-2 flex justify-between items-start">
                    <span className="text-xs font-mono font-bold text-amber-900 bg-white/90 border border-amber-300 px-2 py-0.5 rounded shadow-sm">
                      ZONE 2: BEARD, BELLY & ARMS (Sways & Breathes)
                    </span>
                  </div>
                  <div className="h-[29%] px-4 py-2 flex justify-between items-end">
                    <span className="text-xs font-mono font-bold text-emerald-900 bg-white/90 border border-emerald-300 px-2 py-0.5 rounded shadow-sm">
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
                className="relative z-10 w-[380px] sm:w-[480px] xl:w-[540px] h-[464px] sm:h-[586px] xl:h-[660px] cursor-crosshair touch-none"
              />
            </div>
          </div>

          {/* Right 3 Columns: Live Animated Puppet Preview & Deployment Form */}
          <div className="lg:col-span-3 bg-white/95 border-2 border-emerald-200 rounded-2xl p-4 flex flex-col justify-between space-y-4 shadow-xl snow-cap-top">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono uppercase text-emerald-700 font-extrabold flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5" /> Live Puppet Animation Preview
                </span>
                <span className="text-[11px] font-mono font-bold text-slate-500">60 FPS Rig</span>
              </div>

              <div className="bg-gradient-to-b from-sky-100/80 via-white to-emerald-50/80 border-2 border-sky-200 rounded-2xl p-2 flex flex-col items-center justify-center shadow-inner">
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
                <label className="block text-xs font-mono font-bold uppercase text-slate-700 mb-1.5">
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
                          ? 'bg-red-50 border-red-400 text-red-800 shadow-sm'
                          : 'bg-slate-50 border-slate-200 text-slate-600 hover:text-slate-900'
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
                  <label className="block text-xs font-semibold text-slate-600 mb-1">
                    Santa Kubernetes Pod Name:
                  </label>
                  <input
                    type="text"
                    value={podName}
                    onChange={(e) => setPodName(e.target.value)}
                    maxLength={28}
                    className="w-full px-3 py-2 rounded-xl bg-sky-50/70 border border-sky-300 font-mono font-bold text-xs text-sky-900"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">
                    Holiday Deployment Status Message:
                  </label>
                  <input
                    type="text"
                    value={tagline}
                    onChange={(e) => setTagline(e.target.value)}
                    maxLength={40}
                    className="w-full px-3 py-2 rounded-xl bg-sky-50/70 border border-sky-300 text-xs font-semibold text-slate-900"
                  />
                </div>
              </div>
            </div>

            <button
              onClick={handleDeploy}
              className="w-full py-3.5 rounded-xl bg-gradient-to-r from-red-600 via-amber-500 to-emerald-600 hover:from-red-500 hover:to-emerald-500 text-white font-extrabold text-sm flex items-center justify-center gap-2 shadow-lg shadow-red-500/20 transition"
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
          <div className="bg-gradient-to-r from-red-50 via-white to-emerald-50 border-2 border-red-300 rounded-2xl p-4 flex flex-wrap items-center justify-between gap-4 shadow-md">
            <div className="flex items-center gap-2.5">
              <Music className="w-5 h-5 text-red-600 animate-bounce" />
              <div>
                <div className="text-sm font-extrabold text-slate-900 flex items-center gap-2">
                  🎄 North Pole Animated Santa Parade • 1 Golden Trophy Per Category (+250 pts/vote)!
                </div>
                <div className="text-xs text-slate-600">
                  Award your 3 category trophies (<span className="text-amber-700 font-bold">🏆 Prod-Ready</span>,{' '}
                  <span className="text-rose-700 font-bold">🔥 Best Outage</span>,{' '}
                  <span className="text-sky-700 font-bold">⚡ Arc Spirit</span>) to any Santa below!
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                onClick={() => setRoamParadeOnScreen(!roamParadeOnScreen)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition ${
                  roamParadeOnScreen
                    ? 'bg-emerald-100 border-emerald-400 text-emerald-900'
                    : 'bg-white border-slate-300 text-slate-700'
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
                    ? 'bg-amber-400 text-slate-950 border-amber-500 shadow'
                    : 'bg-white border-slate-300 text-slate-700 hover:border-amber-400'
                }`}
              >
                <Award className="w-3.5 h-3.5" />
                {spotlightIndex !== null ? 'Exit Runway Spotlight' : '✨ Runway Spotlight'}
              </button>

              <button
                onClick={() => setBlindVoteMode(!blindVoteMode)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition ${
                  blindVoteMode
                    ? 'bg-purple-100 border-purple-400 text-purple-900'
                    : 'bg-white border-slate-300 text-slate-700'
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
                        ? 'bg-amber-400 text-slate-950 border-amber-500'
                        : 'bg-white border-slate-300 text-slate-700'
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
                          ? 'bg-sky-500 text-white border-sky-600'
                          : 'bg-white border-slate-300 text-slate-700 hover:border-sky-400'
                      }`}
                    >
                      {d.label}
                    </button>
                  ))}
                </div>
              ) : (
                <button
                  onClick={() => setLocalTab('draw')}
                  className="px-3 py-1.5 rounded-lg bg-white hover:bg-slate-100 border border-slate-300 text-slate-700 text-xs font-bold flex items-center gap-1.5 transition"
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
                <div className="bg-amber-50/90 border border-amber-300 rounded-xl px-3.5 py-2.5 flex items-center justify-between shadow-sm">
                  <div className="flex items-center gap-2">
                    <Trophy className="w-4 h-4 text-amber-600 shrink-0" />
                    <span className="text-xs font-extrabold text-amber-900">Your Prod-Ready Trophy:</span>
                  </div>
                  <span className="text-xs font-mono font-bold text-slate-800 truncate max-w-[140px]">
                    {myProdPick
                      ? `pod/${myProdPick.podName}`
                      : 'Not cast yet (Click below!)'}
                  </span>
                </div>
                <div className="bg-rose-50/90 border border-rose-300 rounded-xl px-3.5 py-2.5 flex items-center justify-between shadow-sm">
                  <div className="flex items-center gap-2">
                    <Flame className="w-4 h-4 text-rose-600 shrink-0" />
                    <span className="text-xs font-extrabold text-rose-900">Your Best Outage Trophy:</span>
                  </div>
                  <span className="text-xs font-mono font-bold text-slate-800 truncate max-w-[140px]">
                    {myFunnyPick
                      ? `pod/${myFunnyPick.podName}`
                      : 'Not cast yet (Click below!)'}
                  </span>
                </div>
                <div className="bg-sky-50/90 border border-sky-300 rounded-xl px-3.5 py-2.5 flex items-center justify-between shadow-sm">
                  <div className="flex items-center gap-2">
                    <Zap className="w-4 h-4 text-sky-600 shrink-0" />
                    <span className="text-xs font-extrabold text-sky-900">Your Arc Spirit Trophy:</span>
                  </div>
                  <span className="text-xs font-mono font-bold text-slate-800 truncate max-w-[140px]">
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
                <div className="bg-gradient-to-b from-amber-50 via-white to-red-50 border-2 border-amber-400 rounded-2xl p-6 shadow-2xl flex flex-col items-center relative overflow-hidden">
                  <div className="flex items-center justify-between w-full max-w-2xl mb-2">
                    <button
                      onClick={() =>
                        setSpotlightIndex(
                          (spotlightIndex - 1 + santaList.length) % santaList.length
                        )
                      }
                      className="px-3.5 py-2 rounded-xl bg-white hover:bg-slate-100 border border-slate-300 text-slate-800 text-xs font-bold flex items-center gap-1 shadow-sm"
                    >
                      <ChevronLeft className="w-4 h-4" /> Prev Santa
                    </button>
                    <div className="text-center">
                      <div className="text-xs font-mono font-extrabold uppercase tracking-widest text-amber-700">
                        ✨ North Pole Runway Spotlight ({spotlightIndex + 1} of {santaList.length})
                      </div>
                      <div className="text-lg font-extrabold text-slate-900">
                        {blindVoteMode
                          ? `Mystery Santa #${spotlightIndex + 1} (pod/${spot.podName})`
                          : `${spot.playerEmoji} ${spot.playerName} — pod/${spot.podName}`}
                      </div>
                    </div>
                    <button
                      onClick={() => setSpotlightIndex((spotlightIndex + 1) % santaList.length)}
                      className="px-3.5 py-2 rounded-xl bg-white hover:bg-slate-100 border border-slate-300 text-slate-800 text-xs font-bold flex items-center gap-1 shadow-sm"
                    >
                      Next Santa <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="my-2 bg-gradient-to-b from-sky-100/80 via-white to-emerald-50 border-2 border-amber-300 rounded-2xl px-10 py-4 shadow-inner">
                    <AnimatedSantaSprite
                      imageDataUrl={spot.imageDataUrl}
                      danceStyle={syncGlobalDance ? globalDanceStyle : spot.danceStyle}
                      playerColor={spot.playerColor}
                      width={260}
                      height={300}
                    />
                  </div>
                  <div className="text-sm italic font-semibold text-sky-800 mb-4">"{spot.tagline}"</div>

                  <div className="grid grid-cols-3 gap-3 w-full max-w-lg">
                    <button
                      onClick={() => onVoteSanta(spot.playerId, 'prodReady')}
                      className={`p-2.5 rounded-xl border text-xs font-bold flex items-center justify-center gap-1.5 transition ${
                        votedProd
                          ? 'bg-amber-400 text-slate-950 border-amber-500 shadow-lg'
                          : 'bg-white border-slate-300 text-slate-800 hover:border-amber-400'
                      }`}
                    >
                      <Trophy className="w-4 h-4 text-amber-600" /> Prod-Ready ({spot.votes.prodReady.length})
                    </button>
                    <button
                      onClick={() => onVoteSanta(spot.playerId, 'funniestOutage')}
                      className={`p-2.5 rounded-xl border text-xs font-bold flex items-center justify-center gap-1.5 transition ${
                        votedFunny
                          ? 'bg-rose-500 text-white border-rose-600 shadow-lg'
                          : 'bg-white border-slate-300 text-slate-800 hover:border-rose-400'
                      }`}
                    >
                      <Flame className="w-4 h-4 text-rose-500" /> Best Outage ({spot.votes.funniestOutage.length})
                    </button>
                    <button
                      onClick={() => onVoteSanta(spot.playerId, 'arcSpirit')}
                      className={`p-2.5 rounded-xl border text-xs font-bold flex items-center justify-center gap-1.5 transition ${
                        votedSpirit
                          ? 'bg-sky-500 text-white border-sky-600 shadow-lg'
                          : 'bg-white border-slate-300 text-slate-800 hover:border-sky-400'
                      }`}
                    >
                      <Zap className="w-4 h-4 text-sky-500" /> Arc Spirit ({spot.votes.arcSpirit.length})
                    </button>
                  </div>
                </div>
              );
            })()
          ) : (
            roamParadeOnScreen &&
            santaList.length > 0 && (
              <div className="bg-gradient-to-b from-sky-100 via-sky-50 to-white border-2 border-sky-300 rounded-2xl p-4 relative overflow-hidden shadow-xl">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-mono uppercase tracking-wider text-sky-900 font-extrabold">
                    🏔️ Unified North Pole Dance Stage — All {santaList.length} Deployed Santas Dancing Together!
                  </span>
                  <span className="text-[11px] font-mono font-bold text-red-700">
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
                      <span className="mt-1 px-2.5 py-0.5 rounded-full bg-white/95 border border-sky-300 text-[10px] font-mono font-bold text-slate-800 shadow-sm group-hover:border-red-400 group-hover:text-red-700">
                        {blindVoteMode ? `pod/${sub.podName}` : `${sub.playerEmoji} ${sub.playerName}`}
                      </span>
                    </div>
                  ))}
                </div>
                <div className="absolute bottom-0 inset-x-0 h-5 bg-gradient-to-t from-white to-transparent pointer-events-none" />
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
                  className="bg-white/95 border-2 border-sky-200 rounded-2xl p-4 flex flex-col justify-between shadow-lg relative overflow-hidden snow-cap-top"
                >
                  {/* Top Pod Header */}
                  <div className="flex items-center justify-between gap-2 z-10">
                    <div className="flex items-center gap-2 min-w-0">
                      <span className="text-xl">{blindVoteMode ? '🎅' : sub.playerEmoji}</span>
                      <div className="min-w-0">
                        <div className="font-extrabold text-sm text-slate-900 truncate">
                          {blindVoteMode ? `Mystery Santa #${idx + 1}` : sub.playerName}
                        </div>
                        <div className="text-[11px] font-mono font-bold text-sky-700 truncate">
                          pod/{sub.podName}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        onClick={() => setSpotlightIndex(idx)}
                        className="px-2 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 border border-slate-300 text-[10px] font-mono font-bold text-slate-700"
                        title="Spotlight on Runway"
                      >
                        🔍 Spotlight
                      </button>
                      <span className="px-2.5 py-1 rounded-full bg-amber-100 border border-amber-300 text-amber-900 font-mono text-xs font-extrabold">
                        ⭐ {totalVotes} {totalVotes === 1 ? 'vote' : 'votes'}
                      </span>
                    </div>
                  </div>

                  {/* Animated Sprite Stage */}
                  <div className="my-2 relative flex items-center justify-center bg-gradient-to-b from-sky-50 to-emerald-50/50 rounded-xl border border-sky-200 py-2">
                    <AnimatedSantaSprite
                      imageDataUrl={sub.imageDataUrl}
                      danceStyle={syncGlobalDance ? globalDanceStyle : sub.danceStyle}
                      playerColor={sub.playerColor}
                      width={205}
                      height={235}
                      phaseOffset={idx * 0.9}
                    />
                    {/* Snowy ground strip */}
                    <div className="absolute bottom-0 inset-x-0 h-3 bg-gradient-to-t from-white/90 to-transparent rounded-b-xl pointer-events-none" />
                  </div>

                  {/* Tagline */}
                  <div className="text-center text-xs italic font-medium text-slate-600 mb-3">
                    "{sub.tagline}"
                  </div>

                  {/* 3 Award Vote Buttons */}
                  <div className="grid grid-cols-3 gap-1.5 pt-2 border-t border-slate-200">
                    <button
                      onClick={() => onVoteSanta(sub.playerId, 'prodReady')}
                      className={`p-2 rounded-xl border text-[11px] font-bold flex flex-col items-center gap-1 transition ${
                        votedProd
                          ? 'bg-amber-100 border-amber-500 text-amber-900 shadow-sm'
                          : 'bg-slate-50 border-slate-200 text-slate-700 hover:border-amber-400'
                      }`}
                    >
                      <Trophy className="w-3.5 h-3.5 text-amber-500" />
                      <span>Prod-Ready</span>
                      <span className="font-mono text-[10px] font-extrabold text-amber-700">
                        ({sub.votes.prodReady.length})
                      </span>
                    </button>

                    <button
                      onClick={() => onVoteSanta(sub.playerId, 'funniestOutage')}
                      className={`p-2 rounded-xl border text-[11px] font-bold flex flex-col items-center gap-1 transition ${
                        votedFunny
                          ? 'bg-rose-100 border-rose-500 text-rose-900 shadow-sm'
                          : 'bg-slate-50 border-slate-200 text-slate-700 hover:border-rose-400'
                      }`}
                    >
                      <Flame className="w-3.5 h-3.5 text-rose-500" />
                      <span>Best Outage</span>
                      <span className="font-mono text-[10px] font-extrabold text-rose-700">
                        ({sub.votes.funniestOutage.length})
                      </span>
                    </button>

                    <button
                      onClick={() => onVoteSanta(sub.playerId, 'arcSpirit')}
                      className={`p-2 rounded-xl border text-[11px] font-bold flex flex-col items-center gap-1 transition ${
                        votedSpirit
                          ? 'bg-sky-100 border-sky-500 text-sky-900 shadow-sm'
                          : 'bg-slate-50 border-slate-200 text-slate-700 hover:border-sky-400'
                      }`}
                    >
                      <Zap className="w-3.5 h-3.5 text-sky-500" />
                      <span>Arc Spirit</span>
                      <span className="font-mono text-[10px] font-extrabold text-sky-700">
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

import React, { useEffect, useRef, useState } from 'react';
import {
  TEAM_CARICATURES,
  TeamMemberCaricature,
  drawTeamMemberCaricature,
  renderTeamCaricatureStageToCanvas,
} from '../data/teamCaricatures';
import { Sparkles, Music, X, Play, Pause, Flame, Users } from 'lucide-react';

interface TeamCaricatureShowProps {
  mode: 'surpriseOverlay' | 'previewModal';
  onClose?: () => void;
}

const STAGE_POSITIONS: Record<
  TeamMemberCaricature['id'],
  { x: number; y: number; scale: number }
> = {
  satya: { x: 135, y: 176, scale: 0.48 },
  steven: { x: 292, y: 176, scale: 0.48 },
  ebony: { x: 450, y: 176, scale: 0.49 },
  jalen: { x: 608, y: 176, scale: 0.48 },
  yunis: { x: 765, y: 176, scale: 0.48 },
  aline: { x: 135, y: 444, scale: 0.62 },
  meagan: { x: 335, y: 444, scale: 0.62 },
  mason: { x: 545, y: 444, scale: 0.64 },
  poormina: { x: 745, y: 444, scale: 0.62 },
};

export const TeamCaricatureShow: React.FC<TeamCaricatureShowProps> = ({ mode, onClose }) => {
  const stageCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const closeupCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const roamCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const [isDancing, setIsDancing] = useState(mode === 'surpriseOverlay');
  const [danceMove, setDanceMove] = useState<'groove' | 'micDrop' | 'discoWave'>('groove');
  const [selectedMemberId, setSelectedMemberId] = useState<TeamMemberCaricature['id']>('mason');

  const selectedMember =
    TEAM_CARICATURES.find((m) => m.id === selectedMemberId) || TEAM_CARICATURES[0];

  // Render the main 900x600 stage canvas:
  // When isDancing is false, all 8 characters stand on the stage portrait.
  // When isDancing is true, they jump OUT of the stage canvas into the full-screen roam canvas (so there is only 1 of each person!)
  useEffect(() => {
    const canvas = stageCanvasRef.current;
    if (!canvas) return;

    let animId = 0;
    const start = performance.now();

    const loop = (now: number) => {
      const t = isDancing ? (now - start) * 0.001 : 0;
      renderTeamCaricatureStageToCanvas(canvas, t, isDancing, isDancing);
      if (isDancing) {
        animId = requestAnimationFrame(loop);
      }
    };

    loop(start);
    return () => cancelAnimationFrame(animId);
  }, [isDancing]);

  // Render the close-up inspector canvas for the currently selected team member in the studio modal
  useEffect(() => {
    const canvas = closeupCanvasRef.current;
    if (!canvas) return;
    canvas.width = 280;
    canvas.height = 310;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    const start = performance.now();

    const loop = (now: number) => {
      const t = isDancing ? (now - start) * 0.001 : 0;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Spotlight backdrop
      const bg = ctx.createRadialGradient(140, 145, 15, 140, 155, 155);
      bg.addColorStop(0, 'rgba(56, 189, 248, 0.22)');
      bg.addColorStop(1, 'rgba(7, 16, 30, 0.95)');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      drawTeamMemberCaricature(ctx, selectedMember.id, 140, 178, 0.72, {
        t,
        isDancing,
        danceMove,
      });

      if (isDancing) {
        animId = requestAnimationFrame(loop);
      }
    };

    loop(start);
    return () => cancelAnimationFrame(animId);
  }, [selectedMember, isDancing, danceMove]);

  // Full-screen roaming & dancing caricature parade when puzzle completes (or when toggled in preview!)
  useEffect(() => {
    if (!isDancing) return;
    const canvas = roamCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    // Floating musical notes & holiday sparkles
    const notes = Array.from({ length: 28 }, (_, i) => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      vx: (Math.random() - 0.5) * 2.4,
      vy: -1.5 - Math.random() * 1.9,
      char: ['🎵', '🎶', '🎄', '✨', '🎤', '❄️', '⭐', '🕺'][i % 8],
      size: 18 + (i % 4) * 5,
    }));

    let animId = 0;
    const start = performance.now();

    const loop = (now: number) => {
      const t = (now - start) * 0.001;
      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);

      // Draw floating music notes & holiday icons
      ctx.save();
      ctx.textAlign = 'center';
      notes.forEach((n) => {
        n.x += n.vx;
        n.y += n.vy;
        if (n.y < -40) {
          n.y = h + 30;
          n.x = Math.random() * w;
        }
        if (n.x < -40) n.x = w + 30;
        if (n.x > w + 40) n.x = -30;
        ctx.font = `${n.size}px sans-serif`;
        ctx.fillText(n.char, n.x, n.y);
      });
      ctx.restore();

      // All 8 Team Members jump out of their exact stage positions and dance around the screen!
      const stageRect = stageCanvasRef.current?.getBoundingClientRect();
      const jumpDuration = 0.85; // 0.85s parabolic leap out of the canvas
      const rawJump = Math.min(1, t / jumpDuration);
      // Smooth ease-out cubic
      const jumpEase = 1 - Math.pow(1 - rawJump, 3);
      // Parabolic upward leap arc peaking mid-jump
      const jumpArcY = Math.sin(rawJump * Math.PI) * -145;

      TEAM_CARICATURES.forEach((member, idx) => {
        const total = TEAM_CARICATURES.length;
        const baseSlotX = ((idx + 0.5) / total) * (w - 140) + 70;
        const targetX = baseSlotX + Math.sin(t * 1.1 + idx * 0.9) * 28;
        const targetY = h - 135 + Math.cos(t * 2.2 + idx * 1.1) * 16;
        const targetScale = 0.5;

        const stagePos = STAGE_POSITIONS[member.id];
        let startX = targetX;
        let startY = h * 0.45;
        let startScale = targetScale;

        if (stageRect && stageRect.width > 0) {
          startX = stageRect.left + (stagePos.x / 900) * stageRect.width;
          startY = stageRect.top + (stagePos.y / 600) * stageRect.height;
          startScale = stagePos.scale * (stageRect.width / 900);
        }

        const roamX = startX + (targetX - startX) * jumpEase;
        const roamY = startY + (targetY - startY) * jumpEase + jumpArcY;
        const currentScale = startScale + (targetScale - startScale) * jumpEase;

        // Glowing disco floor ring under each dancing teammate
        ctx.save();
        const grad = ctx.createRadialGradient(roamX, roamY + 92, 5, roamX, roamY + 92, 62);
        grad.addColorStop(0, `${member.accentColor}88`);
        grad.addColorStop(0.5, 'rgba(56, 189, 248, 0.25)');
        grad.addColorStop(1, 'rgba(56, 189, 248, 0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.ellipse(roamX, roamY + 92, 62, 16, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        drawTeamMemberCaricature(ctx, member.id, roamX, roamY, currentScale, {
          t: t * 1.25 + idx * 0.6,
          isDancing: true,
          danceMove,
        });

        // Floating name pill above each roaming dancer
        ctx.save();
        ctx.translate(roamX, roamY - 105);
        ctx.beginPath();
        ctx.roundRect(-58, -12, 116, 22, 999);
        ctx.fillStyle = 'rgba(15, 23, 42, 0.92)';
        ctx.fill();
        ctx.strokeStyle = member.accentColor;
        ctx.lineWidth = 1.8;
        ctx.stroke();
        ctx.fillStyle = '#fde047';
        ctx.font = 'bold 10px "Segoe UI", sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(`🕺 ${member.name}`, 0, 2);
        ctx.restore();
      });

      animId = requestAnimationFrame(loop);
    };

    animId = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, [isDancing, danceMove]);

  if (mode === 'surpriseOverlay') {
    return (
      <>
        {/* Inside-the-board live animated stage canvas replacing the static tiles! */}
        <canvas
          ref={stageCanvasRef}
          className="w-full h-full object-cover rounded-xl pointer-events-none"
        />

        {/* Full-viewport roaming caricature dance layer */}
        <canvas
          ref={roamCanvasRef}
          className="fixed inset-0 pointer-events-none z-40"
        />
      </>
    );
  }

  // Interactive Preview & Refinement Studio Modal for all 8 Team Members!
  return (
    <div className="fixed inset-0 z-[100] bg-slate-950/90 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
      {isDancing && (
        <canvas
          ref={roamCanvasRef}
          className="fixed inset-0 pointer-events-none z-[110]"
        />
      )}

      <div className="relative z-[105] max-w-6xl w-full bg-gradient-to-b from-[#0b182d] to-[#07101e] border-2 border-amber-400/50 rounded-3xl overflow-hidden shadow-2xl my-auto">
        <div className="h-2 w-full candy-cane-bar" />

        {/* Header */}
        <div className="px-6 py-4 border-b border-slate-800 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-500/20 border border-amber-400/40 flex items-center justify-center text-amber-300">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-extrabold text-white flex items-center gap-2">
                🎄 Azure Arc-tic Team Caricature Studio
                <span className="text-xs px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-400/40 font-mono">
                  All 9 Team Caricatures Live!
                </span>
              </h3>
              <p className="text-xs text-slate-300">
                Inspect the <strong>Full Team Puzzle Portrait</strong>, click any teammate to view their close-up caricature, or trigger the <strong>100% Puzzle Completion Dance Party</strong>!
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsDancing(!isDancing)}
              className={`px-4 py-2 rounded-xl text-xs font-extrabold flex items-center gap-1.5 border transition shadow-lg ${
                isDancing
                  ? 'bg-gradient-to-r from-red-600 via-amber-500 to-emerald-600 text-white border-amber-300'
                  : 'bg-emerald-500/20 border-emerald-400 text-emerald-200 hover:bg-emerald-500/30'
              }`}
            >
              {isDancing ? (
                <>
                  <Pause className="w-3.5 h-3.5" /> Pause Dance (View Still Puzzle Image)
                </>
              ) : (
                <>
                  <Play className="w-3.5 h-3.5" /> Test 100% Puzzle Surprise Dance!
                </>
              )}
            </button>

            {isDancing && (
              <button
                onClick={() =>
                  setDanceMove((prev) =>
                    prev === 'groove' ? 'discoWave' : prev === 'discoWave' ? 'micDrop' : 'groove'
                  )
                }
                className="px-3 py-2 rounded-xl bg-amber-500/20 hover:bg-amber-500/30 border border-amber-400/40 text-amber-200 text-xs font-bold flex items-center gap-1.5"
              >
                <Music className="w-3.5 h-3.5" /> Style: {danceMove}
              </button>
            )}

            {onClose && (
              <button
                onClick={onClose}
                className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700"
                title="Close Preview"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* Team Member Selector Strip */}
        <div className="px-6 py-2.5 bg-slate-900/80 border-b border-slate-800 flex items-center gap-2 overflow-x-auto">
          <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1 shrink-0">
            <Users className="w-3.5 h-3.5 text-cyan-400" /> Inspect Teammate:
          </span>
          {TEAM_CARICATURES.map((m) => (
            <button
              key={m.id}
              onClick={() => setSelectedMemberId(m.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition shrink-0 border ${
                selectedMember.id === m.id
                  ? 'bg-amber-500/25 border-amber-400 text-amber-200 shadow'
                  : 'bg-slate-800/70 border-slate-700 text-slate-300 hover:bg-slate-800'
              }`}
            >
              {m.name}
            </button>
          ))}
        </div>

        {/* Body: Full 8-Person Stage Canvas Preview + Selected Character Close-Up Inspector */}
        <div className="p-5 grid grid-cols-1 lg:grid-cols-3 gap-5 items-center">
          <div className="lg:col-span-2 rounded-2xl overflow-hidden border-2 border-cyan-400/40 shadow-xl bg-slate-950">
            <canvas ref={stageCanvasRef} className="w-full h-auto block" />
          </div>

          <div className="space-y-3 bg-[#060d1a] border border-slate-800 rounded-2xl p-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm font-extrabold text-white">{selectedMember.name}</div>
                <div className="text-[11px] text-cyan-300 font-mono">{selectedMember.title}</div>
              </div>
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-amber-500/20 border border-amber-400/40 text-amber-200 font-bold">
                {selectedMember.badge}
              </span>
            </div>

            <div className="rounded-xl overflow-hidden border border-slate-800 bg-slate-950 flex justify-center">
              <canvas ref={closeupCanvasRef} className="w-[220px] h-[244px] block" />
            </div>

            <div className="text-[11px] font-bold uppercase tracking-wider text-amber-300 flex items-center gap-1.5">
              <Flame className="w-3.5 h-3.5 text-red-400" /> Photo Details Captured
            </div>
            <ul className="text-[11px] text-slate-300 space-y-1.5 leading-snug">
              {selectedMember.details.map((detail, idx) => (
                <li key={idx} className="flex items-start gap-1.5">
                  <span className="text-emerald-400 font-bold">✔</span>
                  <span>{detail}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

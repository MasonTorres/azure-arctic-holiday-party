import React, { useEffect, useRef, useState } from 'react';
import { Puzzle, Eye, Snowflake, RotateCcw, Sparkles, CheckCircle2, ArrowRight, Wand2, Users } from 'lucide-react';
import { Player, PuzzleState, PuzzleVariant } from '../types';
import { renderNorthPoleArchitectureToCanvas } from '../data/northPoleArt';
import { TeamCaricatureShow } from './TeamCaricatureShow';
import confetti from 'canvas-confetti';

interface PuzzleArenaProps {
  puzzle: PuzzleState;
  players: Player[];
  currentPlayerId: string;
  isAdmin: boolean;
  onGrabTile: (tileId: number) => void;
  onMoveTile: (tileId: number, x: number, y: number) => void;
  onDropTile: (tileId: number, x: number, y: number) => void;
  onResetPuzzle: (variant: PuzzleVariant) => void;
  onTriggerBlizzard: () => void;
  onAutoSnapOne: () => void;
  onAutoComplete: () => void;
  onGoToSanta: () => void;
}

// Board virtual dimensions: 1000 x 650
// Target frame sits at x: 170..830 (width 660), y: 70..514 (height 444)
export const BOARD_W = 1000;
export const BOARD_H = 650;
export const GRID_X = 170;
export const GRID_Y = 70;
export const GRID_W = 660;
export const GRID_H = 444;

export const PuzzleArena: React.FC<PuzzleArenaProps> = ({
  puzzle,
  players,
  currentPlayerId,
  isAdmin,
  onGrabTile,
  onMoveTile,
  onDropTile,
  onResetPuzzle,
  onTriggerBlizzard,
  onAutoSnapOne,
  onAutoComplete,
  onGoToSanta,
}) => {
  const boardRef = useRef<HTMLDivElement | null>(null);
  const [tileImages, setTileImages] = useState<string[]>([]);
  const [fullPreviewUrl, setFullPreviewUrl] = useState<string>('');
  const [showBlueprintGhost, setShowBlueprintGhost] = useState(true);
  const [peekingFull, setPeekingFull] = useState(false);
  const [draggingTileId, setDraggingTileId] = useState<number | null>(null);
  const [dragOffset, setDragOffset] = useState<{ dx: number; dy: number }>({ dx: 0, dy: 0 });
  const [localDragPos, setLocalDragPos] = useState<{ x: number; y: number } | null>(null);
  const [showStudioModal, setShowStudioModal] = useState<boolean>(false);
  const lastEmitRef = useRef<number>(0);

  const gridRows = puzzle.gridRows || (puzzle.variant === 'architecture' ? 4 : 6);
  const gridCols = puzzle.gridCols || (puzzle.variant === 'architecture' ? 4 : 6);
  const tileW = GRID_W / gridCols;
  const tileH = GRID_H / gridRows;

  const lockedCount = puzzle.tiles.filter((t) => t.locked).length;
  const totalTiles = puzzle.tiles.length || gridRows * gridCols;
  const isPuzzleComplete = lockedCount === totalTiles && totalTiles > 0;
  const isWarmupRound = puzzle.variant === 'architecture';
  const progressPct = Math.round((lockedCount / totalTiles) * 100);
  const isBlizzard = Date.now() < puzzle.blizzardUntil;

  // Slice the high-res procedural canvas into 36 (6x6) crisp tile images
  useEffect(() => {
    const offscreen = document.createElement('canvas');
    renderNorthPoleArchitectureToCanvas(offscreen, puzzle.variant);
    setFullPreviewUrl(offscreen.toDataURL('image/png'));

    const cols = puzzle.gridCols || 6;
    const rows = puzzle.gridRows || 6;
    const srcTileW = offscreen.width / cols;
    const srcTileH = offscreen.height / rows;

    const slices: string[] = [];
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const tc = document.createElement('canvas');
        tc.width = srcTileW;
        tc.height = srcTileH;
        const tctx = tc.getContext('2d')!;
        tctx.drawImage(
          offscreen,
          c * srcTileW,
          r * srcTileH,
          srcTileW,
          srcTileH,
          0,
          0,
          srcTileW,
          srcTileH
        );
        slices.push(tc.toDataURL('image/png'));
      }
    }
    setTileImages(slices);
  }, [puzzle.variant, puzzle.gridCols, puzzle.gridRows]);

  // Fire confetti when all 36 tiles are locked
  useEffect(() => {
    if (lockedCount === totalTiles && totalTiles > 0) {
      confetti({
        particleCount: 110,
        spread: 80,
        origin: { y: 0.6 },
      });
    }
  }, [lockedCount, totalTiles]);

  const clientToBoardCoords = (clientX: number, clientY: number) => {
    const rect = boardRef.current?.getBoundingClientRect();
    if (!rect) return { x: 0, y: 0 };
    const scaleX = BOARD_W / rect.width;
    const scaleY = BOARD_H / rect.height;
    return {
      x: (clientX - rect.left) * scaleX,
      y: (clientY - rect.top) * scaleY,
    };
  };

  const handlePointerDownTile = (e: React.PointerEvent, tileId: number) => {
    e.stopPropagation();
    const tile = puzzle.tiles.find((t) => t.id === tileId);
    if (!tile || tile.locked) return;
    if (tile.heldByPlayerId && tile.heldByPlayerId !== currentPlayerId) return;

    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    const pt = clientToBoardCoords(e.clientX, e.clientY);
    setDraggingTileId(tileId);
    setDragOffset({ dx: pt.x - tile.x, dy: pt.y - tile.y });
    setLocalDragPos({ x: tile.x, y: tile.y });
    onGrabTile(tileId);
  };

  const handlePointerMoveBoard = (e: React.PointerEvent) => {
    if (draggingTileId === null) return;
    const pt = clientToBoardCoords(e.clientX, e.clientY);
    const nx = Math.max(8, Math.min(BOARD_W - tileW - 8, pt.x - dragOffset.dx));
    const ny = Math.max(8, Math.min(BOARD_H - tileH - 8, pt.y - dragOffset.dy));
    setLocalDragPos({ x: nx, y: ny });

    const now = Date.now();
    if (now - lastEmitRef.current > 40) {
      lastEmitRef.current = now;
      onMoveTile(draggingTileId, Math.round(nx), Math.round(ny));
    }
  };

  const handlePointerUpBoard = () => {
    if (draggingTileId === null || !localDragPos) return;
    const tid = draggingTileId;
    const finalPos = localDragPos;
    setDraggingTileId(null);
    setLocalDragPos(null);
    onDropTile(tid, Math.round(finalPos.x), Math.round(finalPos.y));
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-5 space-y-4">
      {/* Top Control & SLA Progress Bar */}
      <div className="bg-gradient-to-r from-emerald-50 via-white to-red-50 border-2 border-emerald-400/70 rounded-2xl overflow-hidden shadow-xl">
        <div className="h-2 w-full candy-cane-bar" />
        <div className="p-4 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-100 border border-emerald-300 flex items-center justify-center text-emerald-700">
            <Puzzle className="w-5 h-5" />
          </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-lg font-extrabold text-slate-900">
                  {isWarmupRound
                    ? '🎅 Puzzle 1 of 2 (4×4 Warm-Up): Reconstruct Jolly Santa!'
                    : '🎉 Puzzle 2 of 2 (6×6 Main Event): Reconstruct the Team Holiday Stage!'}
                </h2>
                <span className="text-xs font-mono font-bold px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-300">
                  🎁 {lockedCount} / {totalTiles} Tiles Snapped ({progressPct}%)
                </span>
              </div>
              <p className="text-xs text-slate-600">
                {isWarmupRound
                  ? 'Practice Round: Drag any scrambled tile into its matching 4×4 slot (+150 pts per tile) to piece Santa together!'
                  : 'Main Event: Drag all 36 scrambled tiles into their 6×6 slots (+150 pts per tile) to bring the whole team to life!'}
              </p>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-2">
            {/* 2-Stage Selector Pills */}
            <div className="flex items-center bg-slate-100 border border-slate-300 rounded-xl p-1 gap-1">
              <button
                onClick={() => isAdmin && onResetPuzzle('architecture')}
                disabled={!isAdmin}
                className={`px-2.5 py-1.5 rounded-lg text-xs font-extrabold transition flex items-center gap-1 ${
                  isWarmupRound
                    ? 'bg-sky-500 text-white shadow'
                    : 'text-slate-600 hover:text-slate-900 disabled:cursor-default'
                }`}
              >
                1️⃣ 4×4 Santa Warm-Up
              </button>
            <button
              onClick={() => isAdmin && onResetPuzzle('team')}
              disabled={!isAdmin}
              className={`px-2.5 py-1.5 rounded-lg text-xs font-extrabold transition flex items-center gap-1 ${
                !isWarmupRound
                  ? 'bg-amber-400 text-slate-950 shadow'
                  : 'text-slate-600 hover:text-slate-900 disabled:cursor-default'
              }`}
            >
              2️⃣ 6×6 Main Team Puzzle
            </button>
          </div>

          <button
            onClick={() => setShowStudioModal(true)}
            className="px-3 py-2 rounded-xl bg-amber-100 hover:bg-amber-200 border border-amber-400 text-amber-900 text-xs font-extrabold flex items-center gap-1.5 shadow-sm transition"
          >
            <Users className="w-3.5 h-3.5" /> 🕺 Preview Full Team Caricatures & Dance
          </button>

          <button
            onMouseDown={() => setPeekingFull(true)}
            onMouseUp={() => setPeekingFull(false)}
            onMouseLeave={() => setPeekingFull(false)}
            onClick={() => setShowBlueprintGhost(!showBlueprintGhost)}
            className={`px-3 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 border transition ${
              showBlueprintGhost
                ? 'bg-sky-100 border-sky-400 text-sky-900'
                : 'bg-slate-100 border-slate-300 text-slate-700'
            }`}
          >
            <Eye className="w-3.5 h-3.5" />
            {showBlueprintGhost ? 'Blueprint Guide: ON' : 'Blueprint Guide: OFF'}
          </button>

          {isAdmin && (
            <>
              <button
                onClick={onAutoSnapOne}
                disabled={lockedCount >= totalTiles}
                className="px-3 py-2 rounded-xl bg-amber-100 hover:bg-amber-200 border border-amber-400 text-amber-900 text-xs font-bold flex items-center gap-1.5 disabled:opacity-40 transition"
              >
                <Wand2 className="w-3.5 h-3.5" /> Auto-Snap 1 Tile
              </button>

              <button
                onClick={onAutoComplete}
                disabled={lockedCount >= totalTiles}
                className="px-3 py-2 rounded-xl bg-emerald-100 hover:bg-emerald-200 border border-emerald-400 text-emerald-900 text-xs font-extrabold flex items-center gap-1.5 disabled:opacity-40 shadow-sm transition"
              >
                <CheckCircle2 className="w-3.5 h-3.5" /> ✨ Auto-Complete Puzzle
              </button>

              <button
                onClick={onTriggerBlizzard}
                className="px-3 py-2 rounded-xl bg-sky-100 hover:bg-sky-200 border border-sky-400 text-sky-900 text-xs font-bold flex items-center gap-1.5 transition"
              >
                <Snowflake className="w-3.5 h-3.5" /> Grinch Blizzard
              </button>

              <button
                onClick={() => onResetPuzzle(puzzle.variant)}
                className="px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 border border-slate-300 text-slate-700 text-xs font-bold flex items-center gap-1.5 transition"
              >
                <RotateCcw className="w-3.5 h-3.5" /> Re-Scramble ({gridRows}×{gridCols})
              </button>

              {isWarmupRound && isPuzzleComplete ? (
                <button
                  onClick={() => onResetPuzzle('team')}
                  className="px-4 py-2 rounded-xl bg-gradient-to-r from-amber-400 via-emerald-400 to-cyan-400 hover:from-amber-300 hover:to-cyan-300 text-slate-950 font-extrabold text-xs flex items-center gap-1.5 shadow-lg animate-pulse"
                >
                  🚀 Launch Puzzle 2: Main Team 6×6! <ArrowRight className="w-3.5 h-3.5" />
                </button>
              ) : (
                <button
                  onClick={onGoToSanta}
                  className="px-4 py-2 rounded-xl bg-gradient-to-r from-red-600 via-amber-500 to-emerald-600 hover:from-red-500 hover:to-emerald-500 text-white font-extrabold text-xs flex items-center gap-1.5 shadow"
                >
                  🎅 Next: Draw & Animate Santa (Host) <ArrowRight className="w-3.5 h-3.5" />
                </button>
              )}
            </>
          )}
        </div>
        </div>
      </div>

      {/* Main Interactive 9-Player Puzzle Board */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
        <div className="lg:col-span-3">
          <div
            ref={boardRef}
            onPointerMove={handlePointerMoveBoard}
            onPointerUp={handlePointerUpBoard}
            style={{ aspectRatio: `${BOARD_W} / ${BOARD_H}` }}
            className="relative w-full bg-gradient-to-br from-sky-100/90 via-white to-emerald-50/90 border-2 border-sky-300 rounded-2xl overflow-hidden shadow-xl select-none touch-none"
          >
            {/* Central Target Blueprint Frame (4x4 for Warm-Up, 6x6 for Main Team Puzzle) */}
            <div
              style={{
                left: `${(GRID_X / BOARD_W) * 100}%`,
                top: `${(GRID_Y / BOARD_H) * 100}%`,
                width: `${(GRID_W / BOARD_W) * 100}%`,
                height: `${(GRID_H / BOARD_H) * 100}%`,
              }}
              className={`absolute border-2 border-dashed border-sky-500/70 rounded-xl overflow-hidden shadow-inner ${
                isWarmupRound ? 'bg-sky-50/90' : 'bg-slate-900/90'
              }`}
            >
              {/* Faint ghost underlay so 9 players have visual landmarks while collaborating */}
              {showBlueprintGhost && fullPreviewUrl && (
                <img
                  src={fullPreviewUrl}
                  alt="Blueprint Guide"
                  className={`w-full h-full object-cover pointer-events-none transition-opacity duration-300 ${
                    peekingFull ? 'opacity-90' : isWarmupRound ? 'opacity-35' : 'opacity-25'
                  }`}
                />
              )}

              {/* Dynamic Cell Grid Overlay */}
              <div
                style={{
                  gridTemplateColumns: `repeat(${gridCols}, minmax(0, 1fr))`,
                  gridTemplateRows: `repeat(${gridRows}, minmax(0, 1fr))`,
                }}
                className="absolute inset-0 grid pointer-events-none"
              >
                {Array.from({ length: totalTiles }, (_, idx) => {
                  const r = Math.floor(idx / gridCols) + 1;
                  const c = (idx % gridCols) + 1;
                  return (
                    <div
                      key={idx}
                      className={`border flex items-center justify-center text-[10px] font-mono font-bold ${
                        isWarmupRound
                          ? 'border-sky-300/70 text-slate-600/80'
                          : 'border-slate-700/60 text-slate-400/70'
                      }`}
                    >
                      {r}-{c}
                    </div>
                  );
                })}
              </div>

              {/* Warm-Up 4x4 Complete Overlay: Prompts Host to launch the 6x6 Main Team Puzzle */}
              {isPuzzleComplete && isWarmupRound && (
                <div className="absolute inset-0 z-30 bg-white/90 backdrop-blur-[2px] flex flex-col items-center justify-center p-6 text-center space-y-3">
                  <div className="px-4 py-1.5 rounded-full bg-emerald-100 border border-emerald-400 text-emerald-800 text-xs font-mono font-extrabold">
                    ✅ WARM-UP COMPLETE (16 / 16 TILES LOCKED)
                  </div>
                  <h3 className="text-2xl font-extrabold text-slate-900">
                    🎉 Awesome Job! Ready for the Main Team Puzzle?
                  </h3>
                  <p className="text-xs text-slate-600 max-w-md">
                    Now that everyone has the hang of dragging & snapping tiles, let’s unlock the 6×6 Main Event featuring the whole team!
                  </p>
                  {isAdmin ? (
                    <button
                      onClick={() => onResetPuzzle('team')}
                      className="mt-2 px-6 py-3 rounded-2xl bg-gradient-to-r from-red-600 via-amber-500 to-emerald-600 hover:from-red-500 hover:to-emerald-500 text-white font-extrabold text-sm flex items-center gap-2 shadow-xl transition transform hover:scale-105"
                    >
                      🚀 Start Puzzle 2: Main Team Caricature Puzzle (6×6) <ArrowRight className="w-4 h-4" />
                    </button>
                  ) : (
                    <div className="text-xs font-mono font-bold text-amber-700 animate-pulse">
                      Waiting for Host Admin to launch Puzzle 2 (6×6 Main Team Puzzle)...
                    </div>
                  )}
                </div>
              )}

              {/* SURPRISE! When all 36 tiles of the Main Team Puzzle are locked in, the static puzzle transforms into a live animated stage & characters jump out and dance! */}
              {isPuzzleComplete && !isWarmupRound && (
                <div className="absolute inset-0 z-30">
                  <TeamCaricatureShow mode="surpriseOverlay" />
                </div>
              )}
            </div>

            {/* Render All Puzzle Tiles (hidden once the 6x6 live stage animation takes over) */}
            {!(isPuzzleComplete && !isWarmupRound) && puzzle.tiles.map((tile) => {
              const isDraggingByMe = draggingTileId === tile.id && localDragPos !== null;
              const x = isDraggingByMe ? localDragPos!.x : tile.x;
              const y = isDraggingByMe ? localDragPos!.y : tile.y;
              const imgSrc = tileImages[tile.id];

              return (
                <div
                  key={tile.id}
                  onPointerDown={(e) => handlePointerDownTile(e, tile.id)}
                  style={{
                    left: `${(x / BOARD_W) * 100}%`,
                    top: `${(y / BOARD_H) * 100}%`,
                    width: `${(tileW / BOARD_W) * 100}%`,
                    height: `${(tileH / BOARD_H) * 100}%`,
                    zIndex: isDraggingByMe
                      ? 40
                      : tile.heldByPlayerId
                      ? 30
                      : tile.locked
                      ? 10
                      : 20,
                    borderColor: tile.heldByColor || (tile.locked ? '#10b981' : '#0284c7'),
                  }}
                  className={`absolute rounded-md overflow-visible transition-shadow ${
                    tile.locked
                      ? 'border border-emerald-500/40 pointer-events-none'
                      : 'cursor-grab active:cursor-grabbing border-2 shadow-lg hover:scale-[1.03]'
                  }`}
                >
                  {imgSrc && (
                    <img
                      src={imgSrc}
                      alt={`Tile ${tile.id}`}
                      draggable={false}
                      className="w-full h-full object-cover rounded-[4px] pointer-events-none"
                    />
                  )}

                  {/* Coordinate badge on unlocked tiles */}
                  {!tile.locked && (
                    <span className="absolute bottom-0.5 right-0.5 px-1 py-0.2 rounded bg-white/95 border border-slate-300 text-[9px] font-mono font-bold text-slate-900 pointer-events-none">
                      {tile.row + 1}-{tile.col + 1}
                    </span>
                  )}

                  {/* Live Player Name Tag when held by a player */}
                  {tile.heldByName && !tile.locked && (
                    <div
                      style={{ backgroundColor: tile.heldByColor || '#0284c7' }}
                      className="absolute -top-5 left-0 px-1.5 py-0.5 rounded text-[10px] font-bold text-slate-950 whitespace-nowrap shadow pointer-events-none"
                    >
                      ✋ {tile.heldByName}
                    </div>
                  )}
                </div>
              );
            })}

            {/* Grinch Blizzard Overlay */}
            {isBlizzard && (
              <div className="absolute inset-0 pointer-events-none bg-sky-200/50 backdrop-blur-[2px] flex items-center justify-center z-50 animate-pulse">
                <div className="px-6 py-3 rounded-2xl bg-white/95 border-2 border-sky-500 text-sky-900 font-extrabold text-lg flex items-center gap-2 shadow-2xl">
                  ❄️ GRINCH CHAOS MONKEY BLIZZARD IN PROGRESS! ❄️
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right Sidebar: Tile Placement Contributors */}
        <div className="bg-white/95 border-2 border-emerald-300 rounded-2xl p-4 flex flex-col justify-between space-y-4 shadow-xl snow-cap-top">
          <div>
            <h3 className="text-sm font-extrabold text-slate-900 flex items-center gap-2 mb-3">
              <Sparkles className="w-4 h-4 text-emerald-600" />
              Cluster Reconstruction Leaderboard
            </h3>

            <div className="space-y-2">
              {[...players]
                .sort((a, b) => b.puzzlePiecesPlaced - a.puzzlePiecesPlaced || b.score - a.score)
                .map((p) => (
                  <div
                    key={p.id}
                    className="p-2.5 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between"
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <span className="text-lg">{p.emoji}</span>
                      <div className="min-w-0">
                        <div className="text-xs font-extrabold text-slate-900 truncate">{p.name}</div>
                        <div className="text-[10px] font-mono font-bold text-emerald-700">
                          🧩 {p.puzzlePiecesPlaced} tiles snapped
                        </div>
                      </div>
                    </div>
                    <span className="font-mono text-xs font-extrabold text-amber-700">
                      {p.score} pts
                    </span>
                  </div>
                ))}
            </div>
          </div>

          <div className="p-3 rounded-xl bg-sky-50 border border-sky-200 text-[11px] text-slate-700 font-mono space-y-1">
            <div className="text-sky-800 font-extrabold">💡 Pro Tip:</div>
            <div>
              Each tile shows its <code className="text-red-700 font-bold">Row-Col</code> coordinate (e.g.,{' '}
              <code className="text-red-700 font-bold">2-4</code>) in the corner! Drop it near cell{' '}
              <code className="text-red-700 font-bold">2-4</code> to snap it into place.
            </div>
          </div>
        </div>
      </div>

      {/* Interactive Caricature Studio & Dance Preview Modal */}
      {showStudioModal && (
        <TeamCaricatureShow
          mode="previewModal"
          onClose={() => setShowStudioModal(false)}
        />
      )}
    </div>
  );
};

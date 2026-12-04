import React, { useEffect, useRef, useState } from 'react';
import { Flag, Play, RotateCcw, Sparkles, Trophy, Zap, ArrowRight, Gauge } from 'lucide-react';
import { Player, RaceCarState, RaceState } from '../types';
import confetti from 'canvas-confetti';

interface VillageRaceArenaProps {
  race: RaceState;
  players: Player[];
  currentPlayer: Player;
  isAdmin: boolean;
  onUpdateMyCar: (update: {
    x: number;
    y: number;
    angle: number;
    speed: number;
    lap: number;
    checkpoint: number;
    boosting: boolean;
  }) => void;
  onStartRaceCountdown: () => void;
  onResetRace: () => void;
  onGoToFinale: () => void;
}

export const TRACK_W = 1000;
export const TRACK_H = 620;
export const TRACK_CX = 500;
export const TRACK_CY = 325;
export const TRACK_RX = 375;
export const TRACK_RY = 210;
export const ROAD_HALF_W = 64;

// Sample parametric angle t -> (x, y) along Santa's Village Circuit
export function getTrackCenterPoint(t: number): { x: number; y: number } {
  const x = TRACK_CX + TRACK_RX * Math.cos(t);
  const y = TRACK_CY + TRACK_RY * Math.sin(t) + 22 * Math.sin(2 * t);
  return { x, y };
}

// Minimum distance from (px, py) to the track centerline + closest parametric angle t in [0, 2π)
export function getTrackMetrics(px: number, py: number): { dist: number; closestT: number } {
  let bestDistSq = Infinity;
  let bestT = 0;
  const steps = 120;
  for (let i = 0; i < steps; i++) {
    const t = (i / steps) * Math.PI * 2;
    const pt = getTrackCenterPoint(t);
    const dx = px - pt.x;
    const dy = py - pt.y;
    const d2 = dx * dx + dy * dy;
    if (d2 < bestDistSq) {
      bestDistSq = d2;
      bestT = t;
    }
  }
  return { dist: Math.sqrt(bestDistSq), closestT: bestT };
}

// Compute starting grid slot behind the Start/Finish line (t ≈ π/2, bottom straightaway heading left)
export function getStartGridSlot(index: number): { x: number; y: number; angle: number } {
  const row = Math.floor(index / 2);
  const col = index % 2; // 0 = inner lane, 1 = outer lane
  const t = Math.PI / 2 - 0.12 - row * 0.095; // slightly to the right of the finish line
  const center = getTrackCenterPoint(t);
  const laneOffset = col === 0 ? -22 : 22;
  return {
    x: Math.round(center.x),
    y: Math.round(center.y + laneOffset),
    angle: Math.PI, // facing left (clockwise at bottom)
  };
}

// Boost pads placed around the track at 4 angles
const BOOST_PADS = [
  { t: 0.0, label: '⚡ Candy Boost' },
  { t: Math.PI * 0.55, label: '⚡ Sleigh Turbo' },
  { t: Math.PI * 1.05, label: '⚡ Cocoa Nitro' },
  { t: Math.PI * 1.55, label: '⚡ Reindeer Rush' },
].map((b) => {
  const pt = getTrackCenterPoint(b.t);
  return { ...b, x: pt.x, y: pt.y };
});

export const VillageRaceArena: React.FC<VillageRaceArenaProps> = ({
  race: rawRace,
  players,
  currentPlayer,
  isAdmin,
  onUpdateMyCar,
  onStartRaceCountdown,
  onResetRace,
  onGoToFinale,
}) => {
  const race: RaceState = rawRace ?? {
    status: 'warmup',
    countdownEndsAt: 0,
    startedAt: null,
    totalLaps: 3,
    cars: {},
  };
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const keysRef = useRef<{
    up: boolean;
    down: boolean;
    left: boolean;
    right: boolean;
    boost: boolean;
  }>({
    up: false,
    down: false,
    left: false,
    right: false,
    boost: false,
  });

  // Local physics state for the current player's car for 60fps responsive controls
  const myIndex = Math.max(
    0,
    players.findIndex((p) => p.id === currentPlayer.id)
  );
  const initialSlot = getStartGridSlot(myIndex);

  const localCarRef = useRef<{
    x: number;
    y: number;
    angle: number;
    speed: number;
    lap: number;
    checkpoint: number;
    boostTimer: number;
    nitroEnergy: number;
  }>({
    x: initialSlot.x,
    y: initialSlot.y,
    angle: initialSlot.angle,
    speed: 0,
    lap: 0,
    checkpoint: 0,
    boostTimer: 0,
    nitroEnergy: 100,
  });

  const latestRaceRef = useRef<RaceState>(race);
  latestRaceRef.current = race;

  const lastStatusRef = useRef<string>(race.status);
  const lastCountdownEndsAtRef = useRef<number>(race.countdownEndsAt);
  const lastEmitRef = useRef<number>(0);
  const tireMarksRef = useRef<{ x: number; y: number; alpha: number; color: string }[]>([]);
  const [countdownSec, setCountdownSec] = useState<number>(0);
  const [myHud, setMyHud] = useState<{
    speedKmh: number;
    lap: number;
    checkpoint: number;
    nitro: number;
    offRoad: boolean;
  }>({
    speedKmh: 0,
    lap: 0,
    checkpoint: 0,
    nitro: 100,
    offRoad: false,
  });

  // Reset local car position whenever race transitions to countdown, restarts countdown, or resets to warmup
  useEffect(() => {
    const serverCar = race.cars[currentPlayer.id];
    const enteredOrRestartedCountdown =
      race.status === 'countdown' &&
      (lastStatusRef.current !== 'countdown' ||
        race.countdownEndsAt !== lastCountdownEndsAtRef.current);
    const resetToWarmup =
      race.status === 'warmup' && lastStatusRef.current !== 'warmup';

    if (enteredOrRestartedCountdown || resetToWarmup) {
      const slot = serverCar
        ? { x: serverCar.x, y: serverCar.y, angle: serverCar.angle }
        : getStartGridSlot(myIndex);
      localCarRef.current = {
        x: slot.x,
        y: slot.y,
        angle: slot.angle,
        speed: 0,
        lap: 0,
        checkpoint: 0,
        boostTimer: 0,
        nitroEnergy: 100,
      };
      tireMarksRef.current = [];
    }
    lastStatusRef.current = race.status;
    lastCountdownEndsAtRef.current = race.countdownEndsAt;
  }, [race.status, race.countdownEndsAt, currentPlayer.id, myIndex, race.cars]);

  // Trigger confetti when current player finishes the race
  const myServerCar = race.cars[currentPlayer.id];
  useEffect(() => {
    if (myServerCar?.finishedAt) {
      confetti({
        particleCount: 110,
        spread: 85,
        origin: { y: 0.6 },
      });
    }
  }, [myServerCar?.finishedAt]);

  // Clock-skew-proof 3-2-1 Countdown timer ticker anchored to local receipt time
  useEffect(() => {
    if (race.status !== 'countdown') {
      setCountdownSec(0);
      return;
    }
    const localEndTime = Date.now() + 3400;
    const tick = () => {
      const rem = Math.max(0, Math.ceil((localEndTime - Date.now()) / 1000));
      setCountdownSec(rem);
    };
    tick();
    const id = setInterval(tick, 80);
    return () => clearInterval(id);
  }, [race.status, race.countdownEndsAt]);

  // Keyboard listeners (Arrow keys + WASD + Spacebar nitro)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space'].includes(e.code)) {
        e.preventDefault();
      }
      if (e.code === 'ArrowUp' || e.code === 'KeyW') keysRef.current.up = true;
      if (e.code === 'ArrowDown' || e.code === 'KeyS') keysRef.current.down = true;
      if (e.code === 'ArrowLeft' || e.code === 'KeyA') keysRef.current.left = true;
      if (e.code === 'ArrowRight' || e.code === 'KeyD') keysRef.current.right = true;
      if (e.code === 'Space' || e.code === 'ShiftLeft' || e.code === 'ShiftRight') {
        keysRef.current.boost = true;
      }
    };

    const handleKeyUp = (e: KeyboardEvent) => {
      if (e.code === 'ArrowUp' || e.code === 'KeyW') keysRef.current.up = false;
      if (e.code === 'ArrowDown' || e.code === 'KeyS') keysRef.current.down = false;
      if (e.code === 'ArrowLeft' || e.code === 'KeyA') keysRef.current.left = false;
      if (e.code === 'ArrowRight' || e.code === 'KeyD') keysRef.current.right = false;
      if (e.code === 'Space' || e.code === 'ShiftLeft' || e.code === 'ShiftRight') {
        keysRef.current.boost = false;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, []);

  // Main 60fps Physics & 2D Canvas Renderer Loop
  useEffect(() => {
    let animId = 0;

    const updatePhysicsAndRender = () => {
      const currentRace = latestRaceRef.current;
      const car = localCarRef.current;
      const keys = keysRef.current;
      const canDrive = currentRace.status === 'warmup' || currentRace.status === 'racing';
      const myFinish = currentRace.cars[currentPlayer.id]?.finishedAt;

      // 1. Update local car physics
      if (canDrive && !myFinish) {
        const accel = 0.22;
        const brake = 0.18;
        const baseMaxSpeed = 5.4;

        // Nitro / Boost Pad handling
        let isBoosting = false;
        if (keys.boost && car.nitroEnergy > 2) {
          isBoosting = true;
          car.nitroEnergy = Math.max(0, car.nitroEnergy - 0.65);
        } else {
          car.nitroEnergy = Math.min(100, car.nitroEnergy + 0.18);
        }

        if (car.boostTimer > 0) {
          car.boostTimer -= 1;
          isBoosting = true;
        }

        const maxSpeed = isBoosting ? 7.6 : baseMaxSpeed;

        if (keys.up) {
          car.speed = Math.min(maxSpeed, car.speed + (isBoosting ? accel * 1.55 : accel));
        } else if (keys.down) {
          car.speed = Math.max(-2.4, car.speed - brake);
        } else {
          car.speed *= 0.96;
          if (Math.abs(car.speed) < 0.04) car.speed = 0;
        }

        // Steering scales with movement
        if (Math.abs(car.speed) > 0.1) {
          const turnRate = 0.056 * (car.speed >= 0 ? 1 : -1);
          if (keys.left) car.angle -= turnRate;
          if (keys.right) car.angle += turnRate;
        }

        car.x += Math.cos(car.angle) * car.speed;
        car.y += Math.sin(car.angle) * car.speed;

        // Keep within village bounds
        car.x = Math.max(36, Math.min(TRACK_W - 36, car.x));
        car.y = Math.max(36, Math.min(TRACK_H - 36, car.y));

        // Check distance from snowy road centerline
        const { dist, closestT } = getTrackMetrics(car.x, car.y);
        const isOffRoad = dist > ROAD_HALF_W + 6;
        if (isOffRoad && Math.abs(car.speed) > 2.3) {
          // Deep snow slows the car down slightly
          car.speed *= 0.91;
        }

        // Check if hitting any Boost Pad
        for (const pad of BOOST_PADS) {
          const dx = car.x - pad.x;
          const dy = car.y - pad.y;
          if (dx * dx + dy * dy < 28 * 28) {
            car.boostTimer = 32;
            car.nitroEnergy = Math.min(100, car.nitroEnergy + 20);
          }
        }

        // Leave snowy tire tracks when turning or boosting
        if (Math.abs(car.speed) > 2.2 && (keys.left || keys.right || isBoosting)) {
          tireMarksRef.current.push({
            x: car.x - Math.cos(car.angle) * 12,
            y: car.y - Math.sin(car.angle) * 12,
            alpha: 0.45,
            color: isBoosting ? '#f59e0b' : '#94a3b8',
          });
          if (tireMarksRef.current.length > 90) {
            tireMarksRef.current.shift();
          }
        }

        // Checkpoint & Lap Progression (Clockwise around the track:
        // Start/Finish is at bottom (t ≈ π/2 ≈ 1.57)
        // Checkpoint 1: Left curve (t ≈ π ≈ 3.14)
        // Checkpoint 2: Top straight (t ≈ 3π/2 ≈ 4.71)
        // Checkpoint 3: Right curve (t ≈ 2π/0 ≈ 6.0 or < 0.8)
        if (currentRace.status === 'racing') {
          if (car.checkpoint === 0 && closestT > 2.55 && closestT < 3.7) {
            car.checkpoint = 1;
          } else if (car.checkpoint === 1 && closestT > 4.1 && closestT < 5.25) {
            car.checkpoint = 2;
          } else if (car.checkpoint === 2 && (closestT > 5.55 || closestT < 0.75)) {
            car.checkpoint = 3;
          } else if (
            car.checkpoint === 3 &&
            closestT >= 1.35 &&
            closestT <= 1.95 &&
            car.y > TRACK_CY + 80
          ) {
            car.lap += 1;
            car.checkpoint = 0;
          }
        }

        // Emit car telemetry to server at ~20Hz
        const now = Date.now();
        if (now - lastEmitRef.current > 48) {
          lastEmitRef.current = now;
          onUpdateMyCar({
            x: Math.round(car.x * 10) / 10,
            y: Math.round(car.y * 10) / 10,
            angle: Math.round(car.angle * 100) / 100,
            speed: Math.round(car.speed * 100) / 100,
            lap: car.lap,
            checkpoint: car.checkpoint,
            boosting: isBoosting,
          });
          setMyHud({
            speedKmh: Math.round(Math.abs(car.speed) * 28),
            lap: car.lap,
            checkpoint: car.checkpoint,
            nitro: Math.round(car.nitroEnergy),
            offRoad: isOffRoad,
          });
        }
      }

      // 2. Render the 2D Santa's Village Track & All Player Cars
      const canvas = canvasRef.current;
      if (canvas) {
        const ctx = canvas.getContext('2d');
        if (ctx) {
          drawVillageTrackAndCars(
            ctx,
            currentRace,
            currentPlayer,
            localCarRef.current,
            tireMarksRef.current
          );
        }
      }

      animId = requestAnimationFrame(updatePhysicsAndRender);
    };

    animId = requestAnimationFrame(updatePhysicsAndRender);
    return () => cancelAnimationFrame(animId);
  }, [currentPlayer, onUpdateMyCar]);

  // Sort racers by live position: finishedRank first, then lap, then checkpoint
  const racersList: RaceCarState[] = Object.values(race.cars).sort((a, b) => {
    if (a.finishRank && b.finishRank) return a.finishRank - b.finishRank;
    if (a.finishRank) return -1;
    if (b.finishRank) return 1;
    if (b.lap !== a.lap) return b.lap - a.lap;
    return b.checkpoint - a.checkpoint;
  });

  const setTouchKey = (key: 'up' | 'down' | 'left' | 'right' | 'boost', val: boolean) => {
    keysRef.current[key] = val;
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-5 space-y-4">
      {/* Top Control & Telemetry Header */}
      <div className="bg-gradient-to-r from-red-50 via-white to-emerald-50 border-2 border-red-400/70 rounded-2xl overflow-hidden shadow-xl">
        <div className="h-2 w-full candy-cane-bar" />
        <div className="p-4 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-red-100 border border-red-300 flex items-center justify-center text-red-700 text-xl">
              🏎️
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-lg font-extrabold text-slate-900">
                  🎅 Santa’s Village Grand Prix (2D Multiplayer Sleigh-Kart Circuit)
                </h2>
                <span className="text-xs font-mono font-extrabold px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-900 border border-amber-300">
                  🏁 {race.totalLaps}-Lap Race • Clockwise ↻
                </span>
              </div>
              <p className="text-xs text-slate-600">
                Use <kbd className="px-1.5 py-0.5 rounded bg-slate-100 border border-slate-300 font-mono text-[11px] font-bold">↑/W</kbd> to accelerate,{' '}
                <kbd className="px-1.5 py-0.5 rounded bg-slate-100 border border-slate-300 font-mono text-[11px] font-bold">←/→</kbd> or{' '}
                <kbd className="px-1.5 py-0.5 rounded bg-slate-100 border border-slate-300 font-mono text-[11px] font-bold">A/D</kbd> to steer, and{' '}
                <kbd className="px-1.5 py-0.5 rounded bg-amber-100 border border-amber-300 font-mono text-[11px] font-bold text-amber-900">SPACE</kbd> for Candy-Cane Nitro!
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {isAdmin && (
              <>
                <button
                  onClick={onStartRaceCountdown}
                  className="px-4 py-2 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-extrabold text-xs flex items-center gap-1.5 shadow-md transition"
                >
                  <Play className="w-3.5 h-3.5 fill-current" />
                  {race.status === 'warmup' ? '🚦 Start 3-2-1 Race Countdown!' : '🚦 Restart Race Countdown'}
                </button>

                <button
                  onClick={onResetRace}
                  className="px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 border border-slate-300 text-slate-700 text-xs font-bold flex items-center gap-1.5 transition"
                >
                  <RotateCcw className="w-3.5 h-3.5" /> Reset Grid (Warm-Up)
                </button>

                <button
                  onClick={onGoToFinale}
                  className="px-4 py-2 rounded-xl bg-gradient-to-r from-red-600 via-amber-500 to-emerald-600 text-white font-extrabold text-xs flex items-center gap-1.5 shadow"
                >
                  🎅 Next: Draw & Animate Santa (Host) <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Main 2D Track Canvas + Live Race Standings Sidebar */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 items-start">
        {/* Left 3 Columns: Interactive 2D Santa's Village Race Track */}
        <div className="lg:col-span-3 space-y-3">
          <div className="relative rounded-2xl overflow-hidden border-2 border-sky-300 shadow-2xl bg-sky-50 select-none">
            <canvas
              ref={canvasRef}
              width={TRACK_W}
              height={TRACK_H}
              className="w-full h-auto block"
            />

            {/* Top-Left Live Car Dashboard HUD */}
            <div className="absolute top-3 left-3 flex flex-wrap items-center gap-2 pointer-events-none">
              <div className="px-3 py-1.5 rounded-xl bg-white/95 border-2 border-red-300 shadow-md flex items-center gap-2">
                <Flag className="w-4 h-4 text-red-600" />
                <span className="text-xs font-mono font-extrabold text-slate-900">
                  LAP {Math.min(race.totalLaps, myHud.lap + 1)} / {race.totalLaps}
                </span>
              </div>

              <div className="px-3 py-1.5 rounded-xl bg-white/95 border-2 border-sky-300 shadow-md flex items-center gap-2">
                <Gauge className="w-4 h-4 text-sky-600" />
                <span className="text-xs font-mono font-extrabold text-slate-900">
                  {myHud.speedKmh} km/h
                </span>
              </div>

              <div className="px-3 py-1.5 rounded-xl bg-white/95 border-2 border-amber-300 shadow-md flex items-center gap-2">
                <Zap className="w-4 h-4 text-amber-500" />
                <span className="text-xs font-mono font-bold text-slate-700">NITRO</span>
                <div className="w-16 h-2.5 bg-slate-200 rounded-full overflow-hidden">
                  <div
                    style={{ width: `${myHud.nitro}%` }}
                    className="h-full bg-gradient-to-r from-amber-400 to-red-500 transition-all"
                  />
                </div>
              </div>

              {myHud.offRoad && (
                <div className="px-2.5 py-1 rounded-xl bg-sky-100 border border-sky-400 text-sky-900 text-xs font-mono font-extrabold animate-pulse">
                  ❄️ Deep Snow! Steer back onto road
                </div>
              )}
            </div>

            {/* Warmup Practice Banner */}
            {race.status === 'warmup' && (
              <div className="absolute top-3 right-3 px-3.5 py-1.5 rounded-xl bg-amber-100/95 border-2 border-amber-400 text-amber-950 text-xs font-extrabold shadow-md pointer-events-none">
                🏎️ Warm-Up Practice Mode: Drive around freely! {isAdmin ? 'Click "Start 3-2-1 Race Countdown" when ready.' : 'Waiting for Host to start the official countdown!'}
              </div>
            )}

            {/* 3-2-1 Countdown Overlay */}
            {race.status === 'countdown' && (
              <div className="absolute inset-0 bg-slate-900/35 backdrop-blur-[2px] flex flex-col items-center justify-center pointer-events-none">
                <div className="bg-white/95 border-4 border-red-500 rounded-3xl px-10 py-6 text-center shadow-2xl space-y-2">
                  <div className="text-xs font-mono font-extrabold uppercase tracking-widest text-red-700">
                    🎅 SANTA’S VILLAGE GRAND PRIX STARTING IN
                  </div>
                  <div className="text-7xl font-extrabold text-slate-900 animate-bounce">
                    {countdownSec > 0 ? countdownSec : 'GO! 🟢'}
                  </div>
                  <div className="flex items-center justify-center gap-3 pt-1">
                    <span className={`w-6 h-6 rounded-full border-2 border-slate-700 ${countdownSec >= 3 ? 'bg-red-500 shadow-[0_0_12px_#ef4444]' : 'bg-slate-200'}`} />
                    <span className={`w-6 h-6 rounded-full border-2 border-slate-700 ${countdownSec === 2 ? 'bg-amber-400 shadow-[0_0_12px_#facc15]' : 'bg-slate-200'}`} />
                    <span className={`w-6 h-6 rounded-full border-2 border-slate-700 ${countdownSec <= 1 ? 'bg-emerald-500 shadow-[0_0_12px_#10b981]' : 'bg-slate-200'}`} />
                  </div>
                </div>
              </div>
            )}

            {/* Player Finished Celebration Banner */}
            {myServerCar?.finishedAt && (
              <div className="absolute bottom-4 inset-x-0 flex justify-center pointer-events-none">
                <div className="px-6 py-3 rounded-2xl bg-white/95 border-2 border-amber-400 shadow-2xl flex items-center gap-3">
                  <Trophy className="w-6 h-6 text-amber-500" />
                  <div>
                    <div className="text-sm font-extrabold text-slate-900">
                      🏁 Checkered Flag! You finished #{myServerCar.finishRank} (+{myServerCar.pointsAwarded} pts)!
                    </div>
                    <div className="text-xs text-slate-600">
                      Cheer on the rest of the North Pole fleet as they cross the finish line!
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* On-Screen Touch / Mouse Driving Controls for Laptop Trackpads or Mobile */}
          <div className="bg-white/90 border border-slate-200 rounded-2xl p-3 flex flex-wrap items-center justify-between gap-3 shadow-sm">
            <div className="text-xs font-bold text-slate-600 flex items-center gap-2">
              <span>🕹️ Controls:</span>
              <span className="text-slate-500 font-normal">
                Keyboard (<code className="font-mono font-bold text-slate-800">WASD</code> or{' '}
                <code className="font-mono font-bold text-slate-800">Arrow Keys</code> +{' '}
                <code className="font-mono font-bold text-slate-800">Space</code>) or hold buttons:
              </span>
            </div>
            <div className="flex items-center gap-2">
              <button
                onPointerDown={() => setTouchKey('left', true)}
                onPointerUp={() => setTouchKey('left', false)}
                onPointerLeave={() => setTouchKey('left', false)}
                className="px-3.5 py-2 rounded-xl bg-slate-100 active:bg-sky-200 border border-slate-300 font-extrabold text-xs text-slate-800 select-none"
              >
                ◀ Steer Left
              </button>
              <button
                onPointerDown={() => setTouchKey('up', true)}
                onPointerUp={() => setTouchKey('up', false)}
                onPointerLeave={() => setTouchKey('up', false)}
                className="px-4 py-2 rounded-xl bg-emerald-100 active:bg-emerald-300 border border-emerald-400 font-extrabold text-xs text-emerald-900 select-none"
              >
                ▲ Gas / Drive
              </button>
              <button
                onPointerDown={() => setTouchKey('down', true)}
                onPointerUp={() => setTouchKey('down', false)}
                onPointerLeave={() => setTouchKey('down', false)}
                className="px-3 py-2 rounded-xl bg-slate-100 active:bg-slate-200 border border-slate-300 font-bold text-xs text-slate-700 select-none"
              >
                ▼ Reverse
              </button>
              <button
                onPointerDown={() => setTouchKey('right', true)}
                onPointerUp={() => setTouchKey('right', false)}
                onPointerLeave={() => setTouchKey('right', false)}
                className="px-3.5 py-2 rounded-xl bg-slate-100 active:bg-sky-200 border border-slate-300 font-extrabold text-xs text-slate-800 select-none"
              >
                Steer Right ▶
              </button>
              <button
                onPointerDown={() => setTouchKey('boost', true)}
                onPointerUp={() => setTouchKey('boost', false)}
                onPointerLeave={() => setTouchKey('boost', false)}
                className="px-3.5 py-2 rounded-xl bg-amber-100 active:bg-amber-300 border border-amber-400 font-extrabold text-xs text-amber-900 select-none"
              >
                ⚡ Nitro Boost
              </button>
            </div>
          </div>
        </div>

        {/* Right 1 Column: Live Grand Prix Leaderboard */}
        <div className="bg-white/95 border-2 border-red-200 rounded-2xl p-4 space-y-4 shadow-xl snow-cap-top">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-extrabold text-slate-900 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-red-600" />
              Grand Prix Standings
            </h3>
            <span className="text-[11px] font-mono font-bold px-2 py-0.5 rounded-full bg-red-50 text-red-700 border border-red-200">
              {racersList.length} Cars
            </span>
          </div>

          <div className="space-y-2">
            {racersList.map((rc, i) => {
              const isMe = rc.playerId === currentPlayer.id;
              return (
                <div
                  key={rc.playerId}
                  className={`flex items-center justify-between p-2.5 rounded-xl border text-xs transition ${
                    isMe
                      ? 'bg-red-50 border-red-300 text-slate-900 font-bold shadow-sm'
                      : 'bg-slate-50 border-slate-200 text-slate-800'
                  }`}
                >
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="w-5 text-center font-mono font-extrabold text-slate-400">
                      {rc.finishRank ? (
                        rc.finishRank === 1 ? (
                          '🥇'
                        ) : rc.finishRank === 2 ? (
                          '🥈'
                        ) : rc.finishRank === 3 ? (
                          '🥉'
                        ) : (
                          `#${rc.finishRank}`
                        )
                      ) : (
                        `${i + 1}.`
                      )}
                    </span>
                    <span
                      className="w-3 h-3 rounded-full shrink-0 border border-slate-400"
                      style={{ backgroundColor: rc.playerColor }}
                    />
                    <span className="text-base">{rc.playerEmoji}</span>
                    <div className="truncate">
                      <div className="font-bold text-slate-900 truncate">{rc.playerName}</div>
                      <div className="text-[10px] text-emerald-700 font-mono font-semibold">
                        {rc.finishedAt
                          ? `🏁 Finished! (+${rc.pointsAwarded} pts)`
                          : `Lap ${Math.min(race.totalLaps, rc.lap + 1)}/${race.totalLaps} • CP ${rc.checkpoint}/3`}
                      </div>
                    </div>
                  </div>
                  <span className="font-mono font-extrabold text-amber-700 shrink-0 ml-2">
                    {rc.pointsAwarded > 0 ? `+${rc.pointsAwarded}` : `Lap ${rc.lap}`}
                  </span>
                </div>
              );
            })}
          </div>

          <div className="p-3 rounded-xl bg-sky-50 border border-sky-200 text-xs text-slate-600 space-y-1.5">
            <div className="font-extrabold text-sky-900">🏆 Grand Prix Points:</div>
            <div>• 🥇 1st Place: <strong>+1,200 pts</strong></div>
            <div>• 🥈 2nd Place: <strong>+900 pts</strong></div>
            <div>• 🥉 3rd Place: <strong>+700 pts</strong></div>
            <div>• 🏁 Finishing all {race.totalLaps} laps: <strong>+400 pts</strong></div>
          </div>
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// 2D Canvas Renderer for Santa's Village Circuit, Buildings, Trees & Cars
// ============================================================================
function drawVillageTrackAndCars(
  ctx: CanvasRenderingContext2D,
  race: RaceState,
  currentPlayer: Player,
  localCar: {
    x: number;
    y: number;
    angle: number;
    speed: number;
    lap: number;
    checkpoint: number;
    boostTimer: number;
  },
  tireMarks: { x: number; y: number; alpha: number; color: string }[]
) {
  ctx.clearRect(0, 0, TRACK_W, TRACK_H);

  // 1. Bright Snowy Meadow Ground (Light Theme)
  const bgGrad = ctx.createRadialGradient(
    TRACK_CX,
    TRACK_CY,
    60,
    TRACK_CX,
    TRACK_CY,
    580
  );
  bgGrad.addColorStop(0, '#ffffff');
  bgGrad.addColorStop(0.55, '#f0f9ff');
  bgGrad.addColorStop(1, '#e0f2fe');
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, TRACK_W, TRACK_H);

  // Decorative frozen pond in the left infield
  ctx.save();
  ctx.fillStyle = '#bae6fd';
  ctx.strokeStyle = '#7dd3fc';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.ellipse(325, 330, 75, 48, -0.15, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  // Ice shine lines on pond
  ctx.strokeStyle = 'rgba(255,255,255,0.75)';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(290, 320);
  ctx.lineTo(340, 310);
  ctx.moveTo(310, 342);
  ctx.lineTo(360, 332);
  ctx.stroke();
  ctx.restore();

  // 2. Build Track Path Points
  const steps = 160;
  const trackPts: { x: number; y: number }[] = [];
  for (let i = 0; i <= steps; i++) {
    const t = (i / steps) * Math.PI * 2;
    trackPts.push(getTrackCenterPoint(t));
  }

  const strokeTrackLoop = (width: number, strokeStyle: string, dash: number[] = []) => {
    ctx.save();
    ctx.beginPath();
    trackPts.forEach((pt, i) => {
      if (i === 0) ctx.moveTo(pt.x, pt.y);
      else ctx.lineTo(pt.x, pt.y);
    });
    ctx.closePath();
    ctx.lineWidth = width;
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';
    ctx.strokeStyle = strokeStyle;
    ctx.setLineDash(dash);
    ctx.stroke();
    ctx.restore();
  };

  // Outer snowbank shadow
  strokeTrackLoop(ROAD_HALF_W * 2 + 22, '#cbd5e1');
  // Candy-Cane Red & White Curbs
  strokeTrackLoop(ROAD_HALF_W * 2 + 14, '#ef4444');
  strokeTrackLoop(ROAD_HALF_W * 2 + 14, '#ffffff', [22, 22]);
  // Main Cobblestone / Winter Asphalt Road Surface
  strokeTrackLoop(ROAD_HALF_W * 2, '#475569');
  // Subtle icy road sheen
  strokeTrackLoop(ROAD_HALF_W * 1.6, '#64748b');
  // Center dashed lane divider
  strokeTrackLoop(3, 'rgba(255, 255, 255, 0.55)', [18, 18]);

  // 3. Draw Tire Tracks in the Snow/Asphalt
  tireMarks.forEach((tm) => {
    ctx.fillStyle = tm.color;
    ctx.globalAlpha = tm.alpha;
    ctx.beginPath();
    ctx.arc(tm.x, tm.y, 4, 0, Math.PI * 2);
    ctx.fill();
  });
  ctx.globalAlpha = 1;

  // 4. Draw Glowing Boost Pads on the Track
  BOOST_PADS.forEach((pad) => {
    ctx.save();
    ctx.translate(pad.x, pad.y);
    ctx.fillStyle = '#facc15';
    ctx.strokeStyle = '#ea580c';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(0, 0, 18, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#9a3412';
    ctx.font = 'bold 14px sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('⚡', 0, 1);
    ctx.restore();
  });

  // 5. Draw Checkered Start / Finish Line at Bottom Straight (t = π/2 -> x = 500, y = 535)
  const finishPt = getTrackCenterPoint(Math.PI / 2);
  ctx.save();
  const cols = 2;
  const rows = 8;
  const cellW = 10;
  const cellH = (ROAD_HALF_W * 2) / rows;
  const startX = finishPt.x - cellW;
  const startY = finishPt.y - ROAD_HALF_W;
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      ctx.fillStyle = (r + c) % 2 === 0 ? '#ffffff' : '#0f172a';
      ctx.fillRect(startX + c * cellW, startY + r * cellH, cellW, cellH);
    }
  }
  // Finish Arch Banner overhead
  ctx.fillStyle = '#dc2626';
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.roundRect(finishPt.x - 58, finishPt.y - ROAD_HALF_W - 22, 116, 20, 8);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 11px "Segoe UI", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('🏁 START / FINISH', finishPt.x, finishPt.y - ROAD_HALF_W - 9);
  ctx.restore();

  // Direction arrow on bottom straightaway pointing LEFT (Clockwise)
  ctx.save();
  ctx.fillStyle = 'rgba(255,255,255,0.75)';
  ctx.font = 'bold 14px monospace';
  ctx.textAlign = 'center';
  ctx.fillText('◀◀ DRIVE THIS WAY (CLOCKWISE)', finishPt.x - 135, finishPt.y + 4);
  ctx.restore();

  // 6. Draw Santa's Village Buildings in the Center Infield & Around Track
  drawVillageBuilding(ctx, 495, 260, 130, 74, '#dc2626', '#fef08a', '🎅 SANTA’S TOY WORKSHOP');
  drawVillageBuilding(ctx, 645, 315, 105, 62, '#b45309', '#fde68a', '🍪 GINGERBREAD BAKERY');
  drawVillageBuilding(ctx, 485, 382, 115, 58, '#0284c7', '#e0f2fe', '🦌 REINDEER STABLES');
  drawVillageBuilding(ctx, 110, 82, 118, 56, '#15803d', '#dcfce7', '📮 NORTH POLE POST');
  drawVillageBuilding(ctx, 880, 82, 118, 56, '#7e22ce', '#f3e8ff', '☁️ ARC CONTROL TOWER');

  // Festive Pine Trees & Snowmen around the village
  const treeSpots = [
    [60, 220],
    [55, 430],
    [135, 555],
    [875, 550],
    [940, 230],
    [940, 420],
    [390, 240],
    [385, 395],
    [585, 245],
    [600, 395],
  ];
  treeSpots.forEach(([tx, ty]) => drawMiniPine(ctx, tx, ty));

  // 7. Draw All Player Cars!
  const allCars = Object.values(race.cars);
  allCars.forEach((rc) => {
    const isMe = rc.playerId === currentPlayer.id;
    const x = isMe ? localCar.x : rc.x;
    const y = isMe ? localCar.y : rc.y;
    const angle = isMe ? localCar.angle : rc.angle;
    const boosting = isMe ? localCar.boostTimer > 0 || keysSnapshotBoost(rc) : Boolean(rc.boosting);

    drawRacerKart(
      ctx,
      x,
      y,
      angle,
      rc.playerColor,
      rc.playerEmoji,
      rc.playerName,
      isMe,
      boosting
    );
  });
}

function keysSnapshotBoost(rc: RaceCarState): boolean {
  return Boolean(rc.boosting);
}

function drawVillageBuilding(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  w: number,
  h: number,
  wallColor: string,
  windowColor: string,
  label: string
) {
  ctx.save();
  // Building shadow
  ctx.fillStyle = 'rgba(148, 163, 184, 0.35)';
  ctx.beginPath();
  ctx.roundRect(cx - w / 2 + 5, cy - h / 2 + 6, w, h, 10);
  ctx.fill();

  // Main Cabin Wall
  ctx.fillStyle = wallColor;
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.roundRect(cx - w / 2, cy - h / 2, w, h, 10);
  ctx.fill();
  ctx.stroke();

  // Snowy Pitched Roof
  ctx.fillStyle = '#ffffff';
  ctx.strokeStyle = '#cbd5e1';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(cx - w / 2 - 8, cy - h / 2 + 6);
  ctx.lineTo(cx, cy - h / 2 - 22);
  ctx.lineTo(cx + w / 2 + 8, cy - h / 2 + 6);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Glowing Windows
  ctx.fillStyle = windowColor;
  const winY = cy - 6;
  ctx.fillRect(cx - w / 3, winY, 16, 16);
  ctx.fillRect(cx + w / 3 - 16, winY, 16, 16);

  // Label Pill
  ctx.fillStyle = 'rgba(255, 255, 255, 0.94)';
  ctx.strokeStyle = '#cbd5e1';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.roundRect(cx - w / 2 - 6, cy + h / 2 - 16, w + 12, 18, 6);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#0f172a';
  ctx.font = 'bold 9.5px "Segoe UI", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(label, cx, cy + h / 2 - 4);
  ctx.restore();
}

function drawMiniPine(ctx: CanvasRenderingContext2D, x: number, y: number) {
  ctx.save();
  ctx.translate(x, y);
  ctx.fillStyle = '#78350f';
  ctx.fillRect(-4, 0, 8, 10);
  ctx.fillStyle = '#15803d';
  ctx.beginPath();
  ctx.moveTo(0, -34);
  ctx.lineTo(-18, 0);
  ctx.lineTo(18, 0);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#16a34a';
  ctx.beginPath();
  ctx.moveTo(0, -44);
  ctx.lineTo(-14, -14);
  ctx.lineTo(14, -14);
  ctx.closePath();
  ctx.fill();
  // Snow cap tip
  ctx.fillStyle = '#facc15';
  ctx.beginPath();
  ctx.arc(0, -46, 3.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawRacerKart(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  angle: number,
  color: string,
  emoji: string,
  name: string,
  isMe: boolean,
  boosting: boolean
) {
  ctx.save();
  ctx.translate(x, y);

  // Highlight ring under current player's kart
  if (isMe) {
    ctx.strokeStyle = '#facc15';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.arc(0, 0, 24, 0, Math.PI * 2);
    ctx.stroke();
  }

  ctx.rotate(angle);

  // Boost exhaust flame behind kart
  if (boosting) {
    ctx.fillStyle = '#f97316';
    ctx.beginPath();
    ctx.moveTo(-18, -6);
    ctx.lineTo(-34 - Math.random() * 8, 0);
    ctx.lineTo(-18, 6);
    ctx.closePath();
    ctx.fill();
  }

  // 4 Black Tires
  ctx.fillStyle = '#0f172a';
  ctx.fillRect(-14, -14, 9, 5);
  ctx.fillRect(6, -14, 9, 5);
  ctx.fillRect(-14, 9, 9, 5);
  ctx.fillRect(6, 9, 9, 5);

  // Kart Body (Festive Sleigh-Kart shape)
  ctx.fillStyle = color || '#ef4444';
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(-18, -10, 36, 20, 7);
  ctx.fill();
  ctx.stroke();

  // White racing stripe & Gold front bumper
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(-12, -2.5, 24, 5);
  ctx.fillStyle = '#facc15';
  ctx.fillRect(14, -8, 4, 16);

  // Headlights
  ctx.fillStyle = '#fef08a';
  ctx.fillRect(16, -7, 3, 4);
  ctx.fillRect(16, 3, 3, 4);

  ctx.restore();

  // Upright Driver Emoji & Name Label above the kart so it's always easy to read
  ctx.save();
  ctx.font = '15px sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(emoji, x, y - 1);

  const labelText = isMe ? `★ ${name}` : name;
  ctx.font = 'bold 10px "Segoe UI", sans-serif';
  const textW = ctx.measureText(labelText).width + 10;
  ctx.fillStyle = isMe ? '#fef08a' : 'rgba(255, 255, 255, 0.92)';
  ctx.strokeStyle = isMe ? '#ca8a04' : '#cbd5e1';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.roundRect(x - textW / 2, y - 28, textW, 14, 5);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#0f172a';
  ctx.fillText(labelText, x, y - 21);
  ctx.restore();
}

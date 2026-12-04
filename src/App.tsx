import React, { useEffect, useRef, useState } from 'react';
import { io, Socket } from 'socket.io-client';
import {
  DanceStyle,
  FloatingReaction,
  GameStage,
  Player,
  RoomState,
} from './types';
import { AvatarRole } from './data/triviaData';
import { AccessGate } from './components/AccessGate';
import { PresenceBar } from './components/PresenceBar';
import { LobbyStage } from './components/LobbyStage';
import { QuizArena } from './components/QuizArena';
import { PuzzleArena } from './components/PuzzleArena';
import { SantaStudio } from './components/SantaStudio';
import { VillageRaceArena } from './components/VillageRaceArena';
import { FinalePodium } from './components/FinalePodium';
import { FestiveBackdrop } from './components/FestiveBackdrop';
import { generateBotSantaDataUrl } from './data/northPoleArt';

export default function App() {
  const socketRef = useRef<Socket | null>(null);
  const [room, setRoom] = useState<RoomState | null>(null);
  const [myPlayerId, setMyPlayerId] = useState<string>(() => {
    const saved = sessionStorage.getItem('arc_holiday_player_id');
    if (saved) return saved;
    const generated = 'p_' + Math.random().toString(36).slice(2, 10);
    sessionStorage.setItem('arc_holiday_player_id', generated);
    return generated;
  });
  const [joined, setJoined] = useState<boolean>(false);
  const [reactions, setReactions] = useState<FloatingReaction[]>([]);
  const lastCursorSent = useRef<number>(0);
  const buildVersionRef = useRef<number | null>(null);
  const mainRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const socket = io({
      path: '/socket.io',
      transports: ['websocket', 'polling'],
    });
    socketRef.current = socket;

    socket.on('room:state', (nextState: RoomState) => {
      if (
        nextState.buildVersion &&
        buildVersionRef.current !== null &&
        buildVersionRef.current !== nextState.buildVersion
      ) {
        window.location.reload();
        return;
      }
      if (nextState.buildVersion) {
        buildVersionRef.current = nextState.buildVersion;
      }
      setRoom(nextState);
      if (nextState.players[myPlayerId]) {
        setJoined(true);
      }
    });

    socket.on('reaction:broadcast', (reaction: FloatingReaction) => {
      setReactions((prev) => [...prev.slice(-18), reaction]);
      setTimeout(() => {
        setReactions((prev) => prev.filter((r) => r.id !== reaction.id));
      }, 2800);
    });

    return () => {
      socket.disconnect();
    };
  }, [myPlayerId]);

  // Seed bot Santa drawings whenever bots are active and missing Santa drawings (Admin only)
  useEffect(() => {
    if (!room || !socketRef.current) return;
    const me = room.players[myPlayerId];
    if (!me?.isAdmin) return;
    const botsWithoutSanta = Object.values(room.players).filter(
      (p) => p.isBot && !room.santas[p.id]
    );
    if (botsWithoutSanta.length > 0) {
      const styles: DanceStyle[] = ['disco', 'sprint', 'sleigh', 'bounce'];
      const botSantas = botsWithoutSanta.map((b, idx) => ({
        playerId: b.id,
        playerName: b.name,
        playerEmoji: b.emoji,
        playerColor: b.color,
        podName: `santa-${b.name.toLowerCase().replace(/[^a-z0-9]/g, '')}-bot`,
        tagline:
          idx % 2 === 0
            ? 'Connected via Azure Arc Gateway v1.70'
            : 'HIMDS Managed Identity Verified!',
        imageDataUrl: generateBotSantaDataUrl(idx + 1, b.color),
        danceStyle: styles[idx % styles.length],
      }));
      socketRef.current.emit('santa:seedBots', botSantas);
    }
  }, [room?.botsEnabled, room?.stage, room?.players]);

  const handleJoin = (profile: { name: string; avatar: AvatarRole; adminPin?: string }) => {
    socketRef.current?.emit('player:join', {
      id: myPlayerId,
      name: profile.name,
      avatarId: profile.avatar.id,
      emoji: profile.avatar.emoji,
      roleTitle: profile.avatar.title,
      color: profile.avatar.color,
      adminPin: profile.adminPin,
    });
    setJoined(true);
  };

  const handlePointerMoveGlobal = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!joined || !socketRef.current) return;
    const now = Date.now();
    if (now - lastCursorSent.current < 60) return;
    lastCursorSent.current = now;

    const mainEl = mainRef.current;
    if (mainEl) {
      const rect = mainEl.getBoundingClientRect();
      const xPct =
        rect.width > 0 ? Math.round(((e.clientX - rect.left) / rect.width) * 1000) / 10 : -1;
      const yPct =
        rect.height > 0 ? Math.round(((e.clientY - rect.top) / rect.height) * 1000) / 10 : -1;
      socketRef.current.emit('player:cursor', { id: myPlayerId, x: xPct, y: yPct });
    } else {
      const xPct = Math.round((e.clientX / window.innerWidth) * 1000) / 10;
      const yPct = Math.round((e.clientY / window.innerHeight) * 1000) / 10;
      socketRef.current.emit('player:cursor', { id: myPlayerId, x: xPct, y: yPct });
    }
  };

  if (!room) {
    return (
      <div className="min-h-screen flex items-center justify-center font-mono font-bold text-red-700">
        🎄 Connecting to Azure Arc North Pole Control Plane...
      </div>
    );
  }

  const playersList = Object.values(room.players);
  const currentPlayer = room.players[myPlayerId];
  const isAdmin = Boolean(currentPlayer?.isAdmin);

  if (!joined || !currentPlayer) {
    return (
      <>
        <FestiveBackdrop />
        <AccessGate
          acceptedVersions={room.accessVersions}
          onlineCount={playersList.length}
          onJoin={handleJoin}
        />
      </>
    );
  }

  return (
    <div
      onPointerMove={handlePointerMoveGlobal}
      className="min-h-screen flex flex-col relative overflow-x-hidden"
    >
      <FestiveBackdrop />
      {/* Top Presence & Navigation Bar */}
      <PresenceBar
        players={playersList}
        currentPlayerId={myPlayerId}
        isAdmin={isAdmin}
        stage={room.stage}
        botsEnabled={room.botsEnabled}
        onChangeStage={(stage: GameStage) =>
          socketRef.current?.emit('host:setStage', { playerId: myPlayerId, stage })
        }
        onToggleBots={() =>
          socketRef.current?.emit('host:toggleBots', { playerId: myPlayerId })
        }
        onSendReaction={(emoji, label) =>
          socketRef.current?.emit('reaction:send', {
            playerId: myPlayerId,
            playerName: currentPlayer.name,
            emoji,
            label,
          })
        }
        onResetAll={() =>
          socketRef.current?.emit('host:resetAll', { playerId: myPlayerId })
        }
        onElevateAdmin={(pin) =>
          socketRef.current?.emit('host:elevate', { playerId: myPlayerId, pin })
        }
        onStepDownAdmin={() =>
          socketRef.current?.emit('host:stepDown', { playerId: myPlayerId })
        }
      />

      {/* Main Stage Content */}
      <main ref={mainRef} className="flex-1 pb-16 relative z-10 max-w-[1560px] w-full mx-auto">
        {room.stage === 'lobby' && (
          <LobbyStage
            players={playersList}
            currentPlayerId={myPlayerId}
            isAdmin={isAdmin}
            botsEnabled={room.botsEnabled}
            onToggleBots={() =>
              socketRef.current?.emit('host:toggleBots', { playerId: myPlayerId })
            }
            onStartStage={(st) =>
              socketRef.current?.emit('host:setStage', { playerId: myPlayerId, stage: st })
            }
          />
        )}

        {room.stage === 'quiz' && (
          <QuizArena
            quiz={room.quiz}
            players={playersList}
            currentPlayerId={myPlayerId}
            isAdmin={isAdmin}
            onSubmitAnswer={(optionIndex) =>
              socketRef.current?.emit('quiz:answer', {
                playerId: myPlayerId,
                optionIndex,
              })
            }
            onRevealAnswer={() =>
              socketRef.current?.emit('quiz:reveal', { playerId: myPlayerId })
            }
            onNextQuestion={() =>
              socketRef.current?.emit('quiz:next', { playerId: myPlayerId })
            }
            onResetQuiz={() =>
              socketRef.current?.emit('quiz:reset', { playerId: myPlayerId })
            }
            onGoToPuzzle={() =>
              socketRef.current?.emit('host:setStage', {
                playerId: myPlayerId,
                stage: 'puzzle',
              })
            }
          />
        )}

        {room.stage === 'puzzle' && (
          <PuzzleArena
            puzzle={room.puzzle}
            players={playersList}
            currentPlayerId={myPlayerId}
            isAdmin={isAdmin}
            onGrabTile={(tileId) =>
              socketRef.current?.emit('puzzle:grab', { playerId: myPlayerId, tileId })
            }
            onMoveTile={(tileId, x, y) =>
              socketRef.current?.emit('puzzle:move', {
                playerId: myPlayerId,
                tileId,
                x,
                y,
              })
            }
            onDropTile={(tileId, x, y) =>
              socketRef.current?.emit('puzzle:drop', {
                playerId: myPlayerId,
                tileId,
                x,
                y,
              })
            }
            onResetPuzzle={(variant) =>
              socketRef.current?.emit('puzzle:reset', { playerId: myPlayerId, variant })
            }
            onTriggerBlizzard={() =>
              socketRef.current?.emit('puzzle:blizzard', { playerId: myPlayerId })
            }
            onAutoSnapOne={() =>
              socketRef.current?.emit('puzzle:autoSnapOne', { playerId: myPlayerId })
            }
            onAutoComplete={() =>
              socketRef.current?.emit('puzzle:autoComplete', { playerId: myPlayerId })
            }
            onGoToSanta={() =>
              socketRef.current?.emit('host:setStage', {
                playerId: myPlayerId,
                stage: 'santa',
              })
            }
          />
        )}

        {room.stage === 'santa' && (
          <SantaStudio
            santas={room.santas}
            players={playersList}
            currentPlayer={currentPlayer}
            isAdmin={isAdmin}
            subPhase={room.santaSubPhase}
            globalDanceStyle={room.GlobalDanceStyle}
            onSetSubPhase={(sub) =>
              socketRef.current?.emit('santa:setSubPhase', { playerId: myPlayerId, sub })
            }
            onSetGlobalDance={(style) =>
              socketRef.current?.emit('santa:setGlobalDance', {
                playerId: myPlayerId,
                style,
              })
            }
            onSubmitSanta={(payload) =>
              socketRef.current?.emit('santa:submit', {
                playerId: myPlayerId,
                ...payload,
              })
            }
            onVoteSanta={(targetPlayerId, category) =>
              socketRef.current?.emit('santa:vote', {
                voterId: myPlayerId,
                targetPlayerId,
                category,
              })
            }
            onGoToFinale={() =>
              socketRef.current?.emit('host:setStage', {
                playerId: myPlayerId,
                stage: 'race',
              })
            }
          />
        )}

        {room.stage === 'race' && (
          <VillageRaceArena
            race={room.race}
            players={playersList}
            currentPlayer={currentPlayer}
            isAdmin={isAdmin}
            onUpdateMyCar={(carUpdate) =>
              socketRef.current?.emit('race:updateCar', {
                playerId: myPlayerId,
                ...carUpdate,
              })
            }
            onStartRaceCountdown={() =>
              socketRef.current?.emit('race:startCountdown', { playerId: myPlayerId })
            }
            onResetRace={() =>
              socketRef.current?.emit('race:reset', { playerId: myPlayerId })
            }
            onGoToFinale={() =>
              socketRef.current?.emit('host:setStage', {
                playerId: myPlayerId,
                stage: 'finale',
              })
            }
          />
        )}

        {room.stage === 'finale' && (
          <FinalePodium
            players={playersList}
            santas={room.santas}
            isAdmin={isAdmin}
            onRestartParty={() =>
              socketRef.current?.emit('host:setStage', {
                playerId: myPlayerId,
                stage: 'lobby',
              })
            }
          />
        )}

        {/* Live Teammate Cursors Layer (Anchored to <main> so positions match across different window sizes) */}
        <div className="absolute inset-0 pointer-events-none z-50 overflow-hidden">
          {playersList
            .filter(
              (p) =>
                p.id !== myPlayerId &&
                p.cursorX >= 0 &&
                p.cursorX <= 100 &&
                p.cursorY >= 0 &&
                p.cursorY <= 100
            )
            .map((p) => (
              <div
                key={p.id}
                style={{
                  left: `${p.cursorX}%`,
                  top: `${p.cursorY}%`,
                }}
                className="absolute transition-all duration-100 ease-out flex items-center gap-1"
              >
                <span className="text-base drop-shadow">↖</span>
                <span
                  style={{ backgroundColor: p.color }}
                  className="px-2 py-0.5 rounded-full text-[10px] font-extrabold text-slate-950 shadow-md whitespace-nowrap"
                >
                  {p.emoji} {p.name}
                </span>
              </div>
            ))}
        </div>
      </main>

      {/* Floating Emoji Reactions Layer */}
      <div className="fixed bottom-4 right-6 pointer-events-none z-50 w-72 h-64 overflow-visible">
        {reactions.map((r) => (
          <div
            key={r.id}
            style={{ left: `${r.x}%` }}
            className="absolute bottom-0 animate-float-up flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/95 border-2 border-red-400/70 shadow-xl whitespace-nowrap"
          >
            <span className="text-xl">{r.emoji}</span>
            <span className="text-xs font-extrabold text-slate-900">{r.playerName}:</span>
            <span className="text-xs text-emerald-700 font-mono font-bold">{r.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

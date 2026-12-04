import express from 'express';
import http from 'http';
import { Server } from 'socket.io';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: { origin: '*' },
  maxHttpBufferSize: 5e6, // allow PNG data URLs for Santa drawings
});

const GRID_X = 170;
const GRID_Y = 70;
const GRID_W = 660;
const GRID_H = 444;

function getGridDimensions(variant) {
  if (variant === 'architecture') {
    return { rows: 4, cols: 4, tileW: GRID_W / 4, tileH: GRID_H / 4 };
  }
  return { rows: 6, cols: 6, tileW: GRID_W / 6, tileH: GRID_H / 6 };
}

// Correct option indices for the 18 default trivia questions
const QUIZ_CORRECT_INDICES = [0, 1, 1, 0, 2, 1, 0, 0, 0, 0, 0, 3, 1, 2, 0, 1, 2, 2];

const BOT_PROFILES = [
  { id: 'bot_1', name: 'Sarah (HCRP)', avatarId: 'rudolph', emoji: '🦌', roleTitle: 'Principal HCRP Architect', color: '#ef4444' },
  { id: 'bot_2', name: 'Marcus (K8s)', avatarId: 'frosty', emoji: '⛄', roleTitle: 'Cluster Extension Lead', color: '#38bdf8' },
  { id: 'bot_3', name: 'Priya (SRE)', avatarId: 'elf-sre', emoji: '🧝', roleTitle: 'Resource Bridge SRE', color: '#10b981' },
  { id: 'bot_4', name: 'Devon (DRI)', avatarId: 'santa-dri', emoji: '🎅', roleTitle: 'Connected Machine DRI', color: '#f97316' },
  { id: 'bot_5', name: 'Lin (Agent)', avatarId: 'penguin', emoji: '🐧', roleTitle: 'Linux Agent Maintainer', color: '#a855f7' },
  { id: 'bot_6', name: 'Elena (PM)', avatarId: 'polar-bear', emoji: '🐻‍❄️', roleTitle: 'Custom Locations PM', color: '#eab308' },
  { id: 'bot_7', name: 'Kofi (Policy)', avatarId: 'gingerbread', emoji: '🍪', roleTitle: 'Gatekeeper Policy Ninja', color: '#ec4899' },
  { id: 'bot_8', name: 'Hannah (HIMDS)', avatarId: 'snowman-sec', emoji: '🎄', roleTitle: 'HIMDS Identity Guardian', color: '#14b8a6' },
];

function createScrambledTiles(rows = 4, cols = 4) {
  const tiles = [];
  const is4x4 = rows === 4 && cols === 4;
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const id = r * cols + c;
      // Place scrambled tiles neatly along left side, right side, or bottom tray
      let x = 0;
      let y = 0;
      if (id % 3 === 0) {
        // Left tray
        x = is4x4 ? 6 + ((id * 11) % 10) : 18 + ((id * 17) % 34);
        y = 30 + ((id * 43) % (is4x4 ? 460 : 520));
      } else if (id % 3 === 1) {
        // Right tray
        x = is4x4 ? 828 + ((id * 11) % 8) : 844 + ((id * 19) % 36);
        y = 30 + ((id * 47) % (is4x4 ? 460 : 520));
      } else {
        // Bottom tray
        x = 160 + ((id * 67) % (is4x4 ? 580 : 660));
        y = is4x4 ? 524 + ((id * 9) % 12) : 532 + ((id * 13) % 35);
      }
      tiles.push({
        id,
        row: r,
        col: c,
        x,
        y,
        locked: false,
        heldByPlayerId: null,
        heldByName: null,
        heldByColor: null,
        placedByPlayerId: null,
        placedByName: null,
      });
    }
  }
  return tiles;
}

const roomState = {
  stage: 'lobby',
  accessVersions: ['1.70', '1.69', '1.71', 'arctic'],
  players: {},
  quiz: {
    currentQuestionIndex: 0,
    questionStartedAt: Date.now(),
    revealed: false,
    answers: {},
    firstResponderName: null,
    firstResponderMs: null,
  },
  puzzle: {
    gridRows: 4,
    gridCols: 4,
    variant: 'architecture',
    startedAt: Date.now(),
    completedAt: null,
    blizzardUntil: 0,
    tiles: createScrambledTiles(4, 4),
  },
  santas: {},
  santaSubPhase: 'draw',
  GlobalDanceStyle: 'disco',
  botsEnabled: false,
  buildVersion: Date.now(),
};

function recomputeTotalScores() {
  for (const pid of Object.keys(roomState.players)) {
    const p = roomState.players[pid];
    // Count votes received across all categories
    const s = roomState.santas[pid];
    const votes = s
      ? s.votes.prodReady.length + s.votes.funniestOutage.length + s.votes.arcSpirit.length
      : 0;
    p.santaVotesReceived = votes;
    p.score = p.quizScore + p.puzzlePiecesPlaced * 150 + p.santaVotesReceived * 250;
  }
}

function broadcastState() {
  recomputeTotalScores();
  io.emit('room:state', roomState);
}

function isAuthorizedAdmin(playerId) {
  return Boolean(playerId && roomState.players[playerId]?.isAdmin);
}

io.on('connection', (socket) => {
  socket.emit('room:state', roomState);

  socket.on('player:join', (profile) => {
    const existing = roomState.players[profile.id];
    const validAdminPin =
      profile.adminPin === '1225' ||
      (typeof profile.adminPin === 'string' && profile.adminPin.toLowerCase() === 'admin');
    roomState.players[profile.id] = {
      id: profile.id,
      name: profile.name,
      avatarId: profile.avatarId,
      emoji: profile.emoji,
      roleTitle: profile.roleTitle,
      color: profile.color,
      score: existing ? existing.score : 0,
      quizScore: existing ? existing.quizScore : 0,
      puzzlePiecesPlaced: existing ? existing.puzzlePiecesPlaced : 0,
      santaVotesReceived: existing ? existing.santaVotesReceived : 0,
      isBot: false,
      isAdmin: existing?.isAdmin || validAdminPin,
      connectedAt: existing ? existing.connectedAt : Date.now(),
      cursorX: 50,
      cursorY: 50,
    };
    broadcastState();
  });

  socket.on('host:elevate', ({ playerId, pin }) => {
    const p = roomState.players[playerId];
    if (!p) return;
    if (pin === '1225' || (typeof pin === 'string' && pin.toLowerCase() === 'admin')) {
      p.isAdmin = true;
      broadcastState();
    }
  });

  socket.on('host:stepDown', ({ playerId }) => {
    const p = roomState.players[playerId];
    if (!p) return;
    p.isAdmin = false;
    broadcastState();
  });

  socket.on('player:cursor', ({ id, x, y }) => {
    const p = roomState.players[id];
    if (p) {
      p.cursorX = x;
      p.cursorY = y;
      broadcastState();
    }
  });

  socket.on('reaction:send', ({ playerId, playerName, emoji, label }) => {
    io.emit('reaction:broadcast', {
      id: 'rx_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6),
      playerId,
      playerName,
      emoji,
      label,
      x: 10 + Math.floor(Math.random() * 75),
    });
  });

  socket.on('host:setStage', (payload) => {
    const stage = typeof payload === 'object' ? payload.stage : payload;
    const playerId = typeof payload === 'object' ? payload.playerId : null;
    if (!isAuthorizedAdmin(playerId)) return;

    roomState.stage = stage;
    if (stage === 'quiz') {
      roomState.quiz.questionStartedAt = Date.now();
    } else if (stage === 'puzzle') {
      roomState.puzzle.startedAt = Date.now();
    }
    broadcastState();
  });

  socket.on('host:toggleBots', (payload) => {
    const playerId = payload?.playerId;
    if (!isAuthorizedAdmin(playerId)) return;

    roomState.botsEnabled = !roomState.botsEnabled;
    if (roomState.botsEnabled) {
      // Fill up to 9 total players
      const humanCount = Object.values(roomState.players).filter((p) => !p.isBot).length;
      const needed = Math.max(0, 9 - humanCount);
      BOT_PROFILES.slice(0, needed).forEach((b, idx) => {
        roomState.players[b.id] = {
          ...b,
          score: 0,
          quizScore: 0,
          puzzlePiecesPlaced: 0,
          santaVotesReceived: 0,
          isBot: true,
          isAdmin: false,
          connectedAt: Date.now() + idx,
          cursorX: 15 + idx * 9,
          cursorY: 25 + (idx % 3) * 18,
        };
      });
    } else {
      // Remove simulated bots
      for (const pid of Object.keys(roomState.players)) {
        if (roomState.players[pid].isBot) {
          delete roomState.players[pid];
          delete roomState.santas[pid];
        }
      }
    }
    broadcastState();
  });

  socket.on('host:resetAll', (payload) => {
    if (!isAuthorizedAdmin(payload?.playerId)) return;
    for (const pid of Object.keys(roomState.players)) {
      const p = roomState.players[pid];
      p.score = 0;
      p.quizScore = 0;
      p.puzzlePiecesPlaced = 0;
      p.santaVotesReceived = 0;
    }
    roomState.quiz = {
      currentQuestionIndex: 0,
      questionStartedAt: Date.now(),
      revealed: false,
      answers: {},
      firstResponderName: null,
      firstResponderMs: null,
    };
    roomState.puzzle.variant = 'architecture';
    roomState.puzzle.gridRows = 4;
    roomState.puzzle.gridCols = 4;
    roomState.puzzle.tiles = createScrambledTiles(4, 4);
    roomState.puzzle.completedAt = null;
    broadcastState();
  });

  // QUIZ EVENTS
  socket.on('quiz:answer', ({ playerId, optionIndex }) => {
    if (roomState.quiz.revealed) return;
    if (roomState.quiz.answers[playerId]) return;
    const player = roomState.players[playerId];
    if (!player) return;

    const timeMs = Math.max(200, Date.now() - roomState.quiz.questionStartedAt);
    const correctIndex = QUIZ_CORRECT_INDICES[roomState.quiz.currentQuestionIndex] ?? 0;
    const isCorrect = optionIndex === correctIndex;
    const speedBonus = isCorrect ? Math.max(0, Math.round(((20000 - Math.min(20000, timeMs)) / 20000) * 500)) : 0;
    const pointsAwarded = isCorrect ? 1000 + speedBonus : 0;

    if (!roomState.quiz.firstResponderName) {
      roomState.quiz.firstResponderName = player.name;
      roomState.quiz.firstResponderMs = timeMs;
    }

    roomState.quiz.answers[playerId] = {
      playerId,
      playerName: player.name,
      optionIndex,
      timeMs,
      isCorrect,
      pointsAwarded,
    };

    broadcastState();
  });

  socket.on('quiz:reveal', (payload) => {
    if (!isAuthorizedAdmin(payload?.playerId)) return;
    if (roomState.quiz.revealed) return;
    roomState.quiz.revealed = true;
    for (const ans of Object.values(roomState.quiz.answers)) {
      if (ans.isCorrect && roomState.players[ans.playerId]) {
        roomState.players[ans.playerId].quizScore += ans.pointsAwarded;
      }
    }
    broadcastState();
  });

  socket.on('quiz:next', (payload) => {
    if (!isAuthorizedAdmin(payload?.playerId)) return;
    roomState.quiz.currentQuestionIndex =
      (roomState.quiz.currentQuestionIndex + 1) % QUIZ_CORRECT_INDICES.length;
    roomState.quiz.questionStartedAt = Date.now();
    roomState.quiz.revealed = false;
    roomState.quiz.answers = {};
    roomState.quiz.firstResponderName = null;
    roomState.quiz.firstResponderMs = null;
    broadcastState();
  });

  socket.on('quiz:reset', (payload) => {
    if (!isAuthorizedAdmin(payload?.playerId)) return;
    roomState.quiz.currentQuestionIndex = 0;
    roomState.quiz.questionStartedAt = Date.now();
    roomState.quiz.revealed = false;
    roomState.quiz.answers = {};
    roomState.quiz.firstResponderName = null;
    roomState.quiz.firstResponderMs = null;
    for (const pid of Object.keys(roomState.players)) {
      roomState.players[pid].quizScore = 0;
    }
    broadcastState();
  });

  // PUZZLE EVENTS
  socket.on('puzzle:grab', ({ playerId, tileId }) => {
    const tile = roomState.puzzle.tiles.find((t) => t.id === tileId);
    const player = roomState.players[playerId];
    if (!tile || tile.locked || !player) return;
    tile.heldByPlayerId = playerId;
    tile.heldByName = player.name;
    tile.heldByColor = player.color;
    broadcastState();
  });

  socket.on('puzzle:move', ({ playerId, tileId, x, y }) => {
    const tile = roomState.puzzle.tiles.find((t) => t.id === tileId);
    if (!tile || tile.locked) return;
    tile.x = x;
    tile.y = y;
    tile.heldByPlayerId = playerId;
    broadcastState();
  });

  socket.on('puzzle:drop', ({ playerId, tileId, x, y }) => {
    const tile = roomState.puzzle.tiles.find((t) => t.id === tileId);
    const player = roomState.players[playerId];
    if (!tile || tile.locked) return;

    tile.x = x;
    tile.y = y;
    tile.heldByPlayerId = null;
    tile.heldByName = null;
    tile.heldByColor = null;

    const { tileW, tileH } = getGridDimensions(roomState.puzzle.variant);
    const targetX = GRID_X + tile.col * tileW;
    const targetY = GRID_Y + tile.row * tileH;
    const dist = Math.hypot(x - targetX, y - targetY);

    if (dist <= 65) {
      tile.x = targetX;
      tile.y = targetY;
      tile.locked = true;
      if (player) {
        tile.placedByPlayerId = player.id;
        tile.placedByName = player.name;
        player.puzzlePiecesPlaced += 1;
      }
      if (roomState.puzzle.tiles.every((t) => t.locked)) {
        roomState.puzzle.completedAt = Date.now();
      }
    }
    broadcastState();
  });

  socket.on('puzzle:autoSnapOne', ({ playerId }) => {
    if (!isAuthorizedAdmin(playerId)) return;
    const unlocked = roomState.puzzle.tiles.filter((t) => !t.locked);
    if (unlocked.length === 0) return;
    const tile = unlocked[Math.floor(Math.random() * unlocked.length)];
    const player = roomState.players[playerId];
    const { tileW, tileH } = getGridDimensions(roomState.puzzle.variant);
    tile.x = GRID_X + tile.col * tileW;
    tile.y = GRID_Y + tile.row * tileH;
    tile.locked = true;
    tile.heldByPlayerId = null;
    tile.heldByName = null;
    if (player) {
      player.puzzlePiecesPlaced += 1;
    }
    if (roomState.puzzle.tiles.every((t) => t.locked)) {
      roomState.puzzle.completedAt = Date.now();
    }
    broadcastState();
  });

  socket.on('puzzle:autoComplete', ({ playerId }) => {
    if (!isAuthorizedAdmin(playerId)) return;
    const unlocked = roomState.puzzle.tiles.filter((t) => !t.locked);
    if (unlocked.length === 0) return;
    const player = roomState.players[playerId];
    const { tileW, tileH } = getGridDimensions(roomState.puzzle.variant);
    for (const tile of unlocked) {
      tile.x = GRID_X + tile.col * tileW;
      tile.y = GRID_Y + tile.row * tileH;
      tile.locked = true;
      tile.heldByPlayerId = null;
      tile.heldByName = null;
      tile.heldByColor = null;
      if (player) {
        tile.placedByPlayerId = player.id;
        tile.placedByName = player.name;
        player.puzzlePiecesPlaced += 1;
      }
    }
    roomState.puzzle.completedAt = Date.now();
    broadcastState();
  });

  socket.on('puzzle:blizzard', (payload) => {
    if (!isAuthorizedAdmin(payload?.playerId)) return;
    roomState.puzzle.blizzardUntil = Date.now() + 4500;
    broadcastState();
  });

  socket.on('puzzle:reset', ({ playerId, variant }) => {
    if (!isAuthorizedAdmin(playerId)) return;
    const nextVariant = variant || 'architecture';
    const { rows, cols } = getGridDimensions(nextVariant);
    roomState.puzzle.variant = nextVariant;
    roomState.puzzle.gridRows = rows;
    roomState.puzzle.gridCols = cols;
    roomState.puzzle.tiles = createScrambledTiles(rows, cols);
    roomState.puzzle.startedAt = Date.now();
    roomState.puzzle.completedAt = null;
    broadcastState();
  });

  // SANTA STUDIO & PARADE EVENTS
  socket.on('santa:setSubPhase', (payload) => {
    const sub = typeof payload === 'object' ? payload.sub : payload;
    const playerId = typeof payload === 'object' ? payload.playerId : null;
    if (!isAuthorizedAdmin(playerId)) return;
    roomState.santaSubPhase = sub;
    broadcastState();
  });

  socket.on('santa:setGlobalDance', (payload) => {
    const style = typeof payload === 'object' ? payload.style : payload;
    const playerId = typeof payload === 'object' ? payload.playerId : null;
    if (!isAuthorizedAdmin(playerId)) return;
    roomState.GlobalDanceStyle = style;
    broadcastState();
  });

  socket.on('santa:submit', ({ playerId, podName, tagline, imageDataUrl, danceStyle }) => {
    const player = roomState.players[playerId];
    if (!player) return;
    const existing = roomState.santas[playerId];
    roomState.santas[playerId] = {
      playerId,
      playerName: player.name,
      playerEmoji: player.emoji,
      playerColor: player.color,
      podName,
      tagline,
      imageDataUrl,
      danceStyle: danceStyle || 'disco',
      submittedAt: existing ? existing.submittedAt : Date.now(),
      votes: existing
        ? existing.votes
        : { prodReady: [], funniestOutage: [], arcSpirit: [] },
    };
    broadcastState();
  });

  socket.on('santa:seedBots', (botSantas) => {
    if (!Array.isArray(botSantas)) return;
    botSantas.forEach((bs, idx) => {
      if (!roomState.santas[bs.playerId] && roomState.players[bs.playerId]) {
        roomState.santas[bs.playerId] = {
          ...bs,
          submittedAt: Date.now() + idx,
          votes: { prodReady: [], funniestOutage: [], arcSpirit: [] },
        };
      }
    });
    broadcastState();
  });

  socket.on('santa:vote', ({ voterId, targetPlayerId, category }) => {
    const target = roomState.santas[targetPlayerId];
    if (!target || !target.votes[category]) return;
    const arr = target.votes[category];
    const alreadyVotedOnTarget = arr.includes(voterId);

    // Each player has 1 Golden Trophy per category across all Santas:
    // Clear any previous vote by this voter in this category first
    for (const s of Object.values(roomState.santas)) {
      if (s.votes && Array.isArray(s.votes[category])) {
        const i = s.votes[category].indexOf(voterId);
        if (i >= 0) {
          s.votes[category].splice(i, 1);
        }
      }
    }

    // If they clicked a different Santa (or hadn't voted yet), assign their category trophy here
    if (!alreadyVotedOnTarget) {
      arr.push(voterId);
    }
    broadcastState();
  });
});

// Background Bot Simulation Loop for 9-Player Testing
setInterval(() => {
  if (!roomState.botsEnabled) return;
  const bots = Object.values(roomState.players).filter((p) => p.isBot);
  if (bots.length === 0) return;

  // Gently move bot cursors
  bots.forEach((b, i) => {
    const t = Date.now() * 0.0012 + i * 1.3;
    b.cursorX = Math.round((50 + Math.sin(t) * 35) * 10) / 10;
    b.cursorY = Math.round((52 + Math.cos(t * 0.8) * 28) * 10) / 10;
  });

  // If in quiz stage and not revealed, let bots submit answers gradually
  if (roomState.stage === 'quiz' && !roomState.quiz.revealed) {
    const elapsed = Date.now() - roomState.quiz.questionStartedAt;
    if (elapsed > 1800) {
      const unansweredBots = bots.filter((b) => !roomState.quiz.answers[b.id]);
      if (unansweredBots.length > 0 && Math.random() < 0.55) {
        const bot = unansweredBots[Math.floor(Math.random() * unansweredBots.length)];
        const correctIdx = QUIZ_CORRECT_INDICES[roomState.quiz.currentQuestionIndex] ?? 0;
        const pickCorrect = Math.random() < 0.75;
        const optionIndex = pickCorrect ? correctIdx : (correctIdx + 1 + Math.floor(Math.random() * 3)) % 4;
        const timeMs = Date.now() - roomState.quiz.questionStartedAt;
        const speedBonus = pickCorrect
          ? Math.max(0, Math.round(((20000 - Math.min(20000, timeMs)) / 20000) * 500))
          : 0;
        const pointsAwarded = pickCorrect ? 1000 + speedBonus : 0;

        if (!roomState.quiz.firstResponderName) {
          roomState.quiz.firstResponderName = bot.name;
          roomState.quiz.firstResponderMs = timeMs;
        }
        roomState.quiz.answers[bot.id] = {
          playerId: bot.id,
          playerName: bot.name,
          optionIndex,
          timeMs,
          isCorrect: pickCorrect,
          pointsAwarded,
        };
      }
    }
  }

  // If in puzzle stage, bots help snap a tile every few seconds
  if (roomState.stage === 'puzzle') {
    const unlocked = roomState.puzzle.tiles.filter((t) => !t.locked && !t.heldByPlayerId);
    if (unlocked.length > 0 && Math.random() < 0.45) {
      const bot = bots[Math.floor(Math.random() * bots.length)];
      const tile = unlocked[Math.floor(Math.random() * unlocked.length)];
      const { tileW, tileH } = getGridDimensions(roomState.puzzle.variant);
      tile.x = GRID_X + tile.col * tileW;
      tile.y = GRID_Y + tile.row * tileH;
      tile.locked = true;
      tile.placedByPlayerId = bot.id;
      tile.placedByName = bot.name;
      bot.puzzlePiecesPlaced += 1;
      if (roomState.puzzle.tiles.every((t) => t.locked)) {
        roomState.puzzle.completedAt = Date.now();
      }
    }
  }

  broadcastState();
}, 1800);

// Serve static Vite build with no-cache on HTML so new builds load immediately
app.use(
  express.static(path.join(__dirname, 'dist'), {
    setHeaders: (res, filePath) => {
      if (filePath.endsWith('.html')) {
        res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate');
      }
    },
  })
);
app.get('*', (_req, res) => {
  res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate');
  res.sendFile(path.join(__dirname, 'dist', 'index.html'));
});

const PORT = process.env.PORT || 3070;
server.listen(PORT, () => {
  console.log(`🎄 Azure Arc-tic Holiday Party Server running on http://localhost:${PORT}`);
});

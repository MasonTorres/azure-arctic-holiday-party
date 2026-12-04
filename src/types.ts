export type GameStage = 'lobby' | 'quiz' | 'puzzle' | 'santa' | 'race' | 'finale';

export interface Player {
  id: string;
  name: string;
  avatarId: string;
  emoji: string;
  roleTitle: string;
  color: string;
  score: number;
  quizScore: number;
  puzzlePiecesPlaced: number;
  santaVotesReceived: number;
  raceScore: number;
  isBot?: boolean;
  isAdmin?: boolean;
  connectedAt: number;
  cursorX: number;
  cursorY: number;
}

export interface QuizAnswerEntry {
  playerId: string;
  playerName: string;
  optionIndex: number;
  timeMs: number;
  isCorrect: boolean;
  pointsAwarded: number;
}

export interface QuizState {
  currentQuestionIndex: number;
  questionStartedAt: number;
  revealed: boolean;
  answers: Record<string, QuizAnswerEntry>;
  firstResponderName: string | null;
  firstResponderMs: number | null;
}

export interface PuzzleTile {
  id: number; // 0..35 for 6x6 grid
  row: number;
  col: number;
  x: number; // normalized 0..1000 board coordinate
  y: number; // normalized 0..700 board coordinate
  locked: boolean;
  heldByPlayerId: string | null;
  heldByName: string | null;
  heldByColor: string | null;
  placedByPlayerId: string | null;
  placedByName: string | null;
}

export type PuzzleVariant = 'architecture' | 'team' | 'warroom';

export interface PuzzleState {
  gridRows: number;
  gridCols: number;
  variant: PuzzleVariant;
  startedAt: number;
  completedAt: number | null;
  blizzardUntil: number;
  tiles: PuzzleTile[];
}

export type DanceStyle = 'disco' | 'sprint' | 'sleigh' | 'bounce';

export interface SantaSubmission {
  playerId: string;
  playerName: string;
  playerEmoji: string;
  playerColor: string;
  podName: string;
  tagline: string;
  imageDataUrl: string;
  danceStyle: DanceStyle;
  submittedAt: number;
  votes: {
    prodReady: string[]; // voter playerIds
    funniestOutage: string[];
    arcSpirit: string[];
  };
}

export interface FloatingReaction {
  id: string;
  playerId: string;
  playerName: string;
  emoji: string;
  label: string;
  x: number;
}

export interface RaceCarState {
  playerId: string;
  playerName: string;
  playerEmoji: string;
  playerColor: string;
  x: number;
  y: number;
  angle: number;
  speed: number;
  lap: number;
  checkpoint: number; // 0..3
  finishedAt: number | null;
  finishRank: number | null;
  pointsAwarded: number;
  boosting?: boolean;
}

export interface RaceState {
  status: 'warmup' | 'countdown' | 'racing' | 'finished';
  countdownEndsAt: number;
  startedAt: number | null;
  totalLaps: number;
  cars: Record<string, RaceCarState>;
}

export interface RoomState {
  stage: GameStage;
  accessVersions: string[];
  players: Record<string, Player>;
  quiz: QuizState;
  puzzle: PuzzleState;
  santas: Record<string, SantaSubmission>;
  santaSubPhase: 'draw' | 'parade';
  GlobalDanceStyle: DanceStyle;
  race: RaceState;
  botsEnabled: boolean;
  buildVersion?: number;
}

export type Player = {
  id: string;
  name: string;
  aliases: string[];
  shirt: number;
  nationality: string;
  x: number;
  y: number;
};

export type Lineup = {
  id: string;
  team: string;
  opponent: string;
  competition: string;
  label: string;
  year: number;
  formation: string;
  primary: string;
  secondary: string;
  revealedIds: string[];
  players: Player[];
};

export type GameStatus = "playing" | "won" | "lost";

export type DailyPersist = {
  date: string;
  lineupId: string;
  filledIds: string[];
  solvedIds: string[];
  wrongGuesses: number;
  gaveUp: boolean;
  status: GameStatus;
};

export type FinishStats = {
  played: number;
  won: number;
  currentStreak: number;
  maxStreak: number;
  /** Buckets: 0, 1–2, 3–4, 5–6, 7–8, 9+ wrong guesses — incremented on wins only. */
  wrongDistribution: [number, number, number, number, number, number];
  lastPlayedDate: string | null;
};

/** Lightweight player shape used by autocomplete across all lineups. */
export type SuggestPlayer = {
  name: string;
  aliases: string[];
  nationality: string;
};

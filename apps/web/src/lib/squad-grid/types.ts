export type Category = {
  id: string;
  label: string;
};

export type AnswerPlayer = {
  id: string;
  name: string;
  aliases: string[];
};

export type CellAnswers = {
  answers: AnswerPlayer[];
};

export type GridPuzzle = {
  id: string;
  title?: string;
  rows: [Category, Category, Category];
  cols: [Category, Category, Category];
  cells: [
    [CellAnswers, CellAnswers, CellAnswers],
    [CellAnswers, CellAnswers, CellAnswers],
    [CellAnswers, CellAnswers, CellAnswers],
  ];
};

export type GameStatus = "playing" | "won" | "lost";

/** Filled cell stores the accepted answer that was matched. */
export type FilledCell = {
  row: number;
  col: number;
  playerId: string;
  displayName: string;
};

export type DailyPersist = {
  date: string;
  puzzleId: string;
  /** Keys like "0-1" → filled answer */
  filled: Record<string, FilledCell>;
  wrongGuesses: number;
  gaveUp: boolean;
  status: GameStatus;
};

export type SquadGridStats = {
  played: number;
  won: number;
  currentStreak: number;
  maxStreak: number;
  /** Index = cells filled (0–9) on finish. */
  scoreDistribution: [
    number,
    number,
    number,
    number,
    number,
    number,
    number,
    number,
    number,
    number,
  ];
  lastPlayedDate: string | null;
};

export type SuggestPlayer = {
  name: string;
  aliases: string[];
};

import { previousUtcDateKey, utcDateKey } from "@/lib/daily/date";
import type { DailyPersist, GameStatus, SquadGridStats } from "./types";

export const MAX_WRONG = 9;

const STATS_KEY = "squad-grid-stats";
const dailyKey = (date: string) => `squad-grid-daily-${date}`;

export const EMPTY_STATS: SquadGridStats = {
  played: 0,
  won: 0,
  currentStreak: 0,
  maxStreak: 0,
  scoreDistribution: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
  lastPlayedDate: null,
};

function canUseStorage(): boolean {
  return typeof localStorage !== "undefined";
}

export function loadStats(): SquadGridStats {
  if (!canUseStorage()) {
    return {
      ...EMPTY_STATS,
      scoreDistribution: [...EMPTY_STATS.scoreDistribution],
    };
  }
  try {
    const raw = localStorage.getItem(STATS_KEY);
    if (!raw) {
      return {
        ...EMPTY_STATS,
        scoreDistribution: [...EMPTY_STATS.scoreDistribution],
      };
    }
    const parsed = JSON.parse(raw) as Partial<SquadGridStats>;
    const dist = parsed.scoreDistribution;
    return {
      ...EMPTY_STATS,
      ...parsed,
      scoreDistribution: [
        dist?.[0] ?? 0,
        dist?.[1] ?? 0,
        dist?.[2] ?? 0,
        dist?.[3] ?? 0,
        dist?.[4] ?? 0,
        dist?.[5] ?? 0,
        dist?.[6] ?? 0,
        dist?.[7] ?? 0,
        dist?.[8] ?? 0,
        dist?.[9] ?? 0,
      ],
    };
  } catch {
    return {
      ...EMPTY_STATS,
      scoreDistribution: [...EMPTY_STATS.scoreDistribution],
    };
  }
}

export function saveStats(stats: SquadGridStats): void {
  if (canUseStorage()) {
    localStorage.setItem(STATS_KEY, JSON.stringify(stats));
  }
}

export function saveDaily(state: DailyPersist): void {
  if (canUseStorage()) {
    localStorage.setItem(dailyKey(state.date), JSON.stringify(state));
  }
}

export function loadDaily(date: string = utcDateKey()): DailyPersist | null {
  if (!canUseStorage()) return null;
  try {
    const raw = localStorage.getItem(dailyKey(date));
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<DailyPersist>;
    return {
      date: parsed.date!,
      puzzleId: parsed.puzzleId!,
      filled: parsed.filled ?? {},
      wrongGuesses: parsed.wrongGuesses ?? 0,
      gaveUp: Boolean(parsed.gaveUp),
      status: parsed.status as GameStatus,
    };
  } catch {
    return null;
  }
}

export function createFreshDaily(
  puzzleId: string,
  date: string = utcDateKey(),
): DailyPersist {
  return {
    date,
    puzzleId,
    filled: {},
    wrongGuesses: 0,
    gaveUp: false,
    status: "playing",
  };
}

/**
 * Record a completed day. Play streak always increments on finish
 * (win, loss, or reveal) when yesterday was also played; missing a day
 * resets via lastPlayedDate gap.
 */
export function recordResult(
  stats: SquadGridStats,
  won: boolean,
  cellsFilled: number,
  date: string,
): SquadGridStats {
  if (stats.lastPlayedDate === date) {
    return stats;
  }

  const yesterday = previousUtcDateKey(date);
  const continuing = stats.lastPlayedDate === yesterday && stats.currentStreak > 0;
  const currentStreak = continuing ? stats.currentStreak + 1 : 1;

  const scoreDistribution = [
    ...stats.scoreDistribution,
  ] as SquadGridStats["scoreDistribution"];
  const bucket = Math.max(0, Math.min(9, cellsFilled));
  scoreDistribution[bucket] += 1;

  return {
    played: stats.played + 1,
    won: stats.won + (won ? 1 : 0),
    currentStreak,
    maxStreak: Math.max(stats.maxStreak, currentStreak),
    scoreDistribution,
    lastPlayedDate: date,
  };
}

import { previousUtcDateKey, utcDateKey } from "@/lib/daily/date";
import type { DailyPersist, FinishStats, GameStatus } from "./types";

export const MAX_WRONG = 8;

const STATS_KEY = "finish-the-xi-stats";
const dailyKey = (date: string) => `finish-the-xi-daily-${date}`;

export const EMPTY_STATS: FinishStats = {
  played: 0,
  won: 0,
  currentStreak: 0,
  maxStreak: 0,
  wrongDistribution: [0, 0, 0, 0, 0, 0],
  lastPlayedDate: null,
};

function canUseStorage(): boolean {
  return typeof localStorage !== "undefined";
}

export function loadStats(): FinishStats {
  if (!canUseStorage()) {
    return { ...EMPTY_STATS, wrongDistribution: [...EMPTY_STATS.wrongDistribution] };
  }
  try {
    const raw = localStorage.getItem(STATS_KEY);
    if (!raw) {
      return { ...EMPTY_STATS, wrongDistribution: [...EMPTY_STATS.wrongDistribution] };
    }
    const parsed = JSON.parse(raw) as Partial<FinishStats>;
    const dist = parsed.wrongDistribution;
    return {
      ...EMPTY_STATS,
      ...parsed,
      wrongDistribution: [
        dist?.[0] ?? 0,
        dist?.[1] ?? 0,
        dist?.[2] ?? 0,
        dist?.[3] ?? 0,
        dist?.[4] ?? 0,
        dist?.[5] ?? 0,
      ],
    };
  } catch {
    return { ...EMPTY_STATS, wrongDistribution: [...EMPTY_STATS.wrongDistribution] };
  }
}

export function saveStats(stats: FinishStats): void {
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
      lineupId: parsed.lineupId!,
      filledIds: parsed.filledIds ?? [],
      solvedIds: parsed.solvedIds ?? [],
      wrongGuesses: parsed.wrongGuesses ?? 0,
      gaveUp: Boolean(parsed.gaveUp),
      status: parsed.status as GameStatus,
    };
  } catch {
    return null;
  }
}

export function createFreshDaily(
  lineupId: string,
  revealedIds: string[],
  date: string = utcDateKey(),
): DailyPersist {
  return {
    date,
    lineupId,
    filledIds: [...revealedIds],
    solvedIds: [],
    wrongGuesses: 0,
    gaveUp: false,
    status: "playing",
  };
}

function wrongBucket(wrongGuesses: number): number {
  if (wrongGuesses === 0) return 0;
  if (wrongGuesses <= 2) return 1;
  if (wrongGuesses <= 4) return 2;
  if (wrongGuesses <= 6) return 3;
  if (wrongGuesses <= 8) return 4;
  return 5;
}

/**
 * Record a completed day. Play streak always increments on finish
 * (win, loss, or reveal) when yesterday was also played; missing a day
 * resets via lastPlayedDate gap.
 */
export function recordResult(
  stats: FinishStats,
  won: boolean,
  wrongGuesses: number,
  date: string,
): FinishStats {
  if (stats.lastPlayedDate === date) {
    return stats;
  }

  const yesterday = previousUtcDateKey(date);
  const continuing = stats.lastPlayedDate === yesterday && stats.currentStreak > 0;
  // Retention: always count completing the day toward play streak.
  const currentStreak = continuing ? stats.currentStreak + 1 : 1;

  const wrongDistribution = [...stats.wrongDistribution] as FinishStats["wrongDistribution"];
  if (won) {
    wrongDistribution[wrongBucket(wrongGuesses)] += 1;
  }

  return {
    played: stats.played + 1,
    won: stats.won + (won ? 1 : 0),
    currentStreak,
    maxStreak: Math.max(stats.maxStreak, currentStreak),
    wrongDistribution,
    lastPlayedDate: date,
  };
}

import { previousISODate, todayISO } from "@/lib/daily/date";
import type { ClubDailyState, ClubGuesserStats } from "./types";

export const STATS_KEY = "club-guesser-stats";
export const dailyKey = (date: string) => `club-guesser-daily-${date}`;

const EMPTY_STATS: ClubGuesserStats = {
  played: 0,
  won: 0,
  currentStreak: 0,
  maxStreak: 0,
  guessDistribution: [0, 0, 0, 0, 0, 0],
  lastPlayedDate: null,
};

function canUseStorage(): boolean {
  return typeof localStorage !== "undefined";
}

export function loadStats(): ClubGuesserStats {
  if (!canUseStorage()) {
    return { ...EMPTY_STATS, guessDistribution: [...EMPTY_STATS.guessDistribution] };
  }
  try {
    const raw = localStorage.getItem(STATS_KEY);
    if (!raw) {
      return { ...EMPTY_STATS, guessDistribution: [...EMPTY_STATS.guessDistribution] };
    }
    const parsed = JSON.parse(raw) as Partial<ClubGuesserStats>;
    const dist = parsed.guessDistribution;
    return {
      ...EMPTY_STATS,
      ...parsed,
      guessDistribution: [
        dist?.[0] ?? 0,
        dist?.[1] ?? 0,
        dist?.[2] ?? 0,
        dist?.[3] ?? 0,
        dist?.[4] ?? 0,
        dist?.[5] ?? 0,
      ],
    };
  } catch {
    return { ...EMPTY_STATS, guessDistribution: [...EMPTY_STATS.guessDistribution] };
  }
}

export function saveStats(stats: ClubGuesserStats): void {
  if (!canUseStorage()) return;
  localStorage.setItem(STATS_KEY, JSON.stringify(stats));
}

export function loadDailyState(date: string = todayISO()): ClubDailyState | null {
  if (!canUseStorage()) return null;
  try {
    const raw = localStorage.getItem(dailyKey(date));
    if (!raw) return null;
    return JSON.parse(raw) as ClubDailyState;
  } catch {
    return null;
  }
}

export function saveDailyState(state: ClubDailyState): void {
  if (!canUseStorage()) return;
  localStorage.setItem(dailyKey(state.date), JSON.stringify(state));
}

export function createFreshDaily(clubId: string, date: string = todayISO()): ClubDailyState {
  return {
    date,
    clubId,
    guesses: [],
    status: "playing",
  };
}

/**
 * Record a completed day. Play streak increments whenever the day is finished
 * (win or loss), as long as yesterday was also completed (or this starts a new streak).
 */
export function recordCompletedDay(
  stats: ClubGuesserStats,
  won: boolean,
  guessCount: number,
  date: string
): ClubGuesserStats {
  if (stats.lastPlayedDate === date) {
    return stats;
  }

  const yesterday = previousISODate(date);
  const continued = stats.lastPlayedDate === yesterday && stats.currentStreak > 0;
  // Play-based streak (not win-only): any completed day continues/starts the streak.
  const currentStreak = continued ? stats.currentStreak + 1 : 1;

  const guessDistribution = [...stats.guessDistribution] as ClubGuesserStats["guessDistribution"];
  if (won && guessCount >= 1 && guessCount <= 6) {
    guessDistribution[guessCount - 1] += 1;
  }

  return {
    played: stats.played + 1,
    won: stats.won + (won ? 1 : 0),
    currentStreak,
    maxStreak: Math.max(stats.maxStreak, currentStreak),
    guessDistribution,
    lastPlayedDate: date,
  };
}

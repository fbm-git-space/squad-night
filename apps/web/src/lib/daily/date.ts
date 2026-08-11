/** Shared UTC daily-puzzle date helpers. */

/** Finish the XI / shared default epoch (2026-08-11 UTC). */
export const DAILY_PUZZLE_EPOCH_UTC = Date.UTC(2026, 7, 11);

export function utcDateKey(date: Date = new Date()): string {
  return date.toISOString().slice(0, 10);
}

/** Alias used by Club Guesser. */
export const todayISO = utcDateKey;

export function puzzleNumberFromEpoch(
  epochUtcMs: number,
  date: Date = new Date(),
): number {
  return (
    Math.floor(
      (Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate()) -
        epochUtcMs) /
        86_400_000,
    ) + 1
  );
}

/** Puzzle number for the shared Finish the XI epoch. */
export function puzzleNumber(date: Date = new Date()): number {
  return puzzleNumberFromEpoch(DAILY_PUZZLE_EPOCH_UTC, date);
}

export function msUntilNextUtcMidnight(date: Date = new Date()): number {
  return Math.max(
    0,
    Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate() + 1) -
      date.getTime(),
  );
}

export function formatCountdown(ms: number): string {
  const totalSec = Math.floor(ms / 1000);
  return [Math.floor(totalSec / 3600), Math.floor((totalSec % 3600) / 60), totalSec % 60]
    .map((n) => String(n).padStart(2, "0"))
    .join(":");
}

export function previousUtcDateKey(dateKey: string): string {
  const d = new Date(`${dateKey}T00:00:00.000Z`);
  d.setUTCDate(d.getUTCDate() - 1);
  return d.toISOString().slice(0, 10);
}

/** Alias used by Club Guesser. */
export const previousISODate = previousUtcDateKey;

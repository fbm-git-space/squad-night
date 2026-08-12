import { describe, expect, it } from "vitest";
import { EMPTY_STATS, recordResult } from "./stats";

describe("recordResult play streak", () => {
  it("starts a streak of 1 on first finish even when lost/revealed", () => {
    const next = recordResult(EMPTY_STATS, false, 5, "2026-08-12");
    expect(next.currentStreak).toBe(1);
    expect(next.won).toBe(0);
    expect(next.played).toBe(1);
    expect(next.scoreDistribution[5]).toBe(1);
  });

  it("continues streak after a reveal when played yesterday", () => {
    const afterWin = recordResult(EMPTY_STATS, true, 9, "2026-08-11");
    const afterReveal = recordResult(afterWin, false, 4, "2026-08-12");
    expect(afterReveal.currentStreak).toBe(2);
    expect(afterReveal.maxStreak).toBe(2);
    expect(afterReveal.won).toBe(1);
    expect(afterReveal.scoreDistribution[9]).toBe(1);
    expect(afterReveal.scoreDistribution[4]).toBe(1);
  });

  it("resets streak only when a day is skipped", () => {
    const day1 = recordResult(EMPTY_STATS, true, 9, "2026-08-10");
    const skipped = recordResult(day1, true, 7, "2026-08-12");
    expect(skipped.currentStreak).toBe(1);
    expect(skipped.maxStreak).toBe(1);
  });

  it("is idempotent for the same date", () => {
    const once = recordResult(EMPTY_STATS, true, 9, "2026-08-12");
    const twice = recordResult(once, false, 3, "2026-08-12");
    expect(twice).toEqual(once);
  });
});

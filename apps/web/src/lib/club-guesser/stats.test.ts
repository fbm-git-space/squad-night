import { describe, expect, it } from "vitest";
import { recordCompletedDay } from "./stats";
import type { ClubGuesserStats } from "./types";

const empty: ClubGuesserStats = {
  played: 0,
  won: 0,
  currentStreak: 0,
  maxStreak: 0,
  guessDistribution: [0, 0, 0, 0, 0, 0],
  lastPlayedDate: null,
};

describe("recordCompletedDay play streak", () => {
  it("counts a loss toward the play streak", () => {
    const next = recordCompletedDay(empty, false, 6, "2026-08-11");
    expect(next.currentStreak).toBe(1);
    expect(next.won).toBe(0);
  });

  it("continues after a loss when playing the next day", () => {
    const loss = recordCompletedDay(empty, false, 6, "2026-08-10");
    const win = recordCompletedDay(loss, true, 3, "2026-08-11");
    expect(win.currentStreak).toBe(2);
    expect(win.won).toBe(1);
  });
});

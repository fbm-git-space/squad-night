import { describe, expect, it } from "vitest";
import { formatShare, shareFooter } from "./share";

describe("formatShare", () => {
  it("keeps blank lines and appends deep link + brand", () => {
    const text = formatShare(
      ["Squad Grid #1 · 7/9", "🟩🟩⬛", "🟩⬛🟩", "⬛🟩🟩", "", "Solid grid — beat my score?"],
      "/squad-grid",
    );
    expect(text).toContain("Squad Grid #1 · 7/9");
    expect(text).toContain("🟩🟩⬛\n🟩⬛🟩\n⬛🟩🟩");
    expect(text).toContain("Solid grid — beat my score?");
    expect(text).toContain("/squad-grid");
    expect(text).toContain("⚽ Squad Night");
  });

  it("normalizes share footer path", () => {
    expect(shareFooter("club-guesser")).toContain("/club-guesser");
  });
});

import {
  MATCH_THRESHOLD,
  isCorrectGuess as baseIsCorrect,
  normalize,
  scoreMatch as baseScore,
} from "@/lib/finish-the-xi/match";
import type { AnswerPlayer, CellAnswers, SuggestPlayer } from "./types";

export { MATCH_THRESHOLD, normalize };

export function scoreMatch(
  player: Pick<AnswerPlayer, "name" | "aliases"> | SuggestPlayer,
  guess: string,
): number {
  return baseScore(player, guess);
}

export function isCorrectGuess(
  player: Pick<AnswerPlayer, "name" | "aliases">,
  guess: string,
  threshold = MATCH_THRESHOLD,
): boolean {
  return baseIsCorrect(player, guess, threshold);
}

/** Best matching answer in a cell, or null if none reach the threshold. */
export function matchCellAnswer(
  cell: CellAnswers,
  guess: string,
  threshold = MATCH_THRESHOLD,
): AnswerPlayer | null {
  let best: AnswerPlayer | null = null;
  let bestScore = 0;
  for (const answer of cell.answers) {
    const score = scoreMatch(answer, guess);
    if (score >= threshold && score > bestScore) {
      best = answer;
      bestScore = score;
    }
  }
  return best;
}

/** Short surname-style label for a filled cell. */
export function shortDisplayName(name: string): string {
  const parts = name.trim().split(/\s+/);
  if (parts.length <= 1) return name;
  // Prefer last token; keep known particles with surname when short.
  const last = parts[parts.length - 1]!;
  const prev = parts[parts.length - 2];
  if (prev && /^(van|von|de|da|di|del|della|dos|das|la|le)$/i.test(prev)) {
    return `${prev} ${last}`;
  }
  return last;
}

export function cellKey(row: number, col: number): string {
  return `${row}-${col}`;
}

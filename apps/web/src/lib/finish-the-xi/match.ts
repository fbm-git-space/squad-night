import type { Player, SuggestPlayer } from "./types";

export const MATCH_THRESHOLD = 70;

export function normalize(input: string): string {
  return input
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9\s']/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

/** Fuzzy score for a guess against a player name / aliases (decompile `y`). */
export function scoreMatch(
  player: Pick<Player, "name" | "aliases"> | SuggestPlayer,
  guess: string,
): number {
  const q = normalize(guess);
  if (!q) return 0;

  const name = normalize(player.name);
  const aliases = player.aliases.map(normalize);

  if (name === q || aliases.includes(q)) return 100;
  if (name.startsWith(q) || aliases.some((a) => a.startsWith(q))) return 80;

  const last = name.split(" ").pop();
  if (last === q || (last?.startsWith(q) ?? false)) return 70;
  if (name.includes(q) || aliases.some((a) => a.includes(q))) return 40;
  return 0;
}

export function isCorrectGuess(
  player: Pick<Player, "name" | "aliases">,
  guess: string,
  threshold = MATCH_THRESHOLD,
): boolean {
  return scoreMatch(player, guess) >= threshold;
}

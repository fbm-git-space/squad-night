"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import {
  formatCountdown,
  msUntilNextUtcMidnight,
  utcDateKey,
} from "@/lib/daily/date";
import { formatShare } from "@/lib/daily/share";
import {
  allPuzzleAnswers,
  puzzleForDate,
  squadGridPuzzleNumber,
} from "@/lib/squad-grid/puzzles";
import { cellKey, matchCellAnswer, shortDisplayName } from "@/lib/squad-grid/match";
import {
  MAX_WRONG,
  createFreshDaily,
  loadDaily,
  loadStats,
  recordResult,
  saveDaily,
  saveStats,
} from "@/lib/squad-grid/stats";
import type { DailyPersist, SquadGridStats } from "@/lib/squad-grid/types";
import { GridBoard } from "./GridBoard";
import { GuessInput } from "./GuessInput";
import { StatsModal } from "./StatsModal";

function filledCount(state: DailyPersist): number {
  return Object.keys(state.filled).length;
}

function buildShareText(state: DailyPersist, puzzleNum: number): string {
  const n = filledCount(state);
  const score = `${n}/9`;
  const lines: string[] = [];
  for (let r = 0; r < 3; r++) {
    let row = "";
    for (let c = 0; c < 3; c++) {
      const key = cellKey(r, c);
      if (state.filled[key]) row += "🟩";
      else row += "⬛";
    }
    lines.push(row);
  }
  const pride =
    state.status === "won"
      ? "Grid complete ✨"
      : n >= 7
        ? "So close — can you clear it?"
        : n >= 5
          ? "Solid grid — beat my score?"
          : "Match the axes — can you finish today's grid?";

  return formatShare(
    [`Squad Grid #${puzzleNum} · ${score}`, ...lines, "", pride],
    "/squad-grid",
  );
}

function endTitle(state: DailyPersist): string {
  const n = filledCount(state);
  if (state.status === "won") return "Grid complete";
  if (state.gaveUp) {
    if (n >= 7) return `Nice effort — ${n}/9`;
    if (n >= 5) return `Solid — ${n}/9`;
    if (n > 0) return `You got ${n}/9`;
    return `Today's score — 0/9`;
  }
  if (n >= 5) return `Good score — ${n}/9`;
  if (n > 0) return `You got ${n}/9`;
  return "Out of guesses";
}

function endBannerClass(state: DailyPersist): string {
  if (state.status === "won") return "border-emerald-400/40 bg-emerald-500/15";
  if (state.gaveUp) return "border-gold/30 bg-gold/10";
  return "border-amber-400/35 bg-amber-500/10";
}

export function SquadGridGame() {
  const [ready, setReady] = useState(false);
  const [today] = useState(() => utcDateKey());
  const puzzle = useMemo(() => puzzleForDate(), []);
  const puzzleNum = useMemo(() => squadGridPuzzleNumber(), []);
  const answerPool = useMemo(() => allPuzzleAnswers(puzzle), [puzzle]);

  const [state, setState] = useState<DailyPersist>(() =>
    createFreshDaily(puzzle.id, today),
  );
  const [stats, setStats] = useState<SquadGridStats>(() => loadStats());
  const [selected, setSelected] = useState<{ row: number; col: number } | null>(
    null,
  );
  const [statsOpen, setStatsOpen] = useState(false);
  const [howToOpen, setHowToOpen] = useState(false);
  const [confirmReveal, setConfirmReveal] = useState(false);
  const [countdown, setCountdown] = useState(() =>
    formatCountdown(msUntilNextUtcMidnight()),
  );
  const [shareLabel, setShareLabel] = useState("Share");
  const [hint, setHint] = useState<string | null>(null);
  const [flash, setFlash] = useState<"correct" | "wrong" | null>(null);

  useEffect(() => {
    const saved = loadDaily(today);
    if (saved && saved.puzzleId === puzzle.id) {
      setState(saved);
    } else {
      const fresh = createFreshDaily(puzzle.id, today);
      saveDaily(fresh);
      setState(fresh);
    }
    setStats(loadStats());
    setReady(true);
  }, [today, puzzle.id]);

  useEffect(() => {
    const id = setInterval(() => {
      setCountdown(formatCountdown(msUntilNextUtcMidnight()));
    }, 1000);
    return () => clearInterval(id);
  }, []);

  const finished = state.status !== "playing";
  const wrongLeft = MAX_WRONG - state.wrongGuesses;
  const filled = filledCount(state);

  function commit(next: DailyPersist) {
    setState(next);
    saveDaily(next);
    if (next.status !== "playing" && state.status === "playing") {
      const updated = recordResult(
        stats,
        next.status === "won",
        filledCount(next),
        next.date,
      );
      setStats(updated);
      saveStats(updated);
      setSelected(null);
      setConfirmReveal(false);
      setTimeout(() => setStatsOpen(true), 700);
    }
  }

  async function share() {
    const text = buildShareText(state, puzzleNum);
    try {
      if (navigator.share) {
        await navigator.share({ text });
      } else {
        await navigator.clipboard.writeText(text);
      }
      setShareLabel("Copied!");
      setTimeout(() => setShareLabel("Share"), 1800);
    } catch {
      try {
        await navigator.clipboard.writeText(text);
        setShareLabel("Copied!");
        setTimeout(() => setShareLabel("Share"), 1800);
      } catch {
        setShareLabel("Share");
      }
    }
  }

  if (!ready) {
    return (
      <div className="flex min-h-dvh items-center justify-center">
        <p className="font-display text-2xl tracking-wide text-gold/80">Loading…</p>
      </div>
    );
  }

  const selectedLabel =
    selected != null
      ? `${puzzle.rows[selected.row]!.label} × ${puzzle.cols[selected.col]!.label}`
      : null;

  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-lg flex-col px-4 pb-10 pt-4 sm:px-6">
      <header className="mb-4 flex items-center justify-between gap-3">
        <Link href="/" className="text-sm text-white/50 transition hover:text-white/80">
          ← Squad Night
        </Link>
        <div className="flex items-center gap-2">
          <button
            type="button"
            className="btn-secondary px-3 py-1.5 text-sm"
            onClick={() => setHowToOpen(true)}
          >
            How to
          </button>
          <button
            type="button"
            className="btn-secondary px-3 py-1.5 text-sm"
            onClick={() => setStatsOpen(true)}
          >
            Stats
          </button>
        </div>
      </header>

      <div className="mb-4 text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-pitch-light">
          Daily puzzle
        </p>
        <h1 className="font-display text-5xl tracking-wide text-gold">Squad Grid</h1>
        <p className="mt-1 text-sm text-white/55">
          #{puzzleNum}
          {puzzle.title ? ` · ${puzzle.title}` : ""}
        </p>
      </div>

      <div
        className={`mb-4 ${
          flash === "correct" ? "win-pulse" : flash === "wrong" ? "wrong-shake" : ""
        }`}
      >
        <GridBoard
          puzzle={puzzle}
          filled={state.filled}
          selected={selected}
          status={state.status}
          onSelect={(row, col) => {
            if (state.status !== "playing") return;
            if (state.filled[cellKey(row, col)]) return;
            setSelected({ row, col });
            setHint(null);
          }}
        />
      </div>

      {finished && (
        <div
          className={`mb-4 overflow-hidden rounded-2xl border px-4 py-3 text-center ${endBannerClass(state)}`}
        >
          <p className="font-display text-2xl tracking-wide text-white">
            {endTitle(state)}
          </p>
          <p className="mt-1 text-sm text-white/75">
            {state.status === "won"
              ? "All nine cells locked in"
              : state.gaveUp
                ? `${filled}/9 before reveal · shareable score`
                : `${filled}/9 filled · ${state.wrongGuesses} wrong`}
          </p>
          <div className="mt-3 flex flex-wrap items-center justify-center gap-2">
            <button type="button" className="btn-primary px-4 py-2 text-sm" onClick={share}>
              {shareLabel}
            </button>
            <p className="text-xs text-white/45">Next puzzle in {countdown}</p>
          </div>
        </div>
      )}

      <div className="mb-3 flex items-center justify-between text-xs text-white/45">
        <span>
          {finished
            ? state.status === "won"
              ? `Done with ${state.wrongGuesses} wrong`
              : state.gaveUp
                ? `${filled}/9 before reveal`
                : `${filled}/9 filled`
            : `${filled}/9 filled · ${wrongLeft} wrong left`}
        </span>
        <span className="font-mono">{today} UTC</span>
      </div>

      {!finished && (
        <div className="mb-2 space-y-3">
          <GuessInput
            players={answerPool}
            disabled={finished}
            placeholder={
              selectedLabel
                ? `Who fits ${selectedLabel}?`
                : "Tap a cell, then guess a player…"
            }
            onGuess={(guess) => {
              setHint(null);
              if (state.status !== "playing") return;
              if (!selected) {
                setHint("Tap an empty cell first");
                return;
              }
              const key = cellKey(selected.row, selected.col);
              if (state.filled[key]) {
                setHint("Pick another empty cell");
                return;
              }
              const cell = puzzle.cells[selected.row]![selected.col]!;
              const match = matchCellAnswer(cell, guess);
              if (match) {
                const nextFilled = {
                  ...state.filled,
                  [key]: {
                    row: selected.row,
                    col: selected.col,
                    playerId: match.id,
                    displayName: shortDisplayName(match.name),
                  },
                };
                const won = Object.keys(nextFilled).length >= 9;
                setFlash("correct");
                setTimeout(() => setFlash(null), 450);
                setSelected(null);
                commit({
                  ...state,
                  filled: nextFilled,
                  status: won ? "won" : "playing",
                });
                return;
              }
              const wrongGuesses = state.wrongGuesses + 1;
              const lost = wrongGuesses >= MAX_WRONG;
              setFlash("wrong");
              setTimeout(() => setFlash(null), 450);
              setHint("Wrong player for that cell — try again");
              commit({
                ...state,
                wrongGuesses,
                status: lost ? "lost" : "playing",
              });
            }}
          />
          {hint && <p className="text-sm text-red-300">{hint}</p>}
          {selectedLabel && !hint && (
            <p className="text-xs text-white/45">Selected: {selectedLabel}</p>
          )}
          {confirmReveal ? (
            <div className="card-surface space-y-3 p-3 text-center">
              <p className="text-sm text-white/70">
                Reveal remaining cells? You&apos;ll keep your play streak — share how
                many you got.
              </p>
              <div className="flex gap-2">
                <button
                  type="button"
                  className="btn-secondary flex-1 py-2 text-sm"
                  onClick={() => setConfirmReveal(false)}
                >
                  Keep trying
                </button>
                <button
                  type="button"
                  className="btn-primary flex-1 py-2 text-sm"
                  onClick={() => {
                    if (state.status === "playing") {
                      commit({ ...state, gaveUp: true, status: "lost" });
                    }
                  }}
                >
                  Reveal
                </button>
              </div>
            </div>
          ) : (
            <button
              type="button"
              className="w-full text-center text-sm text-white/45 underline-offset-2 transition hover:text-white/75 hover:underline"
              onClick={() => setConfirmReveal(true)}
            >
              Reveal remaining
            </button>
          )}
        </div>
      )}

      <StatsModal stats={stats} open={statsOpen} onClose={() => setStatsOpen(false)} />

      {howToOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          onClick={() => setHowToOpen(false)}
        >
          <div
            className="card-surface stats-pop w-full max-w-sm space-y-3 p-5"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-start justify-between">
              <h2 className="font-display text-3xl tracking-wide text-gold">How to play</h2>
              <button
                type="button"
                className="btn-secondary px-3 py-1.5 text-sm"
                onClick={() => setHowToOpen(false)}
              >
                Close
              </button>
            </div>
            <ul className="space-y-2 text-sm text-white/70">
              <li>
                Each cell sits at a row × column intersection. Name a player who
                matches <strong className="text-white/90">both</strong> clues.
              </li>
              <li>
                Example: row England × column Manchester United → David Beckham
                (or any England + Man Utd player).
              </li>
              <li>
                Tap an empty cell, then guess. Correct answers lock in green. You
                get {MAX_WRONG} wrong guesses.
              </li>
              <li>
                Stuck? Use{" "}
                <strong className="text-white/90">Reveal remaining</strong> to
                finish and share your score (e.g. 5/9). Your play streak still
                counts.
              </li>
              <li>A new grid drops every day (UTC).</li>
            </ul>
          </div>
        </div>
      )}
    </main>
  );
}

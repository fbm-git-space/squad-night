"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import {
  CLUB_GUESSER_EPOCH_UTC,
  CLUBS,
  CLUBS_BY_ID,
  PUZZLE_ORDER,
} from "@/lib/club-guesser/clubs";
import { evaluateGuess, proximityEmoji } from "@/lib/club-guesser/proximity";
import {
  createFreshDaily,
  loadDailyState,
  loadStats,
  recordCompletedDay,
  saveDailyState,
  saveStats,
} from "@/lib/club-guesser/stats";
import type { Club, ClubDailyState, ClubGuesserStats } from "@/lib/club-guesser/types";
import {
  formatCountdown,
  msUntilNextUtcMidnight,
  puzzleNumberFromEpoch,
  todayISO,
} from "@/lib/daily/date";
import { formatShare } from "@/lib/daily/share";
import { ClubGuessInput } from "./ClubGuessInput";
import { GuessRow } from "./GuessRow";
import { NationalityTreemap } from "./NationalityTreemap";
import { StatsModal } from "./StatsModal";

const MAX_GUESSES = 6;

function getDailyClub(date: Date = new Date()): Club {
  const number = puzzleNumberFromEpoch(CLUB_GUESSER_EPOCH_UTC, date);
  const index = ((number - 1) % PUZZLE_ORDER.length + PUZZLE_ORDER.length) % PUZZLE_ORDER.length;
  return CLUBS_BY_ID[PUZZLE_ORDER[index]] ?? CLUBS[0];
}

function applyGuess(state: ClubDailyState, guess: ReturnType<typeof evaluateGuess>): ClubDailyState {
  if (state.status !== "playing") return state;
  const guesses = [...state.guesses, guess];
  let status: ClubDailyState["status"] = "playing";
  if (guess.exact) status = "won";
  else if (guesses.length >= MAX_GUESSES) status = "lost";
  return { ...state, guesses, status };
}

function buildShareText(state: ClubDailyState, won: boolean): string {
  const number = puzzleNumberFromEpoch(
    CLUB_GUESSER_EPOCH_UTC,
    new Date(`${state.date}T12:00:00.000Z`)
  );
  const score = won ? String(state.guesses.length) : "X";
  const grid = state.guesses
    .map((guess) => proximityEmoji(guess.proximity, guess.exact))
    .join("");
  const pride = won
    ? state.guesses.length <= 3
      ? "Spotted the club early 👀"
      : "Club unlocked"
    : "Guess the club from the squad flags — beat my score?";

  return formatShare(
    [`Club Guesser #${number} · ${score}/6`, grid, "", pride],
    "/club-guesser",
  );
}

export function ClubGuesserGame() {
  const [hydrated, setHydrated] = useState(false);
  const [date] = useState(() => todayISO());
  const answer = useMemo(() => getDailyClub(), []);
  const puzzleNumber = useMemo(() => puzzleNumberFromEpoch(CLUB_GUESSER_EPOCH_UTC), []);

  const [daily, setDaily] = useState<ClubDailyState>(() => createFreshDaily(answer.id, date));
  const [stats, setStats] = useState<ClubGuesserStats>(() => loadStats());
  const [statsOpen, setStatsOpen] = useState(false);
  const [howToOpen, setHowToOpen] = useState(false);
  const [countdown, setCountdown] = useState(() => formatCountdown(msUntilNextUtcMidnight()));
  const [shareLabel, setShareLabel] = useState("Share");
  const [revealed, setRevealed] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const saved = loadDailyState(date);
    if (saved && saved.clubId === answer.id) {
      setDaily(saved);
    } else {
      const fresh = createFreshDaily(answer.id, date);
      saveDailyState(fresh);
      setDaily(fresh);
    }
    setStats(loadStats());
    setHydrated(true);
    const frame = requestAnimationFrame(() => setRevealed(true));
    return () => cancelAnimationFrame(frame);
  }, [date, answer.id]);

  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown(formatCountdown(msUntilNextUtcMidnight()));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  async function shareResult() {
    const text = buildShareText(daily, daily.status === "won");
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

  function handleGuess(club: Club) {
    setError(null);
    if (daily.status !== "playing") return;
    if (daily.guesses.some((guess) => guess.clubId === club.id)) {
      setError("Already guessed that club");
      return;
    }

    const next = applyGuess(daily, evaluateGuess(club, answer));
    setDaily(next);
    saveDailyState(next);

    if (next.status !== "playing" && daily.status === "playing") {
      const updated = recordCompletedDay(
        stats,
        next.status === "won",
        next.guesses.length,
        next.date
      );
      setStats(updated);
      saveStats(updated);
      setTimeout(() => setStatsOpen(true), 650);
    }
  }

  const guessesLeft = MAX_GUESSES - daily.guesses.length;
  const finished = daily.status !== "playing";

  if (!hydrated) {
    return (
      <div className="flex min-h-dvh items-center justify-center">
        <p className="font-display text-2xl tracking-wide text-gold/80">Loading…</p>
      </div>
    );
  }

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

      <div className="mb-5 text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-pitch-light">
          Daily puzzle
        </p>
        <h1 className="font-display text-5xl tracking-wide text-gold">Club Guesser</h1>
        <p className="mt-1 text-sm text-white/55">
          #{puzzleNumber} · Guess the club from its squad nationalities
        </p>
      </div>

      <div className={`mb-5 ${daily.status === "won" ? "win-pulse" : ""}`}>
        <NationalityTreemap nationalities={answer.nationalities} revealed={revealed} />
      </div>

      {finished && (
        <div
          className={`mb-4 overflow-hidden rounded-2xl border px-4 py-3 text-center ${
            daily.status === "won"
              ? "border-emerald-400/40 bg-emerald-500/15"
              : "border-red-400/35 bg-red-500/10"
          }`}
        >
          <p className="font-display text-2xl tracking-wide text-white">
            {daily.status === "won" ? "Nice one" : "Unlucky"}
          </p>
          <p className="mt-1 text-sm text-white/75">
            Today&apos;s club was <span className="font-semibold text-gold">{answer.name}</span>
            <span className="text-white/45">
              {" "}
              · {answer.city}, {answer.country}
            </span>
          </p>
          <div className="mt-3 flex flex-wrap items-center justify-center gap-2">
            <button type="button" className="btn-primary px-4 py-2 text-sm" onClick={shareResult}>
              {shareLabel}
            </button>
            <p className="text-xs text-white/45">Next puzzle in {countdown}</p>
          </div>
        </div>
      )}

      <div className="mb-3 flex items-center justify-between text-xs text-white/45">
        <span>
          {finished
            ? daily.status === "won"
              ? `Solved in ${daily.guesses.length}`
              : "Out of guesses"
            : `${guessesLeft} guess${guessesLeft === 1 ? "" : "es"} left`}
        </span>
        <span className="font-mono">{date} UTC</span>
      </div>

      {!finished && (
        <div className="mb-4">
          <ClubGuessInput
            excludeIds={daily.guesses.map((guess) => guess.clubId)}
            onGuess={handleGuess}
            disabled={false}
          />
          {error && <p className="mt-2 text-sm text-red-300">{error}</p>}
          <p className="mt-2 text-xs text-white/35">
            Tip: type a club name — arrows to pick, Enter to guess.
          </p>
        </div>
      )}

      <div className="flex flex-col gap-2">
        {[...daily.guesses].reverse().map((guess, index) => (
          <GuessRow guess={guess} index={index} key={`${guess.clubId}-${index}`} />
        ))}
      </div>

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
              <li>The treemap shows the nationality mix of a secret club&apos;s squad.</li>
              <li>You get 6 guesses. After each one you&apos;ll see distance, direction, and proximity.</li>
              <li>
                <span className="text-emerald-300">Green</span> ≥ 90% ·{" "}
                <span className="text-amber-300">Amber</span> 70–89% ·{" "}
                <span className="text-red-300">Red</span> further away.
              </li>
              <li>One new club each day (UTC). Come back tomorrow for the next one.</li>
            </ul>
          </div>
        </div>
      )}
    </main>
  );
}

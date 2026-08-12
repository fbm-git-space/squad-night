"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import {
  formatCountdown,
  msUntilNextUtcMidnight,
  puzzleNumber,
  utcDateKey,
} from "@/lib/daily/date";
import { formatShare } from "@/lib/daily/share";
import { lineupForDate } from "@/lib/finish-the-xi/lineups";
import { isCorrectGuess } from "@/lib/finish-the-xi/match";
import {
  MAX_WRONG,
  createFreshDaily,
  loadDaily,
  loadStats,
  recordResult,
  saveDaily,
  saveStats,
} from "@/lib/finish-the-xi/stats";
import type { DailyPersist, FinishStats } from "@/lib/finish-the-xi/types";
import { GuessInput } from "./GuessInput";
import { Pitch } from "./Pitch";
import { StatsModal } from "./StatsModal";

function buildShareText(state: DailyPersist, lineup: ReturnType<typeof lineupForDate>): string {
  const num = puzzleNumber(new Date(`${state.date}T12:00:00.000Z`));
  const target = lineup.players.length - lineup.revealedIds.length;
  const solved = state.solvedIds.length;
  const score =
    state.status === "won" ? `${target}/${target}` : `${solved}/${target}`;
  const grid = lineup.players
    .map((player) => {
      if (lineup.revealedIds.includes(player.id)) return "⬜";
      if (state.solvedIds.includes(player.id)) return "🟩";
      if (state.status !== "playing") return "⬛";
      return "⬛";
    })
    .join("");

  const pride =
    state.status === "won"
      ? "XI complete ✨"
      : solved >= Math.ceil(target * 0.7)
        ? "Solid score — can you beat it?"
        : "Can you finish today's iconic XI?";

  return formatShare(
    [`Finish the XI #${num} · ${score}`, `${lineup.team} · ${lineup.year}`, grid, "", pride],
    "/finish-the-xi",
  );
}

function endTitle(state: DailyPersist, target: number): string {
  if (state.status === "won") return "XI complete";
  if (state.gaveUp) {
    const n = state.solvedIds.length;
    if (n >= Math.ceil(target * 0.7)) return `Nice effort — ${n}/${target}`;
    if (n > 0) return `You got ${n}/${target}`;
    return `Today's score — 0/${target}`;
  }
  const n = state.solvedIds.length;
  if (n > 0) return `You got ${n}/${target}`;
  return "Out of guesses";
}

function endBannerClass(state: DailyPersist): string {
  if (state.status === "won") return "border-emerald-400/40 bg-emerald-500/15";
  if (state.gaveUp) return "border-gold/30 bg-gold/10";
  return "border-amber-400/35 bg-amber-500/10";
}

export function FinishTheXiGame() {
  const [ready, setReady] = useState(false);
  const [today] = useState(() => utcDateKey());
  const lineup = useMemo(() => lineupForDate(), []);
  const puzzle = useMemo(() => puzzleNumber(), []);

  const [state, setState] = useState<DailyPersist>(() =>
    createFreshDaily(lineup.id, lineup.revealedIds, today),
  );
  const [stats, setStats] = useState<FinishStats>(() => loadStats());
  const [selectedId, setSelectedId] = useState<string | null>(null);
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
    if (saved && saved.lineupId === lineup.id) {
      const solvedIds =
        saved.solvedIds.length > 0
          ? saved.solvedIds
          : saved.filledIds.filter((id) => !lineup.revealedIds.includes(id));
      setState({ ...saved, solvedIds, gaveUp: Boolean(saved.gaveUp) });
    } else {
      const fresh = createFreshDaily(lineup.id, lineup.revealedIds, today);
      saveDaily(fresh);
      setState(fresh);
    }
    setStats(loadStats());
    setReady(true);
  }, [today, lineup.id, lineup.revealedIds]);

  useEffect(() => {
    const id = setInterval(() => {
      setCountdown(formatCountdown(msUntilNextUtcMidnight()));
    }, 1000);
    return () => clearInterval(id);
  }, []);

  const remaining = lineup.players.filter((p) => !state.filledIds.includes(p.id)).length;
  const wrongLeft = MAX_WRONG - state.wrongGuesses;
  const finished = state.status !== "playing";
  const targetCount = lineup.players.length - lineup.revealedIds.length;

  function commit(next: DailyPersist) {
    setState(next);
    saveDaily(next);
    if (next.status !== "playing" && state.status === "playing") {
      const updated = recordResult(
        stats,
        next.status === "won",
        next.wrongGuesses,
        next.date,
      );
      setStats(updated);
      saveStats(updated);
      setSelectedId(null);
      setConfirmReveal(false);
      setTimeout(() => setStatsOpen(true), 700);
    }
  }

  async function share() {
    const text = buildShareText(state, lineup);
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

  const selected = selectedId
    ? lineup.players.find((p) => p.id === selectedId) ?? null
    : null;

  if (!ready) {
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

      <div className="mb-4 text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-pitch-light">
          Daily puzzle
        </p>
        <h1 className="font-display text-5xl tracking-wide text-gold">Finish the XI</h1>
        <p className="mt-1 text-sm text-white/55">
          #{puzzle} · {lineup.team} · {lineup.competition} {lineup.year}
        </p>
        <p className="text-xs text-white/40">{lineup.label}</p>
      </div>

      <div
        className={`mb-4 ${
          flash === "correct" ? "win-pulse" : flash === "wrong" ? "wrong-shake" : ""
        }`}
      >
        <Pitch
          lineup={lineup}
          filledIds={state.filledIds}
          selectedId={selectedId}
          status={state.status}
          onSelect={(id) => {
            if (state.status !== "playing") return;
            if (state.filledIds.includes(id)) return;
            setSelectedId(id);
            setHint(null);
          }}
        />
      </div>

      {finished && (
        <div
          className={`mb-4 overflow-hidden rounded-2xl border px-4 py-3 text-center ${endBannerClass(state)}`}
        >
          <p className="font-display text-2xl tracking-wide text-white">
            {endTitle(state, targetCount)}
          </p>
          <p className="mt-1 text-sm text-white/75">
            {state.status === "won"
              ? `${lineup.team} ${lineup.formation} · vs ${lineup.opponent}`
              : state.gaveUp
                ? `${lineup.team} ${lineup.formation} · shareable score`
                : `You got ${state.solvedIds.length}/${targetCount} · ${lineup.team} ${lineup.formation}`}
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
                ? `${state.solvedIds.length}/${targetCount} before reveal`
                : `${state.solvedIds.length}/${targetCount} solved`
            : `${remaining} to fill · ${wrongLeft} wrong left`}
        </span>
        <span className="font-mono">{today} UTC</span>
      </div>

      {!finished && (
        <div className="mb-2 space-y-3">
          <GuessInput
            disabled={finished}
            placeholder={
              selected
                ? `Who wore #${selected.shirt}?`
                : "Tap a slot, then guess the player…"
            }
            onGuess={(guess) => {
              setHint(null);
              if (state.status !== "playing") return;
              if (!selectedId) {
                setHint("Tap an empty slot on the pitch first");
                return;
              }
              const player = lineup.players.find((p) => p.id === selectedId);
              if (!player || state.filledIds.includes(selectedId)) {
                setHint("Pick another empty slot");
                return;
              }
              if (isCorrectGuess(player, guess)) {
                const filledIds = [...state.filledIds, selectedId];
                const solvedIds = [...state.solvedIds, selectedId];
                const won = filledIds.length >= lineup.players.length;
                setFlash("correct");
                setTimeout(() => setFlash(null), 450);
                setSelectedId(null);
                commit({
                  ...state,
                  filledIds,
                  solvedIds,
                  status: won ? "won" : "playing",
                });
                return;
              }
              const wrongGuesses = state.wrongGuesses + 1;
              const lost = wrongGuesses >= MAX_WRONG;
              setFlash("wrong");
              setTimeout(() => setFlash(null), 450);
              setHint("Wrong player for that slot — try again");
              commit({
                ...state,
                wrongGuesses,
                status: lost ? "lost" : "playing",
              });
            }}
          />
          {hint && <p className="text-sm text-red-300">{hint}</p>}
          {selected && !hint && (
            <p className="text-xs text-white/45">
              Selected: #{selected.shirt} · {selected.nationality}
            </p>
          )}
          {confirmReveal ? (
            <div className="card-surface space-y-3 p-3 text-center">
              <p className="text-sm text-white/70">
                Show the missing names? You&apos;ll keep your play streak — share how many you
                got.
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
                Four starters are already filled. Complete the other seven in the real
                formation.
              </li>
              <li>
                Empty slots show shirt number and nationality — tap one, then guess the
                player.
              </li>
              <li>
                You get {MAX_WRONG} wrong guesses. Correct names lock into that slot only.
              </li>
              <li>
                Stuck? Use{" "}
                <strong className="text-white/90">Reveal remaining</strong> to peek the
                rest and share your score (e.g. 5/7). Your play streak still counts.
              </li>
              <li>One iconic XI each day (UTC).</li>
            </ul>
          </div>
        </div>
      )}
    </main>
  );
}

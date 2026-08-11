"use client";

import type { ClubGuesserStats } from "@/lib/club-guesser/types";

export function StatsModal({
  stats,
  open,
  onClose,
}: {
  stats: ClubGuesserStats;
  open: boolean;
  onClose: () => void;
}) {
  if (!open) return null;

  const winPct = stats.played === 0 ? 0 : Math.round((stats.won / stats.played) * 100);
  const maxBar = Math.max(1, ...stats.guessDistribution);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="stats-title"
      onClick={onClose}
    >
      <div
        className="card-surface stats-pop w-full max-w-sm space-y-5 p-5"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-3">
          <div>
            <h2 id="stats-title" className="font-display text-3xl tracking-wide text-gold">
              Stats
            </h2>
            <p className="text-sm text-white/50">Your Club Guesser record</p>
          </div>
          <button type="button" className="btn-secondary px-3 py-1.5 text-sm" onClick={onClose}>
            Close
          </button>
        </div>

        <div className="grid grid-cols-4 gap-2 text-center">
          {[
            { label: "Played", value: stats.played },
            { label: "Win %", value: winPct },
            { label: "Play streak", value: stats.currentStreak },
            { label: "Max", value: stats.maxStreak },
          ].map((item) => (
            <div className="rounded-xl bg-black/25 px-1 py-3" key={item.label}>
              <p className="font-display text-3xl text-white">{item.value}</p>
              <p className="text-[10px] uppercase tracking-wider text-white/45">{item.label}</p>
            </div>
          ))}
        </div>

        <div className="space-y-2">
          <p className="text-xs font-semibold uppercase tracking-wider text-white/50">
            Guess distribution
          </p>
          <div className="space-y-1.5">
            {stats.guessDistribution.map((count, index) => (
              <div className="flex items-center gap-2 text-sm" key={index}>
                <span className="w-3 text-white/60">{index + 1}</span>
                <div className="h-6 flex-1 overflow-hidden rounded bg-black/30">
                  <div
                    className="flex h-full items-center justify-end rounded bg-pitch-light/80 px-2 text-xs font-semibold text-white transition-all duration-500"
                    style={{
                      width: `${Math.max(count > 0 ? 12 : 0, (count / maxBar) * 100)}%`,
                    }}
                  >
                    {count > 0 ? count : ""}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

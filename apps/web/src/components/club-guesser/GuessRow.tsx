"use client";

import {
  proximityBarClass,
  proximityRowClass,
} from "@/lib/club-guesser/proximity";
import type { ClubGuess } from "@/lib/club-guesser/types";

export function GuessRow({ guess, index }: { guess: ClubGuess; index: number }) {
  return (
    <div
      className={`guess-row card-surface flex items-center gap-3 border px-3 py-2.5 ${proximityRowClass(
        guess.proximity,
        guess.exact
      )}`}
      style={{ animationDelay: `${index * 40}ms` }}
    >
      <div className="min-w-0 flex-1">
        <p className="truncate font-semibold text-white">{guess.clubName}</p>
        <p className="text-xs opacity-80">
          {guess.exact
            ? "Correct club"
            : guess.distanceKm === 0
              ? "Same stadium"
              : `${guess.distanceKm.toLocaleString()} km away`}
        </p>
      </div>
      <div className="flex w-24 flex-col items-end gap-1">
        <div className="flex items-center gap-1.5">
          <span className="text-lg leading-none" aria-hidden>
            {guess.bearing}
          </span>
          <span className="font-display text-lg tracking-wide">{guess.proximity}%</span>
        </div>
        <div className="h-1.5 w-full overflow-hidden rounded-full bg-black/30">
          <div
            className={`h-full rounded-full transition-all duration-700 ${proximityBarClass(
              guess.proximity,
              guess.exact
            )}`}
            style={{ width: `${guess.proximity}%` }}
          />
        </div>
      </div>
    </div>
  );
}

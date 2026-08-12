"use client";

import { cellKey } from "@/lib/squad-grid/match";
import type { DailyPersist, FilledCell, GridPuzzle } from "@/lib/squad-grid/types";

export type GridBoardProps = {
  puzzle: GridPuzzle;
  filled: DailyPersist["filled"];
  selected: { row: number; col: number } | null;
  status: DailyPersist["status"];
  onSelect: (row: number, col: number) => void;
};

function CellView({
  filled,
  selected,
  playing,
  onSelect,
}: {
  filled: FilledCell | undefined;
  selected: boolean;
  playing: boolean;
  onSelect: () => void;
}) {
  const isFilled = Boolean(filled);
  return (
    <button
      type="button"
      disabled={!playing || isFilled}
      onClick={onSelect}
      className={`flex aspect-square min-h-[4.25rem] w-full items-center justify-center rounded-xl border px-1 text-center text-xs font-semibold leading-tight transition sm:text-sm ${
        isFilled
          ? "border-emerald-400/50 bg-emerald-500/25 text-emerald-100"
          : selected
            ? "border-gold/60 bg-gold/15 text-white ring-2 ring-gold/40"
            : "border-white/15 bg-black/25 text-white/35 hover:border-white/30 hover:bg-white/5"
      }`}
    >
      {filled ? filled.displayName : playing ? "" : "—"}
    </button>
  );
}

export function GridBoard({
  puzzle,
  filled,
  selected,
  status,
  onSelect,
}: GridBoardProps) {
  const playing = status === "playing";

  return (
    <div className="w-full overflow-x-auto">
      <div
        className="mx-auto grid min-w-[300px] gap-1.5 sm:gap-2"
        style={{ gridTemplateColumns: "minmax(4.5rem, 5.5rem) repeat(3, minmax(0, 1fr))" }}
      >
        <div aria-hidden className="rounded-xl bg-transparent" />
        {puzzle.cols.map((col) => (
          <div
            key={col.id}
            title={col.label}
            className="flex items-end justify-center px-1 pb-1 text-center text-[11px] font-semibold leading-tight text-gold/90 sm:text-xs"
          >
            <span className="line-clamp-2">{col.label}</span>
          </div>
        ))}

        {puzzle.rows.map((row, rowIndex) => (
          <div key={row.id} className="contents">
            <div
              title={row.label}
              className="flex items-center justify-end pr-1 text-right text-[11px] font-semibold leading-tight text-pitch-light sm:text-xs"
            >
              <span className="line-clamp-3">{row.label}</span>
            </div>
            {puzzle.cols.map((_, colIndex) => {
              const key = cellKey(rowIndex, colIndex);
              const isSelected =
                selected?.row === rowIndex && selected?.col === colIndex;
              return (
                <CellView
                  key={key}
                  filled={filled[key]}
                  selected={isSelected}
                  playing={playing}
                  onSelect={() => onSelect(rowIndex, colIndex)}
                />
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
}

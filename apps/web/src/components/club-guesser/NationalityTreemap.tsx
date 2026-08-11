"use client";

import { useMemo } from "react";
import { Flag, type FlagSize } from "@/lib/daily/flag";
import type { NationalitySlice } from "@/lib/club-guesser/types";

interface Cell {
  x: number;
  y: number;
  w: number;
  h: number;
  item: NationalitySlice;
}

function aspectRatio(a: number, b: number): number {
  if (a <= 0 || b <= 0) return Infinity;
  return Math.max(a / b, b / a);
}

function layoutTreemap(items: NationalitySlice[]): Cell[] {
  const total = items.reduce((sum, item) => sum + item.percentage, 0) || 1;
  const sorted = [...items].sort((a, b) => b.percentage - a.percentage);
  const weights = sorted.map((item) => item.percentage / total);
  const cells: Cell[] = [];

  function split(
    start: number,
    end: number,
    x: number,
    y: number,
    w: number,
    h: number
  ): void {
    if (start >= end) return;
    if (end - start === 1) {
      cells.push({ x, y, w, h, item: sorted[start] });
      return;
    }

    const groupSum = weights.slice(start, end).reduce((s, n) => s + n, 0);
    let bestSplit = start + 1;
    let bestScore = Infinity;

    for (let i = start + 1; i < end; i++) {
      const leftShare = weights.slice(start, i).reduce((s, n) => s + n, 0) / groupSum;
      const horizontal = w >= h;
      const score = Math.max(
        aspectRatio(horizontal ? leftShare * w : w, horizontal ? h : leftShare * h),
        aspectRatio(horizontal ? (1 - leftShare) * w : w, horizontal ? h : (1 - leftShare) * h)
      );
      if (score < bestScore) {
        bestScore = score;
        bestSplit = i;
      }
    }

    const leftShare = weights.slice(start, bestSplit).reduce((s, n) => s + n, 0) / groupSum;
    if (w >= h) {
      split(start, bestSplit, x, y, w * leftShare, h);
      split(bestSplit, end, x + w * leftShare, y, w * (1 - leftShare), h);
    } else {
      split(start, bestSplit, x, y, w, h * leftShare);
      split(bestSplit, end, x, y + h * leftShare, w, h * (1 - leftShare));
    }
  }

  split(0, sorted.length, 0, 0, 1, 1);
  return cells;
}

function labelStyle(w: number, h: number): {
  showFlag: boolean;
  showPct: boolean;
  flagSize: FlagSize;
  nameClass: string;
  pctClass: string;
} {
  const minSide = Math.min(w, h);
  const area = w * h;
  if (area < 0.02 || minSide < 0.08) {
    return {
      showFlag: false,
      showPct: area >= 0.012,
      flagSize: "sm",
      nameClass: "text-[8px] leading-[1.05]",
      pctClass: "text-[9px]",
    };
  }
  if (area < 0.045 || minSide < 0.14) {
    return {
      showFlag: true,
      showPct: true,
      flagSize: "sm",
      nameClass: "text-[9px] leading-[1.1]",
      pctClass: "text-[10px]",
    };
  }
  if (area < 0.09) {
    return {
      showFlag: true,
      showPct: true,
      flagSize: "md",
      nameClass: "text-[10px] leading-tight sm:text-[11px]",
      pctClass: "text-xs sm:text-sm",
    };
  }
  return {
    showFlag: true,
    showPct: true,
    flagSize: "lg",
    nameClass: "text-[11px] leading-tight sm:text-xs",
    pctClass: "text-sm sm:text-base",
  };
}

export function NationalityTreemap({
  nationalities,
  revealed = true,
}: {
  nationalities: NationalitySlice[];
  revealed?: boolean;
}) {
  const cells = useMemo(() => layoutTreemap(nationalities), [nationalities]);

  return (
    <div
      className="relative w-full overflow-hidden rounded-2xl border border-white/15 shadow-[0_12px_40px_rgba(0,0,0,0.35)]"
      style={{ aspectRatio: "1.15 / 1" }}
      aria-label="Squad nationality breakdown"
    >
      {cells.map((cell, index) => {
        const labels = labelStyle(cell.w, cell.h);
        return (
          <div
            key={cell.item.country}
            className="absolute overflow-hidden transition-[opacity,transform] duration-500 ease-out"
            title={`${cell.item.country} · ${cell.item.percentage}%`}
            style={{
              left: `${cell.x * 100}%`,
              top: `${cell.y * 100}%`,
              width: `${cell.w * 100}%`,
              height: `${cell.h * 100}%`,
              background: `linear-gradient(145deg, ${cell.item.color}ee, ${cell.item.color}aa)`,
              opacity: revealed ? 1 : 0,
              transform: revealed ? "scale(1)" : "scale(0.92)",
              transitionDelay: `${index * 45}ms`,
              border: "1px solid rgba(0,0,0,0.28)",
            }}
          >
            <div className="flex h-full flex-col items-center justify-center gap-0.5 px-1 py-0.5 text-center text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.8)]">
              {labels.showFlag && (
                <Flag country={cell.item.country} emoji={cell.item.flag} size={labels.flagSize} />
              )}
              {labels.showPct && (
                <span className={`font-display leading-none tracking-wide ${labels.pctClass}`}>
                  {cell.item.percentage}%
                </span>
              )}
              <span
                className={`max-w-full px-0.5 font-semibold hyphens-auto [overflow-wrap:anywhere] ${labels.nameClass}`}
              >
                {cell.item.country}
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
}

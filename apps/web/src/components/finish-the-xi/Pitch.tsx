"use client";

import { CountryFlag } from "@/lib/daily/flag";
import type { GameStatus, Lineup, Player } from "@/lib/finish-the-xi/types";

export type PitchProps = {
  lineup: Lineup;
  filledIds: string[];
  selectedId: string | null;
  status: GameStatus;
  onSelect: (playerId: string) => void;
};

export function Pitch({
  lineup,
  filledIds,
  selectedId,
  status,
  onSelect,
}: PitchProps) {
  return (
    <div
      className="relative w-full overflow-hidden rounded-2xl border border-white/15 shadow-[0_12px_40px_rgba(0,0,0,0.35)]"
      style={{
        aspectRatio: "0.72 / 1",
        background: `
          linear-gradient(180deg, rgba(0,0,0,0.15), transparent 30%),
          repeating-linear-gradient(
            0deg,
            #1f7a4a 0 12.5%,
            #1a6b40 12.5% 25%
          )
        `,
      }}
    >
      <div className="pointer-events-none absolute inset-[4%] rounded-sm border border-white/25">
        <div className="absolute left-1/2 top-0 h-[18%] w-[40%] -translate-x-1/2 border border-t-0 border-white/25" />
        <div className="absolute bottom-0 left-1/2 h-[18%] w-[40%] -translate-x-1/2 border border-b-0 border-white/25" />
        <div className="absolute left-1/2 top-1/2 h-16 w-16 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/25" />
        <div className="absolute left-0 right-0 top-1/2 h-px bg-white/25" />
      </div>
      <p className="absolute left-1/2 top-2 z-10 -translate-x-1/2 rounded-full bg-black/35 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-white/70">
        {lineup.formation}
      </p>
      {lineup.players.map((player) => (
        <PlayerSlot
          key={player.id}
          player={player}
          filled={filledIds.includes(player.id)}
          revealed={lineup.revealedIds.includes(player.id)}
          selected={selectedId === player.id}
          showAnswer={status !== "playing"}
          disabled={status !== "playing"}
          teamColor={lineup.primary}
          onSelect={() => onSelect(player.id)}
        />
      ))}
    </div>
  );
}

type PlayerSlotProps = {
  player: Player;
  filled: boolean;
  revealed: boolean;
  selected: boolean;
  showAnswer: boolean;
  disabled: boolean;
  teamColor: string;
  onSelect: () => void;
};

function PlayerSlot({
  player,
  filled,
  revealed,
  selected,
  showAnswer,
  disabled,
  teamColor,
  onSelect,
}: PlayerSlotProps) {
  const known = filled || revealed;
  const showName = known || showAnswer;
  const empty = !known && !showAnswer;

  return (
    <button
      type="button"
      disabled={disabled || known}
      onClick={onSelect}
      className={`absolute z-20 w-[22%] -translate-x-1/2 -translate-y-1/2 transition ${
        selected ? "scale-110" : ""
      } ${empty && !disabled ? "cursor-pointer hover:scale-105" : "cursor-default"}`}
      style={{
        left: `${player.x}%`,
        top: `${100 - player.y}%`,
      }}
      aria-label={
        showName
          ? player.name
          : `Empty slot, shirt ${player.shirt}, ${player.nationality}`
      }
    >
      <div
        className={`rounded-xl border px-1 py-1.5 text-center shadow-lg backdrop-blur-sm ${
          selected
            ? "border-gold bg-gold/20"
            : known
              ? "border-white/30 bg-black/45"
              : showAnswer
                ? "border-red-400/50 bg-red-950/50"
                : "border-white/40 bg-black/40 border-dashed"
        }`}
        style={
          known
            ? {
                boxShadow: `0 0 0 1px ${teamColor}55, 0 8px 20px rgba(0,0,0,0.35)`,
              }
            : undefined
        }
      >
        <div className="mb-0.5 flex items-center justify-center gap-1">
          <span
            className="font-display text-sm leading-none tracking-wide"
            style={{ color: known ? "#ffd166" : "#fff" }}
          >
            {player.shirt}
          </span>
          <CountryFlag country={player.nationality} size="sm" />
        </div>
        {showName ? (
          <p className="truncate text-[10px] font-semibold leading-tight text-white sm:text-[11px]">
            {player.name.split(" ").slice(-1)[0]}
          </p>
        ) : (
          <p className="text-[9px] font-medium uppercase tracking-wide text-white/55">
            ?
          </p>
        )}
      </div>
    </button>
  );
}

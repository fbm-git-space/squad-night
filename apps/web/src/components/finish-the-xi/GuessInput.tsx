"use client";

import { useEffect, useId, useRef, useState } from "react";
import { LINEUPS } from "@/lib/finish-the-xi/lineups";
import { normalize, scoreMatch } from "@/lib/finish-the-xi/match";
import type { SuggestPlayer } from "@/lib/finish-the-xi/types";

function allSuggestPlayers(): SuggestPlayer[] {
  const map = new Map<string, SuggestPlayer>();
  for (const lineup of LINEUPS) {
    for (const player of lineup.players) {
      const key = normalize(player.name);
      const existing = map.get(key);
      if (existing) {
        existing.aliases = Array.from(
          new Set([...existing.aliases, ...player.aliases, player.name]),
        );
      } else {
        map.set(key, {
          name: player.name,
          aliases: [...player.aliases, player.name],
          nationality: player.nationality,
        });
      }
    }
  }
  return Array.from(map.values()).sort((a, b) => a.name.localeCompare(b.name));
}

const ALL_PLAYERS = allSuggestPlayers();

function suggest(query: string, limit = 8): SuggestPlayer[] {
  return ALL_PLAYERS.map((player) => ({ player, score: scoreMatch(player, query) }))
    .filter((row) => row.score > 0)
    .sort(
      (a, b) =>
        b.score - a.score || a.player.name.localeCompare(b.player.name),
    )
    .slice(0, limit)
    .map((row) => row.player);
}

export type GuessInputProps = {
  disabled?: boolean;
  placeholder?: string;
  onGuess: (guess: string) => void;
};

export function GuessInput({
  disabled,
  placeholder = "Guess a player…",
  onGuess,
}: GuessInputProps) {
  const listId = useId();
  const [value, setValue] = useState("");
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const rootRef = useRef<HTMLDivElement>(null);
  const matches = suggest(value);

  function commit(guess: string) {
    onGuess(guess);
    setValue("");
    setOpen(false);
  }

  useEffect(() => {
    setActive(0);
  }, [value]);

  useEffect(() => {
    function onPointerDown(event: MouseEvent) {
      if (!rootRef.current?.contains(event.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", onPointerDown);
    return () => document.removeEventListener("mousedown", onPointerDown);
  }, []);

  return (
    <div ref={rootRef} className="relative">
      <form
        onSubmit={(event) => {
          event.preventDefault();
          if (disabled) return;
          const pick = matches[active] ?? matches[0];
          if (pick) {
            commit(pick.name);
          } else if (value.trim()) {
            commit(value.trim());
          }
        }}
        className="flex gap-2"
      >
        <input
          className="input-field"
          placeholder={placeholder}
          value={value}
          disabled={disabled}
          autoComplete="off"
          role="combobox"
          aria-expanded={open && matches.length > 0}
          aria-controls={listId}
          onChange={(event) => {
            setValue(event.target.value);
            setOpen(true);
          }}
          onFocus={() => setOpen(true)}
          onKeyDown={(event) => {
            if (!open || matches.length === 0) return;
            if (event.key === "ArrowDown") {
              event.preventDefault();
              setActive((i) => (i + 1) % matches.length);
            } else if (event.key === "ArrowUp") {
              event.preventDefault();
              setActive((i) => (i - 1 + matches.length) % matches.length);
            } else if (event.key === "Escape") {
              setOpen(false);
            }
          }}
        />
        <button
          type="submit"
          className="btn-primary shrink-0 disabled:opacity-40"
          disabled={disabled || !value.trim()}
        >
          Guess
        </button>
      </form>
      {open && matches.length > 0 && !disabled && (
        <ul
          id={listId}
          role="listbox"
          className="absolute z-30 mt-2 max-h-56 w-full overflow-auto rounded-xl border border-white/15 bg-[#0a2a1a]/95 shadow-xl backdrop-blur-md"
        >
          {matches.map((player, index) => (
            <li role="option" aria-selected={index === active} key={player.name}>
              <button
                type="button"
                className={`flex w-full items-center justify-between px-3 py-2.5 text-left text-sm transition-colors ${
                  index === active
                    ? "bg-pitch-light/30 text-white"
                    : "text-white/85 hover:bg-white/10"
                }`}
                onMouseEnter={() => setActive(index)}
                onClick={() => commit(player.name)}
              >
                <span className="font-medium">{player.name}</span>
                <span className="text-xs text-white/45">{player.nationality}</span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

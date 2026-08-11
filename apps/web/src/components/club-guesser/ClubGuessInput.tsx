"use client";

import { useEffect, useId, useRef, useState } from "react";
import { CLUBS } from "@/lib/club-guesser/clubs";
import type { Club } from "@/lib/club-guesser/types";

function normalize(value: string): string {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9\s&]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function searchClubs(query: string, limit = 8): Club[] {
  const needle = normalize(query);
  if (!needle || needle.length < 1) return [];

  return CLUBS.map((club) => {
    const name = normalize(club.name);
    const aliases = club.aliases.map(normalize);
    let score = 0;
    if (name === needle) score = 100;
    else if (aliases.includes(needle)) score = 95;
    else if (name.startsWith(needle)) score = 80;
    else if (aliases.some((a) => a.startsWith(needle))) score = 70;
    else if (name.includes(needle)) score = 50;
    else if (aliases.some((a) => a.includes(needle))) score = 40;
    else if (normalize(club.city).startsWith(needle)) score = 30;
    return { club, score };
  })
    .filter((row) => row.score > 0)
    .sort((a, b) => b.score - a.score || a.club.name.localeCompare(b.club.name))
    .slice(0, limit)
    .map((row) => row.club);
}

export function ClubGuessInput({
  disabled,
  excludeIds,
  onGuess,
}: {
  disabled: boolean;
  excludeIds: string[];
  onGuess: (club: Club) => void;
}) {
  const listId = useId();
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const rootRef = useRef<HTMLDivElement>(null);

  const matches = searchClubs(query).filter((club) => !excludeIds.includes(club.id));

  function submitClub(club: Club) {
    onGuess(club);
    setQuery("");
    setOpen(false);
  }

  useEffect(() => {
    setActive(0);
  }, [query]);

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
          const chosen = matches[active] ?? matches[0];
          if (chosen) submitClub(chosen);
        }}
        className="flex gap-2"
      >
        <input
          className="input-field"
          placeholder="Guess a club…"
          value={query}
          disabled={disabled}
          autoComplete="off"
          role="combobox"
          aria-expanded={open && matches.length > 0}
          aria-controls={listId}
          aria-autocomplete="list"
          onChange={(event) => {
            setQuery(event.target.value);
            setOpen(true);
          }}
          onFocus={() => setOpen(true)}
          onKeyDown={(event) => {
            if (!open || matches.length === 0) return;
            if (event.key === "ArrowDown") {
              event.preventDefault();
              setActive((index) => (index + 1) % matches.length);
            } else if (event.key === "ArrowUp") {
              event.preventDefault();
              setActive((index) => (index - 1 + matches.length) % matches.length);
            } else if (event.key === "Escape") {
              setOpen(false);
            }
          }}
        />
        <button
          type="submit"
          className="btn-primary shrink-0 disabled:opacity-40"
          disabled={disabled || !query.trim()}
        >
          Guess
        </button>
      </form>

      {open && matches.length > 0 && !disabled && (
        <ul
          id={listId}
          role="listbox"
          className="absolute z-20 mt-2 max-h-56 w-full overflow-auto rounded-xl border border-white/15 bg-[#0a2a1a]/95 shadow-xl backdrop-blur-md"
        >
          {matches.map((club, index) => (
            <li role="option" aria-selected={index === active} key={club.id}>
              <button
                type="button"
                className={`flex w-full items-center justify-between px-3 py-2.5 text-left text-sm transition-colors ${
                  index === active
                    ? "bg-pitch-light/30 text-white"
                    : "text-white/85 hover:bg-white/10"
                }`}
                onMouseEnter={() => setActive(index)}
                onClick={() => submitClub(club)}
              >
                <span className="font-medium">{club.name}</span>
                <span className="text-xs text-white/45">
                  {club.city}, {club.country}
                </span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

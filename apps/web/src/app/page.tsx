"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { generateRoomCode } from "@party/shared";
import { NAME_STORAGE_KEY } from "@/hooks/useRoom";

type HomeMode = "pick" | "party";

export default function HomePage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [joinCode, setJoinCode] = useState("");
  const [mode, setMode] = useState<HomeMode>("pick");

  useEffect(() => {
    setName(localStorage.getItem(NAME_STORAGE_KEY) ?? "");
  }, []);

  function createRoom() {
    const trimmed = name.trim();
    if (!trimmed) return;
    localStorage.setItem(NAME_STORAGE_KEY, trimmed);
    const code = generateRoomCode();
    router.push(`/room/${code.toUpperCase()}?name=${encodeURIComponent(trimmed)}&host=1`);
  }

  function joinRoom(event: React.FormEvent) {
    event.preventDefault();
    const code = joinCode.trim().toUpperCase();
    if (code.length !== 6) return;
    const trimmed = name.trim();
    if (!trimmed) return;
    localStorage.setItem(NAME_STORAGE_KEY, trimmed);
    router.push(`/room/${code}?name=${encodeURIComponent(trimmed)}`);
  }

  return (
    <main className="relative min-h-dvh overflow-hidden">
      <div
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            "radial-gradient(ellipse 80% 50% at 50% -10%, rgba(45,143,94,0.45), transparent), radial-gradient(circle at 85% 70%, rgba(255,209,102,0.08), transparent 40%)",
        }}
      />
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(-12deg, transparent, transparent 12px, rgba(255,255,255,0.04) 12px, rgba(255,255,255,0.04) 13px)",
        }}
      />

      <div className="relative mx-auto flex min-h-dvh w-full max-w-lg flex-col items-center justify-center px-6 py-12">
        <div className="home-hero mb-10 w-full space-y-3 text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-pitch-light">
            Football games
          </p>
          <h1 className="font-display text-6xl tracking-wide text-gold md:text-7xl">SQUAD NIGHT</h1>
          <p className="text-lg text-white/70">Party rooms and daily puzzles — pick your game.</p>
        </div>

        {mode === "pick" ? (
          <div className="home-modes w-full space-y-3">
            <button
              type="button"
              className="mode-tile group w-full text-left"
              onClick={() => setMode("party")}
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="font-display text-3xl tracking-wide text-white transition group-hover:text-gold">
                    Touchline Clues
                  </p>
                  <p className="mt-1 text-sm text-white/55">
                    Party · 2–8 players · word guessing on the pitch
                  </p>
                </div>
                <span className="mt-1 text-white/30 transition group-hover:translate-x-0.5 group-hover:text-gold">
                  →
                </span>
              </div>
            </button>

            <Link href="/club-guesser" className="mode-tile group block w-full text-left">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="font-display text-3xl tracking-wide text-white transition group-hover:text-gold">
                    Club Guesser
                  </p>
                  <p className="mt-1 text-sm text-white/55">
                    Solo · daily · guess the club from squad nationalities
                  </p>
                </div>
                <span className="mt-1 text-white/30 transition group-hover:translate-x-0.5 group-hover:text-gold">
                  →
                </span>
              </div>
            </Link>

            <Link href="/finish-the-xi" className="mode-tile group block w-full text-left">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="font-display text-3xl tracking-wide text-white transition group-hover:text-gold">
                    Finish the XI
                  </p>
                  <p className="mt-1 text-sm text-white/55">
                    Solo · daily · complete an iconic starting lineup
                  </p>
                </div>
                <span className="mt-1 text-white/30 transition group-hover:translate-x-0.5 group-hover:text-gold">
                  →
                </span>
              </div>
            </Link>

            <Link href="/squad-grid" className="mode-tile group block w-full text-left">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="font-display text-3xl tracking-wide text-white transition group-hover:text-gold">
                    Squad Grid
                  </p>
                  <p className="mt-1 text-sm text-white/55">
                    Solo · daily · match players to row × column clues
                  </p>
                </div>
                <span className="mt-1 text-white/30 transition group-hover:translate-x-0.5 group-hover:text-gold">
                  →
                </span>
              </div>
            </Link>
          </div>
        ) : (
          <div className="home-modes card-surface w-full space-y-4 p-6 text-left">
            <button
              type="button"
              className="text-sm text-white/50 transition hover:text-white/80"
              onClick={() => setMode("pick")}
            >
              ← All games
            </button>

            <div>
              <p className="font-display text-3xl tracking-wide text-gold">Touchline Clues</p>
              <p className="text-sm text-white/55">Create a room or join with a code.</p>
            </div>

            <label className="block space-y-2">
              <span className="text-sm text-white/60">Your name</span>
              <input
                className="input-field"
                placeholder="e.g. SalahFan99"
                value={name}
                onChange={(event) => setName(event.target.value)}
                maxLength={20}
              />
            </label>

            <button
              className="btn-primary w-full disabled:opacity-40"
              disabled={!name.trim()}
              onClick={createRoom}
            >
              Create Room
            </button>

            <div className="flex items-center gap-3 text-sm text-white/40">
              <div className="h-px flex-1 bg-white/10" />
              or join one
              <div className="h-px flex-1 bg-white/10" />
            </div>

            <form onSubmit={joinRoom} className="flex gap-2">
              <input
                className="input-field flex-1 text-center font-mono uppercase tracking-widest"
                placeholder="ABC123"
                value={joinCode}
                onChange={(event) => setJoinCode(event.target.value.toUpperCase().slice(0, 6))}
                maxLength={6}
              />
              <button
                type="submit"
                className="btn-secondary shrink-0"
                disabled={joinCode.length !== 6 || !name.trim()}
              >
                Join
              </button>
            </form>
          </div>
        )}
      </div>
    </main>
  );
}

import type { Club, ClubGuess, ProximityBand } from "./types";

const BEARINGS = ["⬆️", "↗️", "➡️", "↘️", "⬇️", "↙️", "⬅️", "↖️"] as const;

export function proximityBand(proximity: number): ProximityBand {
  if (proximity >= 90) return "green";
  if (proximity >= 70) return "amber";
  return "red";
}

export function proximityEmoji(proximity: number, exact: boolean): string {
  if (exact) return "🟩";
  const band = proximityBand(proximity);
  if (band === "green") return "🟩";
  if (band === "amber") return "🟨";
  return "🟥";
}

export function proximityRowClass(proximity: number, exact: boolean): string {
  if (exact) return "bg-emerald-500/25 border-emerald-400/50 text-emerald-100";
  const band = proximityBand(proximity);
  if (band === "green") return "bg-emerald-500/20 border-emerald-400/40 text-emerald-100";
  if (band === "amber") return "bg-amber-500/20 border-amber-400/40 text-amber-100";
  return "bg-red-500/15 border-red-400/35 text-red-100";
}

export function proximityBarClass(proximity: number, exact: boolean): string {
  if (exact || proximityBand(proximity) === "green") return "bg-emerald-400";
  if (proximityBand(proximity) === "amber") return "bg-amber-400";
  return "bg-red-400";
}

/** Haversine distance in km (rounded), matching production. */
export function distanceKm(lat1: number, lng1: number, lat2: number, lng2: number): number {
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLng = ((lng2 - lng1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLng / 2) *
      Math.sin(dLng / 2);
  return Math.round(Math.atan2(Math.sqrt(a), Math.sqrt(1 - a)) * 2 * 6371);
}

export function bearingEmoji(lat1: number, lng1: number, lat2: number, lng2: number): string {
  const dLng = ((lng2 - lng1) * Math.PI) / 180;
  const y = Math.sin(dLng) * Math.cos((lat2 * Math.PI) / 180);
  const x =
    Math.cos((lat1 * Math.PI) / 180) * Math.sin((lat2 * Math.PI) / 180) -
    Math.sin((lat1 * Math.PI) / 180) * Math.cos((lat2 * Math.PI) / 180) * Math.cos(dLng);
  const degrees = ((Math.atan2(y, x) * 180) / Math.PI + 360) % 360;
  return BEARINGS[Math.round(degrees / 45) % 8];
}

export function proximityFromDistance(distance: number, exact: boolean): number {
  if (exact) return 100;
  return Math.max(0, Math.min(100, Math.round(100 - (distance / 20000) * 100)));
}

export function evaluateGuess(guessed: Club, answer: Club): ClubGuess {
  const exact = guessed.id === answer.id;
  const km = exact ? 0 : distanceKm(guessed.lat, guessed.lng, answer.lat, answer.lng);
  const bearing = exact ? "✅" : km === 0 ? "🏟️" : bearingEmoji(guessed.lat, guessed.lng, answer.lat, answer.lng);
  return {
    clubId: guessed.id,
    clubName: guessed.name,
    distanceKm: km,
    bearing,
    proximity: proximityFromDistance(km, exact),
    exact,
  };
}

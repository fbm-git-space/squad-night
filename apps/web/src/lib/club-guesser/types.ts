export interface NationalitySlice {
  country: string;
  flag: string;
  percentage: number;
  color: string;
}

export interface Club {
  id: string;
  name: string;
  aliases: string[];
  city: string;
  country: string;
  lat: number;
  lng: number;
  primary: string;
  secondary: string;
  text: string;
  nationalities: NationalitySlice[];
}

export interface ClubGuess {
  clubId: string;
  clubName: string;
  distanceKm: number;
  bearing: string;
  proximity: number;
  exact: boolean;
}

export type DailyStatus = "playing" | "won" | "lost";

export interface ClubDailyState {
  date: string;
  clubId: string;
  guesses: ClubGuess[];
  status: DailyStatus;
}

export interface ClubGuesserStats {
  played: number;
  won: number;
  currentStreak: number;
  maxStreak: number;
  guessDistribution: [number, number, number, number, number, number];
  lastPlayedDate: string | null;
}

export type ProximityBand = "green" | "amber" | "red";

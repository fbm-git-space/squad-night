"use client";

import { useState } from "react";

const COUNTRY_CODES: Record<string, string> = {
  Albania: "al",
  Algeria: "dz",
  Argentina: "ar",
  Armenia: "am",
  Australia: "au",
  Austria: "at",
  Belgium: "be",
  Bosnia: "ba",
  Brazil: "br",
  Cameroon: "cm",
  Canada: "ca",
  Chile: "cl",
  Colombia: "co",
  Croatia: "hr",
  Czechia: "cz",
  Denmark: "dk",
  Ecuador: "ec",
  Egypt: "eg",
  England: "gb-eng",
  Finland: "fi",
  France: "fr",
  Gabon: "ga",
  Georgia: "ge",
  Germany: "de",
  Ghana: "gh",
  Greece: "gr",
  Guinea: "gn",
  Hungary: "hu",
  Iran: "ir",
  Ireland: "ie",
  Italy: "it",
  "Ivory Coast": "ci",
  Jamaica: "jm",
  Japan: "jp",
  Korea: "kr",
  Mali: "ml",
  Mexico: "mx",
  Morocco: "ma",
  Netherlands: "nl",
  Nigeria: "ng",
  "North Macedonia": "mk",
  "Northern Ireland": "gb-nir",
  Norway: "no",
  Poland: "pl",
  Portugal: "pt",
  Russia: "ru",
  Scotland: "gb-sct",
  Senegal: "sn",
  Serbia: "rs",
  Slovenia: "si",
  "South Africa": "za",
  "South Korea": "kr",
  Spain: "es",
  Sweden: "se",
  Switzerland: "ch",
  "Trinidad and Tobago": "tt",
  Turkey: "tr",
  USA: "us",
  Ukraine: "ua",
  Uruguay: "uy",
  Wales: "gb-wls",
  Zambia: "zm",
};

const SIZES = {
  sm: { px: 14, img: 40, className: "h-3.5 w-[21px]" },
  md: { px: 18, img: 80, className: "h-[18px] w-[27px]" },
  lg: { px: 22, img: 80, className: "h-[22px] w-[33px]" },
} as const;

export type FlagSize = keyof typeof SIZES;

function flagUrl(country: string, width = 80): string | null {
  const code = COUNTRY_CODES[country] ?? null;
  if (!code) return null;
  return `https://flagcdn.com/w${width}/${code}.png`;
}

export type CountryFlagProps = {
  country: string;
  emoji?: string;
  size?: FlagSize;
  className?: string;
};

export function Flag({
  country,
  emoji,
  size = "md",
  className = "",
}: CountryFlagProps) {
  const [failed, setFailed] = useState(false);
  const dims = SIZES[size];
  const src = flagUrl(country, dims.img);

  if (!src || failed) {
    return (
      <span
        className={`inline-flex items-center justify-center leading-none ${className}`}
        style={{ fontSize: dims.px }}
        aria-hidden
      >
        {emoji || "🏳️"}
      </span>
    );
  }

  return (
    <img
      src={src}
      alt=""
      width={dims.px * 1.5}
      height={dims.px}
      loading="lazy"
      decoding="async"
      className={`inline-block rounded-[2px] object-cover shadow-[0_1px_2px_rgba(0,0,0,0.45)] ${dims.className} ${className}`}
      onError={() => setFailed(true)}
    />
  );
}

/** Finish the XI / decompile name. */
export const CountryFlag = Flag;

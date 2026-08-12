/** Shared share-text helpers for daily puzzles. */

export function siteOrigin(): string {
  if (typeof window !== "undefined" && window.location?.origin) {
    return window.location.origin;
  }
  return process.env.NEXT_PUBLIC_SITE_URL ?? "https://web-six-zeta-52.vercel.app";
}

/** Brand + deep link footer so shares pull friends into the right game. */
export function shareFooter(path: string): string {
  const clean = path.startsWith("/") ? path : `/${path}`;
  return `${siteOrigin()}${clean}\n⚽ Squad Night`;
}

export function formatShare(lines: string[], path: string): string {
  return `${lines.join("\n").replace(/\n{3,}/g, "\n\n").trimEnd()}\n\n${shareFooter(path)}`;
}

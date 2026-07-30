"use client";

/**
 * The three text-appear animations, and the store that decides which is live.
 *
 * All three run on a ScrollTrigger and only ever play once. None of them are
 * used in the hero — that opening is the intro cover's job — they start at the
 * first section under it.
 */

export type RevealId = "lines" | "words" | "letters";

export const REVEALS: { id: RevealId; name: string; note: string }[] = [
  {
    id: "lines",
    name: "Řádky",
    note: "Řádky vyjíždějí zpod masky, jeden po druhém",
  },
  {
    id: "words",
    name: "Slova",
    note: "Slova naskakují po sobě, s lehkým nadhozem",
  },
  {
    id: "letters",
    name: "Písmena",
    note: "Písmena se sypou rychle za sebou",
  },
];

export const DEFAULT_REVEAL: RevealId = "lines";
export const REVEAL_KEY = "casaborzoi:reveal";

export function revealById(id: string | null | undefined): RevealId {
  return REVEALS.some((r) => r.id === id) ? (id as RevealId) : DEFAULT_REVEAL;
}

const listeners = new Set<() => void>();

export function subscribeReveal(onChange: () => void) {
  listeners.add(onChange);
  window.addEventListener("storage", onChange);
  return () => {
    listeners.delete(onChange);
    window.removeEventListener("storage", onChange);
  };
}

export function getRevealSnapshot(): RevealId {
  return revealById(window.localStorage.getItem(REVEAL_KEY));
}

export function getRevealServerSnapshot(): RevealId {
  return DEFAULT_REVEAL;
}

/**
 * Switching type re-runs every reveal on the page from the top, so the choice
 * can actually be compared without hunting for un-scrolled sections.
 */
export function setReveal(id: RevealId) {
  window.localStorage.setItem(REVEAL_KEY, id);
  for (const l of listeners) l();
}

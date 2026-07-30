"use client";

import { useState, useSyncExternalStore } from "react";
import {
  REVEALS,
  getRevealServerSnapshot,
  getRevealSnapshot,
  revealById,
  setReveal,
  subscribeReveal,
} from "@/lib/reveals";

/**
 * Picks which of the three text-appear animations is live. Switching re-runs
 * every reveal currently on screen, so they can be compared directly instead of
 * having to scroll back up.
 *
 * Review chrome, not part of the design — drop this component when a style is
 * chosen and set DEFAULT_REVEAL in src/lib/reveals.ts.
 */
export function RevealMenu() {
  const [open, setOpen] = useState(false);
  const active = useSyncExternalStore(
    subscribeReveal,
    getRevealSnapshot,
    getRevealServerSnapshot,
  );

  return (
    <div className="fixed bottom-4 left-4 z-50 flex flex-col items-start gap-2">
      {open ? (
        <div
          className="w-[min(20rem,calc(100vw-2rem))] border-2 border-cream/35 bg-ink text-cream shadow-[6px_6px_0_rgba(0,0,0,0.3)]"
          role="group"
          aria-label="Animace textu"
        >
          <p className="t-label border-b-2 border-inherit px-4 py-2.5 text-[11px]">
            Nábeh textu
          </p>
          <ul className="divide-y divide-cream/15">
            {REVEALS.map((r) => {
              const on = r.id === active;
              return (
                <li key={r.id}>
                  <button
                    type="button"
                    onClick={() => setReveal(r.id)}
                    aria-pressed={on}
                    className={`flex w-full flex-col items-start gap-1 px-4 py-2.5 text-left transition-colors ${
                      on ? "bg-acid text-ink" : "hover:bg-cream/12"
                    }`}
                  >
                    <span className="t-head text-[1.15rem] leading-none">{r.name}</span>
                    <span
                      className={`t-body text-[11px] leading-[1.3] ${
                        on ? "text-ink/70" : "text-cream/55"
                      }`}
                    >
                      {r.note}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      ) : null}

      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="flex items-center gap-2 border-2 border-ink bg-acid px-3.5 py-2 text-ink shadow-[4px_4px_0_rgba(0,0,0,0.3)] transition-transform active:translate-y-[1px]"
      >
        <span className="t-body text-[1.05rem] font-bold leading-none">↑</span>
        <span className="t-label text-[11px]">
          {REVEALS.find((r) => r.id === revealById(active))?.name}
        </span>
      </button>
    </div>
  );
}

"use client";

import { useRef, useSyncExternalStore } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";
import {
  getRevealServerSnapshot,
  getRevealSnapshot,
  subscribeReveal,
} from "@/lib/reveals";

gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP);

/**
 * Reveals its children as they scroll into view, in whichever of the three
 * styles is currently selected.
 *
 * The text is split with SplitText and put back together on cleanup, so what the
 * page ships is plain readable markup — screen readers and copy-paste see the
 * original text. The hidden state is applied by the animation (gsap.from) rather
 * than by CSS, so if any of this fails to run the content is simply visible
 * instead of stranded at opacity 0.
 *
 * Not used in the hero. These begin at the first section below it.
 */
export function Reveal({
  children,
  className = "",
  /** Seconds to wait after entering, for staggering sibling blocks. */
  delay = 0,
  as: Tag = "div",
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  as?: "div" | "h2" | "h3" | "p" | "li" | "article" | "dd";
}) {
  const root = useRef<HTMLElement | null>(null);
  const mode = useSyncExternalStore(
    subscribeReveal,
    getRevealSnapshot,
    getRevealServerSnapshot,
  );

  useGSAP(
    () => {
      const el = root.current;
      if (!el) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      const html = document.documentElement;
      let observer: MutationObserver | undefined;
      let teardown: (() => void) | undefined;

      const setup = () => {
        // Each mode splits differently. Lines are masked so they can rise out from
        // under their own line box; words and characters must NOT be masked, or
        // the same clipping would cut them off as they move.
        const split =
          mode === "lines"
            ? new SplitText(el, { type: "lines", mask: "lines" })
            : mode === "words"
              ? new SplitText(el, { type: "lines,words" })
              : new SplitText(el, { type: "lines,words,chars" });

        const targets =
          mode === "lines" ? split.lines : mode === "words" ? split.words : split.chars;

        if (!targets.length) {
          split.revert();
          return;
        }

        const vars: gsap.TweenVars =
          mode === "lines"
            ? { yPercent: 115, duration: 0.9, ease: "power3.out", stagger: 0.09 }
            : mode === "words"
              ? { yPercent: 60, opacity: 0, duration: 0.7, ease: "power2.out", stagger: 0.028 }
              : { yPercent: 40, opacity: 0, duration: 0.45, ease: "power2.out", stagger: 0.012 };

        gsap.from(targets, {
          ...vars,
          delay,
          scrollTrigger: { trigger: el, start: "top 88%", once: true },
        });

        return () => split.revert();
      };

      const start = () => {
        teardown = setup();
        ScrollTrigger.refresh();
      };

      if (html.classList.contains("intro")) {
        observer = new MutationObserver(() => {
          if (!html.classList.contains("intro")) {
            observer?.disconnect();
            observer = undefined;
            start();
          }
        });
        observer.observe(html, { attributes: true, attributeFilter: ["class"] });

        return () => {
          observer?.disconnect();
          teardown?.();
        };
      }

      start();

      return () => {
        observer?.disconnect();
        teardown?.();
      };
    },
    { scope: root, dependencies: [mode] },
  );

  const Comp = Tag as React.ElementType;
  return (
    <Comp ref={root} className={className}>
      {children}
    </Comp>
  );
}

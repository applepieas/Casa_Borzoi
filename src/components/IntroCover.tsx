"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { SETTLED_WAVE, WAVE_HEIGHT, WAVE_WIDTH, buildWavePath } from "@/lib/wave";

/**
 * Opening animation — the green field arriving.
 *
 * The page loads fully covered in grass, the field slides down to roughly
 * mid-screen, then travels on to its resting place under the hero. Its top edge
 * stays liquid the whole way and settles into the same torn edge the section
 * carries at rest.
 *
 * How it lands cleanly:
 *   - The cover is a fixed overlay, not the real section — the page underneath
 *     is fully laid out the entire time, so nothing reflows when it leaves.
 *   - Its final Y is measured from the real torn edge (#intro-landing), and its
 *     final path is the same SETTLED_WAVE that edge draws. When the cover hides,
 *     the pixels beneath it are identical.
 *
 * The cover only exists if the inline script in the layout added `.intro` to
 * <html>, which it skips when the visitor prefers reduced motion and undoes
 * after 5s as a failsafe. With JS off it is never shown at all.
 */

const HOLD = 0.18; // beat of full green before anything moves
const DROP_1 = 0.78; // down to mid-screen
const MID_LIFT = 0.4; // draws back up before continuing
const MID_LIFT_PX = 52;
const DROP_2 = 0.82; // down onto the resting line, and that is where it ends
const PEAK_AMP = 9; // wave displacement, in viewBox units
const CALM = DROP_2; // the waves flatten across that final descent

/**
 * Every leg uses sine.inOut and the legs butt straight up against each other.
 *
 * A change of direction has to pass through zero velocity — that is not what
 * makes motion feel rigid. What does is how it gets there: power2 easings brake
 * hard right at the turn, and a pause between legs makes the field visibly stop,
 * wait, and set off again. sine is the gentlest of the standard curves, and with
 * no pause the reversals read as the field gathering rather than halting.
 */
const TURN = "sine.inOut";

/**
 * Nothing in this timeline may travel below the resting line.
 *
 * The real section is already sitting there in the identical green, so the
 * visible top edge is min(coverY, restY): once the cover passes the line it is
 * hidden behind the real section and the edge appears frozen while the cover
 * keeps moving underneath. An earlier version overshot past the line and then
 * climbed back, and that whole span read as a stall. The descent now ends on the
 * line and goes no further.
 */
const TOTAL = HOLD + DROP_1 + MID_LIFT + DROP_2;

export function IntroCover() {
  const root = useRef<HTMLDivElement>(null);
  const pathEl = useRef<SVGPathElement>(null);

  useGSAP(
    () => {
      const el = root.current;
      const path = pathEl.current;
      const html = document.documentElement;
      if (!el || !path) return;

      const failsafe = window as unknown as { __introFailsafe?: number };

      const finish = () => {
        window.clearTimeout(failsafe.__introFailsafe);
        html.classList.remove("intro");
        gsap.set(el, { display: "none" });
      };

      // The script decided not to run the intro (reduced motion), or the
      // failsafe already fired.
      if (!html.classList.contains("intro")) {
        gsap.set(el, { display: "none" });
        return;
      }

      const landing = document.getElementById("intro-landing");
      if (!landing) {
        finish();
        return;
      }

      // Scroll is locked while `.intro` is set, so viewport coords are document
      // coords here.
      const restY = landing.getBoundingClientRect().top;
      const wave = { amp: 0, phase: 0 };

      const draw = () => path.setAttribute("d", buildWavePath(wave.amp, wave.phase));

      let tl: gsap.core.Timeline;
      try {
        gsap.set(el, { y: -WAVE_HEIGHT });
        tl = gsap.timeline({ onComplete: finish });
      } catch {
        // If GSAP cannot start, uncover immediately rather than stranding the
        // visitor behind a green screen.
        finish();
        return;
      }

      const midY = window.innerHeight * 0.5;

      // The edge travels the whole descent, easing out so the waves are already
      // slowing by the time the field arrives rather than stopping dead.
      tl.to(wave, {
        phase: Math.PI * 6,
        duration: TOTAL,
        ease: "power2.out",
        onUpdate: draw,
      })
        .to(wave, { amp: PEAK_AMP, duration: 0.35, ease: "power2.out" }, 0)
        // Down to about half the screen.
        .to(el, { y: midY, duration: DROP_1, ease: TURN }, HOLD)
        // Draws back up at the mid stop, the way liquid gathers before it falls.
        .to(el, { y: midY - MID_LIFT_PX, duration: MID_LIFT, ease: TURN }, ">")
        // Down again onto the resting line — never past it, and no rise back off
        // it afterwards. This is the last move.
        .to(el, { y: restY, duration: DROP_2, ease: TURN }, ">")
        // The waves calm across those last two beats and land on the settled edge.
        .to(
          wave,
          {
            amp: 0,
            duration: CALM,
            ease: "power1.out",
            onUpdate: draw,
            onComplete: () => path.setAttribute("d", SETTLED_WAVE),
          },
          TOTAL - CALM,
        );

      // The timeline is built and owns the uncover, so the layout's blunt timer
      // can stand down. It is cleared only now: a backgrounded tab keeps running
      // timers while requestAnimationFrame is paused, so leaving it armed would
      // rip the cover away mid-descent — but clearing it any earlier would strand
      // the visitor if the build above had thrown.
      window.clearTimeout(failsafe.__introFailsafe);
    },
    { scope: root },
  );

  return (
    <div
      ref={root}
      aria-hidden
      className="intro-cover pointer-events-none fixed inset-x-0 top-0 z-[100] h-[130vh] will-change-transform"
    >
      <svg
        viewBox={`0 0 ${WAVE_WIDTH} ${WAVE_HEIGHT}`}
        preserveAspectRatio="none"
        className="block w-full"
        style={{ height: WAVE_HEIGHT }}
      >
        <path ref={pathEl} d={SETTLED_WAVE} fill="var(--color-grass)" />
      </svg>
      <div className="h-full bg-grass" />
    </div>
  );
}

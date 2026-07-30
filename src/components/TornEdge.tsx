import { SETTLED_WAVE, WAVE_HEIGHT, WAVE_WIDTH } from "@/lib/wave";

/**
 * Hand-torn paper edge between two flat colour fields — the divider that gives
 * this direction its zine quality. Two solid fills, never a blend.
 *
 * `overlap` pulls the tear up over the preceding block, so it bites into a
 * photograph instead of sitting in a gap below it.
 *
 * The shape comes from src/lib/wave.ts, which the intro animation also draws
 * from, so the animated cover settles onto exactly this edge.
 */
export function TornEdge({
  from = "transparent",
  to,
  overlap,
  id,
}: {
  from?: string;
  to: string;
  overlap?: boolean;
  /** Set on the edge the intro animation has to land on. */
  id?: string;
}) {
  return (
    <div
      id={id}
      aria-hidden
      className={`relative w-full ${overlap ? "-mt-[34px]" : "-mt-px"}`}
      style={{ height: WAVE_HEIGHT, background: from }}
    >
      <svg
        viewBox={`0 0 ${WAVE_WIDTH} ${WAVE_HEIGHT}`}
        preserveAspectRatio="none"
        className="absolute inset-0 h-full w-full"
      >
        <path d={SETTLED_WAVE} fill={to} />
      </svg>
    </div>
  );
}

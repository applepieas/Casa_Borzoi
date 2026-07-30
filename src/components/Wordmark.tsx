import { store } from "@/lib/content";

/**
 * The two-line CASA / BORZOI lockup, both lines set to the same optical width so
 * the stack reads as one solid block.
 *
 * Scaling the shorter line to match the longer one needs the ratio of their
 * natural widths, and that ratio belongs to the specific cut — it is not a
 * constant of the words. It lives in `--t-wm-ratio` in globals.css alongside the
 * rest of the type set, so changing the display face keeps the lines flush.
 */
export function Wordmark({
  size,
  className = "",
  style,
  as: Tag = "h1",
}: {
  /** Any CSS length for the BORZOI line, e.g. "clamp(6rem,12.6vw,11rem)". */
  size: string;
  className?: string;
  style?: React.CSSProperties;
  as?: "h1" | "p" | "div";
}) {
  return (
    <Tag
      className={`t-display ${className}`}
      style={{ ["--wm" as string]: size, lineHeight: 0.78, ...style }}
      aria-label={store.name}
    >
      <span className="block" style={{ fontSize: "calc(var(--wm) * var(--t-wm-ratio))" }}>
        {store.wordmarkTop}
      </span>
      <span className="block" style={{ fontSize: "var(--wm)" }}>
        {store.wordmarkBottom}
      </span>
    </Tag>
  );
}

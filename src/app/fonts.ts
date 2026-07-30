import localFont from "next/font/local";

/**
 * Only the cuts the "Večerka" pairing uses are loaded.
 *
 * VVDS Fifties ships as a separate family per width (Condensed / Medium /
 * Expanded), and width is not a CSS axis on a static font — so each width is its
 * own family here, with its real weights mapped onto 400–700 inside it.
 *
 * Večerka uses:
 *   display  Expanded SemiBold (600)
 *   headings Medium Bold (700)
 *   subhead  Medium Regular Italic (400 italic)
 *   labels   Condensed Medium (500)
 *   body     TT Commons Regular (400)
 *
 * The Medium family also carries 500/600/700 upright because the page sets a few
 * item names and contact values in those weights.
 */

// Expanded — the wordmark and the price figures.
export const fiftiesExp = localFont({
  src: [{ path: "./fonts/VVDS-Fifties-Exp-SBold.otf", weight: "600", style: "normal" }],
  variable: "--font-fifties-exp",
  display: "swap",
});

// Medium width — headings, item names, the italic subhead.
export const fifties = localFont({
  src: [
    { path: "./fonts/VVDS-Fifties-Med-Reg.otf", weight: "400", style: "normal" },
    { path: "./fonts/VVDS-Fifties-Med-Reg-Italic.otf", weight: "400", style: "italic" },
    { path: "./fonts/VVDS-Fifties-Med-Med.otf", weight: "500", style: "normal" },
    { path: "./fonts/VVDS-Fifties-Med-SBold.otf", weight: "600", style: "normal" },
    { path: "./fonts/VVDS-Fifties-Med-Bold.otf", weight: "700", style: "normal" },
  ],
  variable: "--font-fifties",
  display: "swap",
});

// Condensed — the small uppercase labels and stock chips.
export const fiftiesCond = localFont({
  src: [{ path: "./fonts/VVDS-Fifties-Cond-Med.otf", weight: "500", style: "normal" }],
  variable: "--font-fifties-cond",
  display: "swap",
});

// TT Commons — running text. Warm, neutral, full Czech diacritics.
export const commons = localFont({
  src: [{ path: "./fonts/TTCommons-Regular.otf", weight: "400", style: "normal" }],
  variable: "--font-commons",
  display: "swap",
});

export const fontVars = [
  fifties.variable,
  fiftiesExp.variable,
  fiftiesCond.variable,
  commons.variable,
].join(" ");

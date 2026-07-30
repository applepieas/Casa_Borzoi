# Casa Borzoi

Website for a neighbourhood convenience store — *vaše sousedská večerka*.

A single page in the "Sousedská nástěnka" direction: a flat saturated field per
section, an oversized wordmark, torn paper edges between sections, and the nav
repeated down the right margin. It answers, in order, the three questions a
regular arrives with — what is on sale, what is on the shelves, what is
happening — then how to find the place.

Extracted from the multi-direction exploration in `../Casa_Cafe_Borzoi`, which
still holds the other four directions and the three sibling colour variants.

```bash
npm install
npm run dev     # http://localhost:3000
npm run build
```

## Typography

Type is set by **role**, never by naming a family at the call site:

| Class | Role | Večerka pairing |
|---|---|---|
| `.t-display` | wordmark, prices | VVDS Fifties Expanded SemiBold |
| `.t-head` | section headings | VVDS Fifties Medium Bold |
| `.t-sub` | subheads, item names | VVDS Fifties Medium Regular Italic |
| `.t-body` | running text | TT Commons Regular |
| `.t-label` | small uppercase labels | VVDS Fifties Condensed Medium |

Each role reads CSS custom properties defined in `src/app/globals.css`. To
retune the whole page, change those five groups — nothing else touches a font
family. Only the cuts this pairing uses are bundled (448 KB); adding a weight
means dropping the `.otf` into `src/app/fonts/` and registering it in
`src/app/fonts.ts`.

`--t-wm-ratio` is the CASA : BORZOI width ratio for the display cut, measured in
the browser. `<Wordmark>` uses it to set the two lines flush. Change the display
face and this needs re-measuring.

The role classes live in `@layer components` so Tailwind utilities
(`normal-case`, `leading-*`, `font-*`) can still override them at the call site.

## Content

All copy and data live in `src/lib/content.ts`.

**The sample data is not real.** `deals`, `shelves`, and `happenings` are
plausible placeholders, and the page marks them as such on screen
(`SAMPLE_NOTE`). Address, phone, and e-mail render as visible `[…— doplnit]`
placeholders. Only the name, tagline, opening hours, and the intro paragraph
came from the client's own mockups. See `PRODUCT.md` — never replace a
placeholder with an invented fact.

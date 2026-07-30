import Image from "next/image";
import {
  featured,
  happenings,
  HAPPENINGS_NOTE,
  FEATURED_TITLE,
  nav,
  shelves,
  stateLabel,
  STOCK_NOTE,
  store,
  unknown,
  type Product,
} from "@/lib/content";
import { Wordmark } from "@/components/Wordmark";
import { TornEdge } from "@/components/TornEdge";
import { Reveal } from "@/components/Reveal";

const SHELF_PHOTO = "/img/shelf-jars.jpeg";

/**
 * Casa Borzoi — "Sousedská nástěnka" (Neighbourhood Noticeboard)
 *
 * A flat saturated field per section, an oversized wordmark that is the poster
 * rather than a label sitting on one, torn paper edges between sections, and the
 * nav repeated down the right margin. Zine-like, but the information leads:
 * deals, then what is on the shelves, then what is happening, then how to find
 * the place.
 */
export default function Home() {
  return (
    <div className="bg-oxblood text-cream">
      {/* Hero on the photograph */}
      <section className="relative">
        <div className="relative min-h-[80vh] w-full overflow-hidden">
          <Image
            src="/img/store-borzoi.jpeg"
            alt="Interiér večerky Casa Borzoi — regály se zbožím a chrt uprostřed uličky"
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          {/* Flat scrim, not a gradient. Heavy enough that the acid wordmark
              stays legible over the brightest part of the photograph. */}
          <div aria-hidden className="absolute inset-0 bg-oxblood/60" />

          <div className="relative flex min-h-[80vh] flex-col justify-between px-[3vw] py-[5vh]">
            <div className="flex flex-col gap-5 md:flex-row md:items-start md:justify-between md:gap-6">
              <Wordmark
                size="clamp(6rem,12.6vw,11rem)"
                className="text-acid"
                style={{ textShadow: "0 0 1px rgba(0,0,0,.35)" }}
              />
              <MarginNav />
            </div>

            <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-4">
              <p className="t-sub max-w-[30ch] text-[clamp(1.1rem,2vw,1.7rem)] text-cream">
                {store.hoursLong}
              </p>
              <p className="t-body max-w-[38ch] text-[15px] leading-[1.5] text-cream/85">
                {store.intro}
              </p>
            </div>
          </div>
        </div>
        {/* The tear cuts up into the photograph itself. The opening animation
            measures this edge to know where the green field comes to rest. */}
        <TornEdge id="intro-landing" to="var(--color-grass)" overlap />
      </section>

      {/* Products on the grass field */}
      <section id="akce" className="bg-grass px-5 py-14 lg:px-8">
        <div className="mx-auto max-w-[1500px]">
          <div className="flex flex-wrap items-start justify-between gap-6">
            <Reveal as="h2" className="t-head text-[clamp(2.2rem,7vw,5.5rem)] text-acid">
              {FEATURED_TITLE}
            </Reveal>
            <MarginNav />
          </div>

          {/* Products the client photographed show a crop of that shelf
              photograph; the rest fall back to the typographic package — the
              name set large on its packaging colour, price stamped below. */}
          <div className="mt-10 grid grid-cols-2 gap-x-5 gap-y-9 md:grid-cols-3 lg:grid-cols-6">
            {featured.map((p, i) => (
              <Card key={p.name} product={p} delay={i * 0.05} />
            ))}
          </div>
        </div>
      </section>
      <TornEdge from="var(--color-grass)" to="var(--color-acid)" />

      {/* Stock on the acid field */}
      <section id="regaly" className="bg-acid px-5 py-14 text-ink lg:px-8">
        <div className="mx-auto max-w-[1500px]">
          <Reveal as="h2" className="t-head text-[clamp(2.2rem,7vw,5.5rem)] text-oxblood">
            V regálech
          </Reveal>
          <p className="t-body mt-1 text-[13px] uppercase tracking-[0.12em] text-ink/60">
            {STOCK_NOTE}
          </p>
          <ul className="mt-8 grid gap-x-10 md:grid-cols-2">
            {shelves.map((s) => (
              <li key={s.category} className="flex items-baseline gap-3 border-b border-ink/25 py-3">
                <Reveal as="p" className="t-sub text-[1.05rem] font-bold not-italic">
                  {s.category}
                </Reveal>
                <Reveal
                  as="p"
                  className="t-body hidden flex-1 truncate text-[13px] text-ink/60 sm:block"
                >
                  {s.items}
                </Reveal>
                <span
                  className={`t-label ml-auto shrink-0 px-2 py-[2px] text-[12px] ${s.state === "plno"
                      ? "bg-grass text-cream"
                      : s.state === "málo"
                        ? "bg-oxblood text-cream"
                        : "border border-ink/35 text-ink/50"
                    }`}
                >
                  {stateLabel[s.state]}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <TornEdge from="var(--color-acid)" to="var(--color-oxblood)" />

      {/* Happenings + contact on oxblood */}
      <section id="deje" className="bg-oxblood px-5 py-14 lg:px-8">
        <div className="mx-auto max-w-[1500px]">
          <Reveal as="h2" className="t-head text-[clamp(2.2rem,7vw,5.5rem)] text-acid">
            Co se děje
          </Reveal>
          <p className="t-body mt-1 text-[13px] uppercase tracking-[0.12em] text-cream/60">
            {HAPPENINGS_NOTE}
          </p>
          <div className="mt-8 grid gap-8 md:grid-cols-3">
            {happenings.map((h) => (
              <article key={h.title} className="border-t-[3px] border-acid pt-4">
                <p className="t-label text-[13px] text-acid">{h.when}</p>
                <Reveal
                  as="h3"
                  className="t-sub mt-2 text-[1.4rem] font-bold not-italic leading-[1.08]"
                >
                  {h.title}
                </Reveal>
                <Reveal
                  as="p"
                  className="t-body mt-2 text-[15px] leading-[1.5] text-cream/75"
                  delay={0.08}
                >
                  {h.body}
                </Reveal>
              </article>
            ))}
          </div>

          <div className="mt-16 grid gap-8 border-t border-cream/25 pt-8 md:grid-cols-12">
            <div className="md:col-span-5" id="kontakt">
              <Image
                src="/marks/cart.png"
                alt=""
                width={64}
                height={44}
                className="h-11 w-auto brightness-0 invert"
              />
              <Reveal as="p" className="t-sub mt-4 text-[1.2rem] text-acid">
                {store.tagline}
              </Reveal>
              <Reveal
                as="p"
                className="t-body mt-3 max-w-[38ch] text-[15px] leading-[1.5] text-cream/70"
                delay={0.08}
              >
                {store.intro}
              </Reveal>
            </div>
            <dl className="grid content-start gap-6 md:col-span-7 sm:grid-cols-2">
              <Field label="Otevírací doba" value={store.hoursShort} />
              <Field label="Adresa" value={`${unknown.address}, ${unknown.city}`} placeholder />
              <Field label="Telefon" value={unknown.phone} placeholder />
              <Field label="E-mail" value={unknown.email} placeholder />
            </dl>
          </div>

          <p className="t-display mt-12 text-[clamp(2.6rem,13vw,12rem)] leading-[0.8] text-acid">
            {store.wordmarkTop}
            {store.wordmarkBottom}
          </p>
        </div>
      </section>
    </div>
  );
}

/**
 * The nav repeated in the right margin. Below `md` there is not room for a
 * margin column beside the wordmark, so it wraps into a left-aligned row
 * instead of being crushed against it.
 */
function MarginNav({ className = "" }: { className?: string }) {
  return (
    <nav className={`shrink-0 text-left md:text-right ${className}`}>
      <div className="flex flex-wrap gap-x-4 gap-y-0 md:block">
        {nav.map((n) => (
          <a
            key={n.href}
            href={n.href}
            className="t-sub text-[clamp(1rem,1.6vw,1.45rem)] font-medium not-italic leading-[1.15] text-acid underline-offset-4 hover:underline md:block"
          >
            {n.label}
          </a>
        ))}
      </div>
      <span className="t-label mt-1.5 block text-[12px] text-cream md:mt-2">
        {store.hoursShort}
      </span>
    </nav>
  );
}

function Field({
  label,
  value,
  placeholder,
}: {
  label: string;
  value: string;
  placeholder?: boolean;
}) {
  return (
    <div>
      <dt className="t-label text-[13px] text-acid">{label}</dt>
      <dd
        className={
          placeholder
            ? "t-body mt-1 text-[15px] text-cream/55"
            : "t-sub mt-1 text-[1.1rem] font-semibold not-italic text-cream"
        }
      >
        {value}
      </dd>
    </div>
  );
}

/**
 * A product as a shelf package. If the client's photograph contains it, the card
 * is a crop of that photograph; otherwise the name is set large on the
 * packaging colour, which is what carries the range where no photo exists.
 */
function Card({ product, delay }: { product: Product; delay: number }) {
  const { brand, name, unit, price, crop, swatch } = product;
  return (
    <article>
      <div
        className="relative flex aspect-[4/5] flex-col justify-between overflow-hidden p-3"
        style={
          crop
            ? {
              backgroundImage: `url(${SHELF_PHOTO})`,
              backgroundPosition: `${crop.x} ${crop.y}`,
              backgroundSize: `${crop.zoom}%`,
            }
            : { backgroundColor: swatch }
        }
      >
        {crop ? null : (
          <p className="t-label text-[clamp(15px,1.35vw,19px)] leading-[1.05] tracking-[0.02em] text-ink">
            {brand ? `${brand} ` : ""}
            {name}
          </p>
        )}
        <p
          className={`t-display mt-auto self-start px-1.5 py-0.5 text-[1.35rem] normal-case leading-none tabular-nums ${crop ? "bg-acid text-ink" : "text-ink"
            }`}
        >
          {price} Kč
        </p>
      </div>
      <Reveal as="p" className="t-body mt-2 text-[11px] leading-[1.3] text-cream" delay={delay}>
        {brand ? <span className="t-label text-[10px] text-acid">{brand} · </span> : null}
        {name}
        <span className="text-cream/70"> · {unit}</span>
      </Reveal>
    </article>
  );
}

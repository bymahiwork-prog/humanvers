/* eslint-disable @next/next/no-img-element -- simple looping strips */
import { SHOWCASE, type ShowcaseRow } from "@/app/lib/work";

const TILE_TONES = ["bg-wine text-cream", "bg-sand text-ink", "bg-ink text-cream", "bg-cream-deep text-ink"];

export function Row({ row, reverse, hideTitle = false }: { row: ShowcaseRow; reverse: boolean; hideTitle?: boolean }) {
  // Repeat so the strip is always wider than the screen, then double for a seamless loop.
  const base = row.items.length < 6 ? [...row.items, ...row.items] : row.items;
  const loop = [...base, ...base];

  return (
    <div className="flex flex-col gap-6">
      {!hideTitle && (
      <div className="mx-auto flex w-[90%] max-w-[1320px] items-baseline justify-between">
        <h2 className="font-serif text-[clamp(30px,3.2vw,46px)] font-medium leading-none">
          {row.title} <em className="text-wine">{row.accent}</em>
        </h2>
      </div>
      )}
      <div className="pause-on-hover overflow-hidden">
        <ul
          className={`flex w-max gap-5 ${reverse ? "animate-marquee-slow-reverse" : "animate-marquee-slow"}`}
        >
          {loop.map((it, i) => (
            <li
              key={i}
              aria-hidden={i >= base.length}
              className={`${row.width} ${row.aspect} shrink-0 overflow-hidden rounded-2xl`}
            >
              {it.src && it.url ? (
                <a href={it.url} target="_blank" rel="noopener noreferrer" className="block h-full" tabIndex={i >= base.length ? -1 : undefined}>
                  <img
                    src={it.src}
                    alt={`${it.label} — visit site`}
                    loading="lazy"
                    className="h-full w-full border border-line object-cover object-top"
                  />
                </a>
              ) : it.src ? (
                <img
                  src={it.src}
                  alt={it.label}
                  loading="lazy"
                  className="h-full w-full border border-line object-cover object-top"
                />
              ) : (
                // TODO: replace with real work from /public/work/<row.id>/
                <div
                  className={`flex h-full w-full flex-col p-6 ${TILE_TONES[i % TILE_TONES.length]}`}
                >
                  <span className="text-[10px] font-semibold tracking-[0.3em] opacity-70">
                    {row.accent.toUpperCase()}
                  </span>
                </div>
              )}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default function Showcase() {
  return (
    <section aria-label="Work by craft" className="flex flex-col gap-20 py-24">
      {SHOWCASE.map((row, i) => (
        <Row key={row.id} row={row} reverse={i % 2 === 1} />
      ))}
    </section>
  );
}

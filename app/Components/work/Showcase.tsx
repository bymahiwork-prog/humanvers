/* eslint-disable @next/next/no-img-element -- simple looping strips */
import type { ShowcaseRow } from "@/app/lib/work";

export function Row({
  row,
  reverse,
  hideTitle = false,
}: {
  row: ShowcaseRow;
  reverse: boolean;
  hideTitle?: boolean;
}) {
  // Repeat so the strip is always wider than the screen, then double for a seamless loop.
  let base = row.items;
  while (base.length < 6) base = [...base, ...row.items];
  const loop = [...base, ...base];

  return (
    <div className="flex flex-col gap-6">
      {!hideTitle && (
        <div className="mx-auto flex w-[90%] max-w-[1320px] items-baseline justify-between">
          <h3 className="font-serif text-[clamp(28px,3vw,42px)] font-medium leading-none">
            {row.title} <em className="text-wine">{row.accent}</em>
          </h3>
        </div>
      )}
      <div className="pause-on-hover overflow-hidden">
        <ul className={`flex w-max gap-5 ${reverse ? "animate-marquee-slow-reverse" : "animate-marquee-slow"}`}>
          {loop.map((it, i) => {
            const hidden = i >= row.items.length;
            const img = (
              <img
                src={it.src}
                alt={it.url ? `${it.label} — visit site (opens in a new tab)` : it.label}
                loading="lazy"
                className="h-full w-full border border-line bg-cream-deep object-cover object-top text-[0px]"
              />
            );
            return (
              <li
                key={i}
                aria-hidden={hidden}
                className={`${row.width} ${row.aspect} shrink-0 overflow-hidden rounded-2xl`}
              >
                {it.url ? (
                  <a
                    href={it.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block h-full"
                    tabIndex={hidden ? -1 : undefined}
                  >
                    {img}
                  </a>
                ) : (
                  img
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}

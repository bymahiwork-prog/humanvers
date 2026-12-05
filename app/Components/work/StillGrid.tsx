/* eslint-disable @next/next/no-img-element -- remote screenshot service */
import type { ShowcaseRow } from "@/app/lib/work";

export default function StillGrid({ row }: { row: ShowcaseRow }) {
  return (
    <div className="mx-auto flex w-[90%] max-w-[1320px] flex-col gap-6">
      <h3 className="font-serif text-[clamp(28px,3vw,42px)] font-medium leading-none">
        {row.title} <em className="text-wine">{row.accent}</em>
      </h3>
      <ul className="grid gap-x-8 gap-y-12 md:grid-cols-2">
        {row.items.map((it) => (
          <li key={it.src}>
            <a
              href={it.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col gap-4"
            >
              <div className={`${row.aspect} overflow-hidden rounded-2xl border border-line bg-cream-deep`}>
                <img
                  src={it.src}
                  alt={`${it.label} website (opens in a new tab)`}
                  loading="lazy"
                  className="h-full w-full object-cover object-top text-[0px] transition-transform duration-700 group-hover:scale-[1.02]"
                />
              </div>
              <div className="flex items-baseline justify-between gap-4">
                <span className="font-serif text-[26px]">{it.label}</span>
                <span className="text-[11px] font-semibold tracking-[0.3em] text-wine">VISIT SITE ↗</span>
              </div>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

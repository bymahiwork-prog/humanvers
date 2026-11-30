"use client";

/* eslint-disable @next/next/no-img-element -- tall screenshots scroll on hover */
import { useState } from "react";
import { INDUSTRY_FILTERS, WORK, type WorkItem } from "@/app/lib/work";

const TONES: Record<WorkItem["tone"], string> = {
  wine: "bg-wine text-cream",
  ink: "bg-ink text-cream",
  sand: "bg-sand text-ink",
  cream: "bg-cream-deep text-ink",
};

const shot = (url: string) =>
  `https://s.wordpress.com/mshots/v1/${encodeURIComponent(url)}?w=1200&h=2400&vpw=1280&vph=2560`;

function Visual({ item }: { item: WorkItem }) {
  const src = item.image || (item.url ? shot(item.url) : "");
  if (src) {
    return (
      <div className="relative h-[360px] overflow-hidden rounded-2xl border border-line bg-cream-deep">
        <img
          src={src}
          alt={`${item.client} website`}
          loading="lazy"
          className="w-full text-[0px] transition-transform duration-[6000ms] ease-in-out group-hover:-translate-y-[calc(100%-360px)]"
        />
      </div>
    );
  }
  return (
    <div
      className={`flex h-[360px] flex-col justify-between rounded-2xl p-8 transition-transform duration-500 group-hover:-translate-y-1 ${TONES[item.tone]}`}
    >
      <span className="text-[11px] font-semibold tracking-[0.3em] opacity-80">{item.industry.toUpperCase()}</span>
      <span className="font-serif text-[clamp(40px,4vw,56px)] italic leading-none">{item.client}</span>
    </div>
  );
}

export default function WorkGrid() {
  const [filter, setFilter] = useState<(typeof INDUSTRY_FILTERS)[number]>("All");
  const items = filter === "All" ? WORK : WORK.filter((w) => w.industry === filter);

  return (
    <>
      <div role="group" aria-label="Filter by industry" className="mb-12 flex flex-wrap gap-2.5">
        {INDUSTRY_FILTERS.map((f) => (
          <button
            key={f}
            type="button"
            aria-pressed={filter === f}
            onClick={() => setFilter(f)}
            className={`rounded-full border border-ink px-5 py-2.5 text-sm font-semibold transition-colors ${
              filter === f ? "bg-ink text-cream" : "hover:bg-cream-deep"
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      <ul className="grid gap-x-8 gap-y-14 md:grid-cols-2">
        {items.map((item) => {
          const body = (
            <>
              <Visual item={item} />
              <div className="flex items-start justify-between gap-4">
                <div className="flex flex-col gap-2">
                  <h3 className="font-serif text-[28px] font-medium leading-tight">{item.client}</h3>
                  <p className="text-sm text-subtle">
                    {item.industry}
                    {item.place ? ` · ${item.place}` : ""}
                  </p>
                  <ul className="mt-1 flex flex-wrap gap-2">
                    {item.services.map((s) => (
                      <li key={s} className="rounded-full border border-line px-3 py-1 text-xs text-muted">
                        {s}
                      </li>
                    ))}
                  </ul>
                </div>
                {item.url && (
                  <span className="mt-2 whitespace-nowrap text-[11px] font-semibold tracking-[0.3em] text-wine">
                    VISIT SITE ↗
                  </span>
                )}
              </div>
            </>
          );
          return (
            <li key={item.client}>
              {item.url ? (
                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-col gap-5"
                >
                  {body}
                </a>
              ) : (
                <div className="group flex flex-col gap-5">{body}</div>
              )}
            </li>
          );
        })}
      </ul>
    </>
  );
}

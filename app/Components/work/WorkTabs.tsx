"use client";

import { useEffect, useState } from "react";
import { WORK_TABS } from "@/app/lib/work";
import { Row } from "./Showcase";
import StillGrid from "./StillGrid";

export default function WorkTabs() {
  const [active, setActive] = useState(WORK_TABS[0].id);
  useEffect(() => {
    const sync = () => {
      const id = window.location.hash.replace("#work-", "");
      if (WORK_TABS.some((t) => t.id === id)) setActive(id);
    };
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);
  const tab = WORK_TABS.find((t) => t.id === active)!;
  const rows = tab.rows.filter((r) => r.items.length > 0);

  return (
    <section aria-label="Our work by industry" className="pb-24 pt-16">
      <span id="work-fnb" className="block scroll-mt-20" />
      <span id="work-product" className="block scroll-mt-20" />
      <div className="mx-auto mb-16 w-[90%] max-w-[1320px]">
        <div role="tablist" aria-label="Industry" className="flex flex-wrap gap-2 border-b border-line">
          {WORK_TABS.map((t) => (
            <button
              key={t.id}
              type="button"
              role="tab"
              aria-selected={t.id === active}
              aria-controls={`panel-${t.id}`}
              id={`tab-${t.id}`}
              onClick={() => setActive(t.id)}
              className={`-mb-px border-b-2 px-1 pb-4 pr-8 font-serif text-[clamp(22px,2.2vw,30px)] transition-colors ${
                t.id === active ? "border-wine text-ink" : "border-transparent text-subtle hover:text-ink"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>
      <div
        id={`panel-${tab.id}`}
        role="tabpanel"
        aria-labelledby={`tab-${tab.id}`}
        className="flex flex-col gap-20"
      >
        {rows.map((row, i) =>
          row.still ? (
            <StillGrid key={`${tab.id}-${row.id}`} row={row} />
          ) : (
            <Row key={`${tab.id}-${row.id}`} row={row} reverse={i % 2 === 1} />
          ),
        )}
      </div>
    </section>
  );
}

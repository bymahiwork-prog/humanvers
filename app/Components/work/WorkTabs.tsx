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
      <div
        id={`panel-${tab.id}`}
        aria-label={tab.label}
        className="flex flex-col gap-20"
      >
        <h2 className="sr-only">{tab.label} work</h2>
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

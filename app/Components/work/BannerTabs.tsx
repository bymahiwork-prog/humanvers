"use client";

import { useEffect, useState } from "react";
import { WORK_TABS } from "@/app/lib/work";

const LABELS: Record<string, string> = { fnb: "Food & Beverage", product: "Product & Lifestyle" };

export default function BannerTabs() {
  const [active, setActive] = useState<string>(WORK_TABS[0].id);
  useEffect(() => {
    const sync = () => {
      const id = window.location.hash.replace("#work-", "");
      if (WORK_TABS.some((t) => t.id === id)) setActive(id);
    };
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);

  return (
    <nav aria-label="Choose an industry" className="flex flex-wrap gap-3">
      {WORK_TABS.map((t) => (
        <a
          key={t.id}
          href={`#work-${t.id}`}
          aria-current={t.id === active ? "true" : undefined}
          className={`rounded-full border px-6 py-4 text-[15px] font-semibold transition-colors ${
            t.id === active
              ? "border-cream bg-cream text-wine"
              : "border-sand text-cream hover:bg-cream hover:text-wine"
          }`}
        >
          {LABELS[t.id] ?? t.label} →
        </a>
      ))}
    </nav>
  );
}

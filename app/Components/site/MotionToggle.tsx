"use client";

import { useState } from "react";

// Lets anyone pause the moving strips and rotating logo (WCAG 2.2.2).
// Nothing is stored: the choice lasts for this page view only.
export default function MotionToggle() {
  const [paused, setPaused] = useState(false);
  return (
    <button
      type="button"
      aria-pressed={paused}
      onClick={() => {
        const next = !paused;
        setPaused(next);
        document.documentElement.dataset.motion = next ? "paused" : "";
      }}
      className="rounded-full border border-[#5a514b] px-4 py-1.5 text-[13px] text-[#dcc9b6] hover:border-sand hover:text-cream"
    >
      {paused ? "Play animations" : "Pause animations"}
    </button>
  );
}

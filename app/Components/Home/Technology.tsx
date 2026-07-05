import React from "react";

const technologies = [
  "OpenAI",
  "Claude",
  "Gemini",
  "Canva",
  "Figma",
  "Adobe",
  "Google Ads",
  "Meta Ads",
  "Analytics",
  "Ahrefs",
  "Semrush",
  "GitHub",
];

export default function Technology() {
  return (
    <section className="w-full border-y border-zinc-200 bg-white py-20">
      <div className="mx-auto max-w-7xl px-6">

        {/* Section Label */}
        <p className="mb-4 text-center text-xs font-semibold uppercase tracking-[0.3em] text-violet-600">
          Technology We Leverage
        </p>

        {/* Heading */}
        <h2 className="mx-auto max-w-3xl text-center text-4xl font-serif text-zinc-900 md:text-5xl">
          The Tools Behind
          <br />
          Our Growth Engine.
        </h2>

        {/* Description */}
        <p className="mx-auto mt-6 max-w-2xl text-center text-zinc-500">
          We combine AI, creativity, analytics, and automation to build
          marketing systems that scale businesses.
        </p>

        {/* Placeholder Grid */}
        <div className="mt-16 grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-6">

          {technologies.map((tool) => (
            <div
              key={tool}
              className="flex h-24 items-center justify-center rounded-2xl border border-zinc-200 bg-white transition-all duration-300 hover:-translate-y-1 hover:border-violet-300 hover:shadow-lg"
            >
              <span className="text-sm font-medium tracking-wide text-zinc-400 uppercase">
                {tool}
              </span>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
}

import Link from "next/link";
import { CLIENTS } from "@/app/lib/site";

const STATS = [
  { value: "200", label: "conversations in 30 days for Effortless Events" },
  { value: String(CLIENTS.length), label: "brands across F&B, events and product" },
  { value: "Worldwide", label: "clients wherever they are — we work remotely and travel for shoots" },
];

export default function Hero() {
  return (
    <section id="top" className="px-[5%] pb-14 pt-14 md:pb-16 md:pt-20">
      <div className="mx-auto grid max-w-[1320px] items-center gap-14 lg:grid-cols-12 lg:gap-6">
        <div className="flex flex-col gap-8 lg:col-span-8">
          <h1 className="text-[11px] font-semibold tracking-[0.3em] text-wine">
            AI-POWERED DIGITAL MARKETING AGENCY
          </h1>
          <p className="font-serif text-[clamp(56px,8.5vw,128px)] font-normal leading-[0.95] tracking-[-0.015em]">
            Marketing that
            <br />
            feels <em className="text-wine">human.</em>
          </p>
          <p className="max-w-[520px] text-lg leading-relaxed text-muted">
            We build marketing systems for F&amp;B, hospitality and product brands — content, search
            and ads that bring real customers, not just likes.
          </p>
          <div className="flex flex-wrap items-center gap-6">
            <Link
              href="/contact"
              className="rounded-full bg-wine px-7 py-4 text-[15px] font-semibold text-cream transition-colors hover:bg-ink"
            >
              Book a Free Audit
            </Link>
            <Link
              href="/work"
              className="border-b border-ink pb-1 text-[13px] font-semibold tracking-[0.2em] transition-colors hover:border-wine hover:text-wine"
            >
              SEE OUR WORK →
            </Link>
          </div>
        </div>

        <dl className="flex flex-col border-t border-line lg:col-span-4 lg:border-l lg:border-t-0 lg:pl-10">
          {STATS.map((s, i) => (
            <div
              key={s.value}
              className={`flex flex-col-reverse gap-1.5 py-6 ${i < STATS.length - 1 ? "border-b border-line" : ""}`}
            >
              <dt className="text-sm leading-relaxed text-muted">{s.label}</dt>
              <dd className="font-serif text-[clamp(44px,4vw,56px)] leading-none text-wine">{s.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

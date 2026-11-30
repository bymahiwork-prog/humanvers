import Link from "next/link";

export default function Hero() {
  return (
    <section id="top" className="relative px-[5%] pb-16 pt-14 md:pt-18">
      <div className="relative mx-auto max-w-[1320px]">
        <div className="mb-7 flex flex-wrap justify-between gap-4 text-[13px] font-semibold tracking-[0.15em] text-subtle">
          <span>( AI-NATIVE MARKETING STUDIO )</span>
          <span>SHALIMAR BAGH, DELHI</span>
        </div>

        <h1 className="font-normal">
          <span className="block font-display text-[clamp(60px,10.5vw,168px)] font-extrabold leading-[0.9] tracking-[-0.035em]">
            Marketing
          </span>
          <span className="accent block pl-[12%] text-[clamp(64px,11vw,180px)] leading-[0.9] text-wine">
            that feels
          </span>
          <span className="flex flex-wrap items-end gap-x-10 gap-y-6">
            <span className="font-display text-[clamp(60px,10.5vw,168px)] font-extrabold leading-[0.95] tracking-[-0.035em]">
              human.
            </span>
            <span className="max-w-[300px] border-b-2 border-wine pb-5 font-sans text-lg font-semibold leading-snug">
              AI-Powered Digital Marketing Agency in Delhi
            </span>
          </span>
        </h1>

        {/* Floating reel card + spinning badge (desktop only) */}
        <div
          aria-hidden="true"
          className="absolute right-[2%] top-[70px] hidden h-[400px] w-[250px] rotate-6 flex-col items-center justify-center gap-3 rounded-[28px] bg-wine text-sand shadow-[0_30px_60px_rgba(25,23,21,.25)] lg:flex"
        >
          {/* TODO: replace with a muted autoplay client reel (9:16) */}
          <svg width="46" height="46" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
            <circle cx="12" cy="12" r="10" />
            <path d="M10 8l6 4-6 4z" />
          </svg>
          <span className="text-[13px]">Client reel · 9:16</span>
        </div>
        <Link
          href="/contact"
          aria-label="Book a free audit"
          className="animate-spin-slow absolute right-[250px] top-[330px] hidden h-[150px] w-[150px] lg:block"
        >
          <svg width="150" height="150" viewBox="0 0 150 150" aria-hidden="true">
            <defs>
              <path id="hv-circle" d="M75,75 m-58,0 a58,58 0 1,1 116,0 a58,58 0 1,1 -116,0" />
            </defs>
            <circle cx="75" cy="75" r="74" fill="#e9c7a2" />
            <text fontFamily="var(--font-inter-tight)" fontSize="13" fontWeight="700" letterSpacing="3.2" fill="#70251f">
              <textPath href="#hv-circle">BOOK A FREE AUDIT • BOOK A FREE AUDIT •</textPath>
            </text>
            <path d="M62 88 L88 62 M70 62 H88 V80" stroke="#70251f" strokeWidth="2.5" fill="none" />
          </svg>
        </Link>

        <div className="mt-14 flex flex-wrap items-center justify-between gap-8">
          <p className="max-w-[540px] text-[19px] leading-relaxed text-muted">
            We build marketing systems for{" "}
            <em className="accent text-[23px] text-wine">F&amp;B, real estate and product brands</em> —
            content, search and ads that bring real customers, not just likes.
          </p>
          <div className="flex flex-wrap gap-3.5">
            <Link
              href="/contact"
              className="rounded-full bg-wine px-7 py-4.5 text-base font-semibold text-cream hover:bg-wine-deep"
            >
              Book a Free Audit
            </Link>
            <Link
              href="#work"
              className="rounded-full border-[1.5px] border-ink px-7 py-4 text-base font-semibold hover:bg-ink hover:text-cream"
            >
              See Our Work ↓
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

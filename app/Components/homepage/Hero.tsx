import Link from "next/link";

export default function Hero() {
  return (
    <section id="top" className="px-[5%] pb-20 pt-12">
      <div className="mx-auto max-w-[1320px]">
        {/* Meta row */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-line pb-5 text-[11px] font-semibold tracking-[0.3em] text-subtle">
          <span>AI-NATIVE MARKETING STUDIO</span>
          <span className="hidden sm:inline">SOCIAL · SEARCH · ADS · WEB</span>
        </div>

        {/* Headline */}
        <p className="pb-16 pt-20 font-serif text-[clamp(56px,9vw,148px)] font-normal leading-[0.95] tracking-[-0.015em] md:pt-28">
          Marketing that
          <br />
          feels <em className="text-wine">human.</em>
        </p>

        {/* Bottom row */}
        <div className="grid gap-10 border-t border-line pt-8 md:grid-cols-12 md:gap-8">
          <h1 className="text-[11px] font-semibold leading-relaxed tracking-[0.3em] text-wine md:col-span-3">
            AI-POWERED DIGITAL
            <br />
            MARKETING AGENCY
          </h1>
          <p className="max-w-[520px] text-lg leading-relaxed text-muted md:col-span-5">
            We build marketing systems for F&amp;B, real estate and product brands — content,
            search and ads that bring real customers, not just likes.
          </p>
          <div className="flex flex-col items-start gap-4 md:col-span-4 md:items-end">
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
      </div>
    </section>
  );
}

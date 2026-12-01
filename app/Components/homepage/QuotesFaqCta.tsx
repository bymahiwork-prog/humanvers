import Link from "next/link";
import { FAQS, SITE } from "@/app/lib/site";

const QUOTE_STYLES = ["bg-wine text-cream", "bg-cream-deep text-ink", "bg-ink text-cream"];

export function Testimonials() {
  return (
    <section className="px-[5%] py-28">
      <div className="mx-auto max-w-[1320px]">
        <h2 className="accent mb-12 text-[clamp(34px,4vw,56px)] text-wine">In their words</h2>
        <div className="flex flex-wrap gap-6">
          {QUOTE_STYLES.map((cls, i) => (
            <figure
              key={i}
              className={`m-0 flex min-h-[260px] flex-[1_1_320px] flex-col justify-between gap-7 rounded-[28px] p-9 ${cls}`}
            >
              {/* TODO: real client quotes */}
              <blockquote className="font-serif text-[26px] leading-snug">“[Real client quote]”</blockquote>
              <figcaption className="text-sm font-semibold">[Client name] · [Business]</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Faq() {
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
  return (
    <section id="faq" className="px-[5%] pb-14 pt-4 md:pb-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c") }}
      />
      <div className="mx-auto flex max-w-[1320px] flex-wrap gap-14">
        <div className="flex flex-[1_1_340px] flex-col gap-5">
          <h2 className="font-display text-[clamp(34px,4vw,56px)] font-extrabold leading-[0.95] tracking-[-0.025em]">
            Good <span className="accent text-wine">questions</span>
          </h2>
          <p className="max-w-[320px] text-base leading-relaxed text-subtle">
            Can’t find yours? Ask us on WhatsApp — we reply the same day.
          </p>
        </div>
        <div className="min-w-0 flex-[999_1_560px] border-t-[1.5px] border-ink">
          {FAQS.map((f) => (
            <details key={f.q} className="group border-b border-line py-6">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 font-display text-[21px] font-semibold">
                {f.q}
                <span className="text-2xl text-wine transition-transform group-open:rotate-45" aria-hidden="true">
                  +
                </span>
              </summary>
              <p className="mt-3.5 text-base leading-relaxed text-muted">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export function FinalCta() {
  return (
    <section id="contact" className="bg-ink px-[5%] pb-10 pt-20 text-cream">
      <div className="mx-auto max-w-[1320px]">
        <h2 className="font-display text-[clamp(56px,8vw,128px)] font-extrabold leading-[0.85] tracking-[-0.04em]">
          Let’s <span className="accent text-sand">talk.</span>
        </h2>
        <div className="mt-16 flex flex-wrap items-end justify-between gap-10">
          <p className="max-w-[520px] text-lg leading-relaxed text-[#e6d6c6]">
            Get a free 20-minute audit of your Instagram, Google and ads — no pitch, just a plan.
          </p>
          <div className="flex flex-wrap gap-3.5">
            <a
              href={SITE.whatsappHref}
              className="flex items-center gap-2.5 rounded-full bg-cream px-7 py-4 font-semibold text-ink hover:bg-sand"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                <path d="M3 21l1.6-4.8A8.5 8.5 0 1 1 8 19.6z" />
              </svg>
              Chat on WhatsApp
            </a>
            <Link href="/contact" className="rounded-full bg-wine px-7 py-4 font-semibold text-cream hover:bg-wine-deep">
              Book a Free Audit →
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

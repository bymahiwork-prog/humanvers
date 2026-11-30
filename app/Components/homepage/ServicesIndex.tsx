import Link from "next/link";
import { SERVICES, serviceHref } from "@/app/lib/site";

export default function ServicesIndex() {
  return (
    <section id="services" className="px-[5%] pb-28 pt-20">
      <div className="mx-auto max-w-[1320px]">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
          <h2 className="font-display text-[clamp(34px,4.2vw,60px)] font-extrabold leading-[0.95] tracking-[-0.03em]">
            What we <span className="accent text-wine">do best</span>
          </h2>
          <p className="max-w-[340px] text-base leading-relaxed text-subtle">
            Six services, one growth system. Pick one, or let us run the whole engine.
          </p>
        </div>
        <ul className="border-t-[1.5px] border-ink">
          {SERVICES.map((s) => (
            <li key={s.slug}>
              <Link
                href={serviceHref(s.slug)}
                className="group flex flex-wrap items-center gap-x-10 gap-y-4 border-b border-line py-8"
              >
                <span className="accent w-[60px] text-[28px] text-wine">{s.n}</span>
                <h3 className="min-w-0 flex-[999_1_360px] font-display text-[clamp(24px,2.6vw,38px)] font-bold tracking-[-0.025em] group-hover:text-wine">
                  {s.title}
                </h3>
                <p className="flex-[1_1_280px] text-[15px] leading-relaxed text-muted">{s.blurb}</p>
                <span className="flex h-14 w-14 items-center justify-center rounded-full border-[1.5px] border-ink transition-transform group-hover:translate-x-2 group-hover:bg-ink group-hover:text-cream">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

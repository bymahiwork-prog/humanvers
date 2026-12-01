import Link from "next/link";
import { SERVICES, serviceHref } from "@/app/lib/site";

const ROMAN = ["I", "II", "III", "IV", "V", "VI"];

export default function ServicesIndex() {
  return (
    <section id="services" className="px-[5%] py-14 md:py-20">
      <div className="mx-auto max-w-[1320px]">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-8">
          <div className="flex flex-col gap-4">
            <span className="text-xs font-semibold tracking-[0.3em] text-subtle">( SERVICES )</span>
            <h2 className="font-serif text-[clamp(38px,4.4vw,64px)] font-medium leading-[1.02] tracking-[-0.01em]">
              What we <em className="text-wine">do best</em>
            </h2>
          </div>
          <p className="max-w-[360px] text-base leading-relaxed text-subtle">
            Six services, one growth system. Choose one, or let us run the whole engine.
          </p>
        </div>

        <ul className="grid border-l border-t border-line sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s, i) => (
            <li key={s.slug} className="border-b border-r border-line">
              <Link
                href={serviceHref(s.slug)}
                className="group flex h-full min-h-[300px] flex-col justify-between gap-10 p-9 transition-colors duration-500 hover:bg-wine"
              >
                <div className="flex items-start justify-between">
                  <span className="font-serif text-lg italic text-wine transition-colors duration-500 group-hover:text-sand">
                    {ROMAN[i]}.
                  </span>
                  <span
                    aria-hidden="true"
                    className="h-px w-10 translate-y-3 bg-line transition-all duration-500 group-hover:w-16 group-hover:bg-sand"
                  />
                </div>
                <div className="flex flex-col gap-4">
                  <h3 className="font-serif text-[30px] font-medium leading-[1.1] text-ink transition-colors duration-500 group-hover:text-cream">
                    {s.title}
                  </h3>
                  <p className="text-[15px] leading-relaxed text-muted transition-colors duration-500 group-hover:text-[#e6d6c6]">
                    {s.blurb}
                  </p>
                  <span className="mt-2 text-[11px] font-semibold tracking-[0.3em] text-wine transition-colors duration-500 group-hover:text-sand">
                    DISCOVER →
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

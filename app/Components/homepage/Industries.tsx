import Link from "next/link";
import { INDUSTRIES } from "@/app/lib/site";

const offsets = ["lg:mt-0", "lg:mt-16", "lg:mt-32"];

export default function Industries() {
  return (
    <section id="industries" className="bg-wine px-[5%] pb-32 pt-28 text-cream">
      <div className="mx-auto max-w-[1320px]">
        <div className="mb-16 flex flex-wrap items-end justify-between gap-6">
          <h2 className="accent text-[clamp(48px,6.5vw,96px)] leading-[0.95]">
            Three worlds.
            <br />
            <span className="font-display font-extrabold not-italic tracking-[-0.03em]">One obsession.</span>
          </h2>
          <p className="max-w-[320px] text-base leading-relaxed text-[#e6d6c6]">
            We go deep on three industries, so every campaign starts from what already works.
          </p>
        </div>
        <div className="flex flex-wrap items-start gap-6">
          {INDUSTRIES.map((ind, i) => (
            <Link
              key={ind.href}
              href={ind.href}
              className={`flex min-h-[420px] flex-[1_1_320px] flex-col justify-between gap-6 rounded-t-[200px] rounded-b-3xl bg-cream px-9 pb-9 pt-16 text-ink transition-transform hover:-translate-y-1 ${offsets[i]}`}
            >
              <span className="outline-num text-center font-display text-[110px] font-extrabold leading-[0.8] text-wine">
                {ind.num}
              </span>
              <div className="flex flex-col gap-3">
                <span className="text-xs font-bold tracking-[0.2em] text-wine">{ind.tag}</span>
                <h3 className="font-serif text-[40px] font-semibold leading-none">{ind.title}</h3>
                <p className="text-[15px] leading-relaxed text-muted">{ind.blurb}</p>
                <span className="mt-1.5 text-sm font-bold text-wine">{ind.link} →</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

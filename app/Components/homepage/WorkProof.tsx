import Image from "next/image";
import Link from "next/link";
import { CASES } from "@/app/lib/site";

export default function WorkProof() {
  return (
    <section id="work" className="bg-ink px-[5%] pb-32 pt-28 text-cream">
      <div className="mx-auto max-w-[1320px]">
        <div className="mb-18 flex flex-wrap items-end justify-between gap-6">
          <h2 className="font-serif text-[clamp(38px,4.4vw,64px)] font-medium leading-[1.02]">
            Proof, <em className="text-sand">not promises.</em>
          </h2>
          <Link href="/work" className="border-b-[1.5px] border-sand pb-1 font-semibold text-sand">
            See all our work →
          </Link>
        </div>
        <div className="flex flex-wrap justify-center gap-x-8 gap-y-10">
          {CASES.map((c) => (
            <Link
              key={c.client}
              href="/work"
              className={`flex flex-[0_1_360px] flex-col gap-5 rounded-md bg-cream p-4 pb-7 text-ink shadow-[0_24px_50px_rgba(0,0,0,.4)] transition-transform duration-500 hover:rotate-0 ${c.rot}`}
            >
              <div className="relative h-[280px] overflow-hidden rounded-sm bg-wine">
                {c.image ? (
                  <Image
                    src={c.image}
                    alt={`${c.client} website`}
                    fill
                    sizes="360px"
                    className="object-cover object-top"
                  />
                ) : (
                  <span className="absolute inset-0 flex items-center justify-center font-serif text-6xl italic text-sand">
                    {c.client}
                  </span>
                )}
              </div>
              <div className="flex flex-col gap-1.5 px-1.5">
                <span className="text-[11px] font-semibold tracking-[0.25em] text-subtle">{c.cat}</span>
                <h3 className="font-serif text-[28px] font-medium leading-tight">{c.client}</h3>
                {c.metric ? (
                  <p className="mt-1 flex items-baseline gap-2">
                    <span className="font-serif text-[44px] font-medium leading-none text-wine">{c.metric}</span>
                    <span className="text-sm text-muted">{c.metricLabel}</span>
                  </p>
                ) : (
                  <p className="mt-1 text-sm text-muted">{c.metricLabel}</p>
                )}
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

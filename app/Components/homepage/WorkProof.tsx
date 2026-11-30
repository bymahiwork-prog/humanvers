import Link from "next/link";
import { CASES } from "@/app/lib/site";

export default function WorkProof() {
  return (
    <section id="work" className="bg-ink px-[5%] pb-32 pt-28 text-cream">
      <div className="mx-auto max-w-[1320px]">
        <div className="mb-18 flex flex-wrap items-end justify-between gap-6">
          <h2 className="font-display text-[clamp(34px,4.2vw,60px)] font-extrabold leading-[0.95] tracking-[-0.03em]">
            Proof, <span className="accent text-sand">not promises.</span>
          </h2>
          <Link href="/work" className="border-b-[1.5px] border-sand pb-1 font-semibold text-sand">
            All case studies →
          </Link>
        </div>
        <div className="flex flex-wrap justify-center gap-x-8 gap-y-10">
          {CASES.map((c) => (
            <Link
              key={c.client}
              href="/work"
              className={`flex flex-[0_1_360px] flex-col gap-4.5 rounded-md bg-cream p-4 pb-6.5 text-ink shadow-[0_24px_50px_rgba(0,0,0,.4)] transition-transform hover:rotate-0 ${c.rot}`}
            >
              {/* TODO: case study image */}
              <div className="flex h-[300px] items-center justify-center rounded-sm bg-cream-deep text-sm text-[#6e5e56]">
                Case study image
              </div>
              <div className="flex flex-col gap-1.5 px-1.5">
                <span className="text-xs font-bold tracking-[0.15em] text-subtle">{c.cat}</span>
                <h3 className="accent text-[30px] font-semibold leading-tight">{c.client}</h3>
                <span className="font-display text-[28px] font-extrabold text-wine">{c.result}</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

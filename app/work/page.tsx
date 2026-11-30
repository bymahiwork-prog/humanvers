import type { Metadata } from "next";
import Header from "@/app/Components/site/Header";
import Footer from "@/app/Components/site/Footer";
import { FinalCta } from "@/app/Components/homepage/QuotesFaqCta";
import WorkGrid from "@/app/Components/work/WorkGrid";
import Showcase from "@/app/Components/work/Showcase";
import { CLIENTS } from "@/app/lib/site";

export const metadata: Metadata = {
  title: { absolute: "Our Work | Digital Marketing Case Studies | Humanverse" },
  description:
    "Client work from Humanverse: restaurant, fashion, events and D2C brands we've grown with social media, SEO, ads and websites.",
  alternates: { canonical: "/work" },
};

export default function WorkPage() {
  return (
    <>
      <Header />
      <main className="overflow-x-hidden">
        <section className="px-[5%] pb-14 pt-20">
          <div className="mx-auto flex max-w-[1320px] flex-col gap-8">
            <span className="text-xs font-semibold tracking-[0.3em] text-subtle">( SELECTED WORK )</span>
            <p className="font-serif text-[clamp(52px,7.5vw,116px)] font-medium leading-[0.92] tracking-[-0.01em]">
              Proof, <em className="text-wine">not promises.</em>
            </p>
            <div className="flex flex-wrap items-end justify-between gap-6">
              <h1 className="border-l-[3px] border-wine pl-4 text-lg font-semibold">
                Our Work — Digital Marketing Case Studies
              </h1>
              <p className="max-w-[420px] text-base leading-relaxed text-subtle">
                Restaurants, fashion labels, event companies and product brands we’ve helped grow —
                from India to the UK.
              </p>
            </div>
          </div>
        </section>

        <Showcase />

        <section aria-label="Projects" className="px-[5%] pb-28 pt-24 border-t border-line">
          <div className="mx-auto max-w-[1320px]">
            <h2 className="mb-10 font-serif text-[clamp(30px,3.2vw,46px)] font-medium leading-none">
              Client <em className="text-wine">projects</em>
            </h2>
            <WorkGrid />
          </div>
        </section>

        <section aria-label="Brands we've worked with" className="border-y border-line px-[5%] py-14">
          <div className="mx-auto flex max-w-[1320px] flex-wrap items-center justify-between gap-x-12 gap-y-5">
            <p className="font-serif text-2xl italic text-wine">Brands we’ve worked with —</p>
            {CLIENTS.map((c) => (
              <span key={c} className="font-serif text-[28px] text-[#3a302c]">
                {c}
              </span>
            ))}
          </div>
        </section>

        <FinalCta />
      </main>
      <Footer />
    </>
  );
}

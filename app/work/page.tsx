import type { Metadata } from "next";
import Header from "@/app/Components/site/Header";
import Footer from "@/app/Components/site/Footer";
import { FinalCta } from "@/app/Components/homepage/QuotesFaqCta";
import WorkTabs from "@/app/Components/work/WorkTabs";
import TickerAndClients from "@/app/Components/homepage/TickerAndClients";

export const metadata: Metadata = {
  title: { absolute: "Our Work | Digital Marketing Case Studies | Humanverse" },
  description:
    "Client work from Humanverse: social media, photoshoots and websites for F&B, hospitality and product brands we've helped grow.",
  alternates: { canonical: "/work" },
};

export default function WorkPage() {
  return (
    <>
      <Header />
      <main className="overflow-x-hidden">
        <section className="px-[5%] pb-12 pt-16 md:pt-20">
          <div className="mx-auto flex max-w-[1320px] flex-wrap items-end justify-between gap-8">
            <div className="flex flex-col gap-6">
              <h1 className="text-[11px] font-semibold tracking-[0.3em] text-wine">
                OUR WORK — DIGITAL MARKETING CASE STUDIES
              </h1>
              <p className="font-serif text-[clamp(48px,6vw,92px)] leading-[0.95] tracking-[-0.01em]">
                Proof, <em className="text-wine">not promises.</em>
              </p>
            </div>
            <p className="max-w-[400px] text-base leading-relaxed text-subtle">
              Social media, photoshoots and websites for restaurants, hospitality and product brands
              around the world.
            </p>
          </div>
        </section>

        <WorkTabs />

        <TickerAndClients />

        <FinalCta />
      </main>
      <Footer />
    </>
  );
}

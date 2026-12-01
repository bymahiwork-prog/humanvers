import type { Metadata } from "next";
import Image from "next/image";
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

const BANNER_IMAGES = [
  "/work/photoshoots/fnb-cocktail-lineup.jpg",
  "/work/photoshoots/fnb-salmon-toast.jpg",
  "/work/photoshoots/fnb-old-fashioned.jpg",
  "/work/photoshoots/fnb-tartlets.jpg",
  "/work/photoshoots/fnb-martini-table.jpg",
];

export default function WorkPage() {
  return (
    <>
      <Header />
      <main className="overflow-x-hidden">
        <section className="relative isolate overflow-hidden bg-ink text-cream">
          <div aria-hidden className="absolute inset-0 -z-10 grid grid-cols-3 md:grid-cols-5">
            {BANNER_IMAGES.map((src, i) => (
              <div key={src} className={`relative ${i > 2 ? "hidden md:block" : ""}`}>
                <Image src={src} alt="" fill priority={i < 3} sizes="(min-width:768px) 20vw, 34vw" className="object-cover" />
              </div>
            ))}
          </div>
          <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(25,23,21,.94)_0%,rgba(25,23,21,.82)_45%,rgba(25,23,21,.35)_100%)]" />
          <div className="mx-auto flex min-h-[560px] max-w-[1320px] flex-col justify-center gap-7 px-[5%] py-24 md:min-h-[640px] xl:px-0">
            <h1 className="text-[11px] font-semibold tracking-[0.3em] text-sand">
              OUR WORK — DIGITAL MARKETING CASE STUDIES
            </h1>
            <p className="font-serif text-[clamp(52px,7vw,104px)] leading-[0.95] tracking-[-0.01em]">
              From first sip
              <br />
              to <em className="text-sand">sold out.</em>
            </p>
            <p className="max-w-[460px] text-base leading-relaxed text-cream/80 md:text-[17px]">
              Shoots, feeds, films and websites for food, drink and product brands around the world.
            </p>
            <div className="flex flex-wrap gap-3">
              <a
                href="#work-fnb"
                className="rounded-full bg-cream px-6 py-4 text-[15px] font-semibold text-wine transition-colors hover:bg-sand"
              >
                Food &amp; Beverage →
              </a>
              <a
                href="#work-product"
                className="rounded-full border border-sand px-6 py-4 text-[15px] font-semibold text-cream transition-colors hover:bg-cream hover:text-wine"
              >
                Product &amp; Lifestyle →
              </a>
            </div>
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

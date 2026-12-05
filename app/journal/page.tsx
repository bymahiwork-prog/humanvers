import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Header from "@/app/Components/site/Header";
import Footer from "@/app/Components/site/Footer";
import { FinalCta } from "@/app/Components/homepage/QuotesFaqCta";
import { JOURNAL, formatDate, journalHref } from "@/app/lib/journal";

const TITLE = "Journal: Marketing Playbooks for F&B & Product Brands";
const DESCRIPTION =
  "Practical marketing playbooks for restaurants, cafés, hospitality and D2C brands: Instagram, SEO, GEO, ads and AI video, from the Humanverse team.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: "/journal" },
  openGraph: { title: TITLE, description: DESCRIPTION, url: "/journal", images: ["/og.jpg"] },
};

export default function JournalPage() {
  const [featured, ...rest] = [...JOURNAL].sort((a, b) => b.date.localeCompare(a.date));
  return (
    <>
      <Header />
      <main id="main" className="overflow-x-hidden">
        <div className="px-[3%] py-6">
          <div className="mx-auto flex max-w-[1400px] flex-col gap-12 rounded-[28px] border border-line px-[4%] py-12 md:gap-16 md:py-16">
            <header className="flex flex-col gap-5">
              <h1 className="text-[11px] font-semibold tracking-[0.3em] text-wine">
                THE JOURNAL — MARKETING PLAYBOOKS FOR F&amp;B AND PRODUCT BRANDS
              </h1>
              <p className="max-w-[900px] font-wide text-[clamp(26px,3.4vw,48px)] font-medium uppercase leading-[1.08]">
                Notes from <span className="text-wine">the work.</span>
              </p>
              <p className="max-w-[520px] text-[15px] leading-relaxed text-muted md:text-base">
                What we’re learning from shoots, feeds, ads and search, written so you can use it straight away.
              </p>
            </header>

            {/* Featured */}
            <Link
              href={journalHref(featured.slug)}
              className="group grid overflow-hidden rounded-[24px] bg-cream-deep md:grid-cols-[minmax(0,6fr)_minmax(0,5fr)]"
            >
              <div className="relative min-h-[300px] overflow-hidden md:min-h-[440px]">
                <Image
                  src={featured.image}
                  alt={featured.imageAlt}
                  fill
                  priority
                  sizes="(min-width:768px) 55vw, 100vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>
              <div className="flex flex-col justify-center gap-5 p-7 md:p-12">
                <span className="text-[11px] font-semibold tracking-[0.3em] text-wine">
                  FEATURED · {featured.category.toUpperCase()}
                </span>
                <h2 className="font-serif text-[clamp(28px,2.8vw,40px)] leading-[1.1] transition-colors group-hover:text-wine">
                  {featured.title}
                </h2>
                <p className="text-[15px] leading-relaxed text-muted">{featured.description}</p>
                <span className="text-[13px] text-subtle">
                  {formatDate(featured.date)} · {featured.readMins} min read
                </span>
                <span className="w-fit border-b border-ink pb-1 text-[12px] font-semibold tracking-[0.2em] group-hover:border-wine group-hover:text-wine">
                  READ ARTICLE →
                </span>
              </div>
            </Link>

            {/* Rest */}
            <div className="grid gap-6 md:grid-cols-2">
              {rest.map((p) => (
                <Link key={p.slug} href={journalHref(p.slug)} className="group flex flex-col gap-4 rounded-[24px] border border-line p-4 md:p-5">
                  <div className="relative aspect-[16/10] overflow-hidden rounded-[16px]">
                    <Image
                      src={p.image}
                      alt={p.imageAlt}
                      fill
                      sizes="(min-width:768px) 45vw, 100vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </div>
                  <span className="text-[11px] font-semibold tracking-[0.3em] text-wine">{p.category.toUpperCase()}</span>
                  <h2 className="font-serif text-[clamp(24px,2.2vw,30px)] leading-[1.15] transition-colors group-hover:text-wine">
                    {p.title}
                  </h2>
                  <p className="text-[14.5px] leading-relaxed text-muted">{p.description}</p>
                  <span className="text-[13px] text-subtle">
                    {formatDate(p.date)} · {p.readMins} min read
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
        <FinalCta />
      </main>
      <Footer />
    </>
  );
}

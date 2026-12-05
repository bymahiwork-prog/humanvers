import Link from "next/link";
import Header from "@/app/Components/site/Header";
import Footer from "@/app/Components/site/Footer";
import { BUSINESS, LEGAL_LINKS } from "@/app/lib/legal";

export type LegalSection = { h2: string; paras?: React.ReactNode[]; list?: React.ReactNode[] };

export default function LegalPage({
  title,
  summary,
  sections,
  current,
}: {
  title: string;
  summary: React.ReactNode;
  sections: LegalSection[];
  current: string;
}) {
  return (
    <>
      <Header />
      <main id="main" className="overflow-x-hidden px-[5%] pb-20 pt-14 md:pt-20">
        <div className="mx-auto grid max-w-[1100px] gap-12 md:grid-cols-[220px_minmax(0,1fr)]">
          <nav aria-label="Legal pages" className="md:sticky md:top-24 md:self-start">
            <ul className="flex flex-wrap gap-x-5 gap-y-2 md:flex-col">
              {LEGAL_LINKS.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    aria-current={l.href === current ? "page" : undefined}
                    className={`text-[14px] hover:text-wine ${l.href === current ? "font-semibold text-wine" : "text-muted"}`}
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <article className="flex max-w-[720px] flex-col gap-9 text-[16px] leading-[1.75] text-ink-soft">
            <header className="flex flex-col gap-4">
              <h1 className="font-wide text-[clamp(26px,3vw,40px)] font-medium uppercase leading-[1.1] text-ink">{title}</h1>
              <p className="text-[13px] text-subtle">Last updated: {BUSINESS.lastUpdated}</p>
              <div className="rounded-[18px] bg-cream-deep p-5 text-[15.5px] text-ink">{summary}</div>
            </header>
            {sections.map((s) => (
              <section key={s.h2} className="flex flex-col gap-3">
                <h2 className="font-display text-[clamp(19px,1.8vw,22px)] font-semibold leading-tight text-ink">{s.h2}</h2>
                {s.paras?.map((p, i) => <p key={i}>{p}</p>)}
                {s.list && (
                  <ul className="flex flex-col gap-2">
                    {s.list.map((li, i) => (
                      <li key={i} className="flex gap-3">
                        <span aria-hidden className="mt-[11px] h-1.5 w-1.5 shrink-0 rounded-full bg-wine" />
                        <span>{li}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </article>
        </div>
      </main>
      <Footer />
    </>
  );
}

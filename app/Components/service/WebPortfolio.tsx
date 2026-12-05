/* eslint-disable @next/next/no-img-element -- remote screenshot service, swap for local images later */

// Websites built by Humanverse. Screenshots are pulled from WordPress mShots
// for now; drop full-page PNGs into /public/portfolio/ and set `image` to use
// your own captures instead.
const SITES = [
  { name: "Seezen Coffee House", url: "https://www.seezen.in", type: "Website · F&B", image: "/portfolio/seezen.jpg" },
  { name: "REZORA", url: "https://rezora.uk", type: "Shopify store · UK", image: "" },
  { name: "Effortless Events", url: "https://effortlessevents.in", type: "Website · Events", image: "/portfolio/effortless-events.jpg" },
  { name: "Zammaya", url: "https://zammay.vercel.app", type: "Website · Lounge & bar", image: "/portfolio/zammaya.jpg" },
];

const shot = (url: string) =>
  `/_next/image?url=${encodeURIComponent(`https://s.wordpress.com/mshots/v1/${encodeURIComponent(url)}?w=1200&h=2400&vpw=1280&vph=2560`)}&w=1200&q=75`;

export default function WebPortfolio() {
  return (
    <section id="portfolio" className="px-[5%] py-24">
      <div className="mx-auto max-w-[1320px]">
        <div className="mb-14 flex flex-wrap items-end justify-between gap-8">
          <div className="flex flex-col gap-4">
            <span className="text-xs font-semibold tracking-[0.3em] text-subtle">( PORTFOLIO )</span>
            <h2 className="font-serif text-[clamp(38px,4.4vw,64px)] font-medium leading-[1.02]">
              Websites we’ve <em className="text-wine">built</em>
            </h2>
          </div>
          <p className="max-w-[360px] text-base leading-relaxed text-subtle">
            Hover over a site to scroll through it, or open it live.
          </p>
        </div>

        <ul className="grid gap-x-8 gap-y-14 md:grid-cols-2">
          {SITES.map((s) => (
            <li key={s.url}>
              <a
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col gap-5"
              >
                {/* Browser frame */}
                <div className="overflow-hidden rounded-2xl border border-line bg-cream-deep shadow-[0_24px_50px_rgba(25,23,21,.10)] transition-shadow duration-500 group-hover:shadow-[0_30px_60px_rgba(25,23,21,.18)]">
                  <div className="flex items-center gap-2 border-b border-line bg-cream px-4 py-3">
                    <span className="h-2.5 w-2.5 rounded-full bg-line" />
                    <span className="h-2.5 w-2.5 rounded-full bg-line" />
                    <span className="h-2.5 w-2.5 rounded-full bg-line" />
                    <span className="ml-3 truncate text-xs text-subtle">{s.url.replace("https://", "")}</span>
                  </div>
                  <div className="relative h-[440px] overflow-hidden">
                    <img
                      src={s.image || shot(s.url)}
                      alt={`${s.name} website homepage`}
                      loading="lazy"
                      className="w-full text-[0px] transition-transform duration-[6000ms] ease-in-out group-hover:-translate-y-[calc(100%-440px)]"
                    />
                  </div>
                </div>
                <div className="flex items-end justify-between gap-4">
                  <div className="flex flex-col gap-1">
                    <h3 className="font-serif text-[28px] font-medium leading-tight">{s.name}</h3>
                    <span className="text-sm text-subtle">{s.type}</span>
                  </div>
                  <span className="text-[11px] font-semibold tracking-[0.3em] text-wine">VISIT SITE ↗<span className="sr-only"> (opens in a new tab)</span></span>
                </div>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

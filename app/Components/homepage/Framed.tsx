import Image from "next/image";
import Link from "next/link";

const H2 = "font-wide text-[clamp(24px,2.8vw,38px)] font-medium uppercase leading-[1.1] tracking-[0.01em]";
const FRAME = "rounded-[28px] border border-line";

const HERO_IMAGES = [
  "/work/photoshoots/fnb-coupe-cocktail.jpg",
  "/work/photoshoots/fnb-tartlets.jpg",
  "/work/photoshoots/fnb-old-fashioned.jpg",
];

const PILLARS = [
  { n: "01", title: "AI speed", body: "Research, AI video and testing, so we try more ideas than a traditional agency." },
  { n: "02", title: "Human taste", body: "Real shoots and storytelling. The part people actually feel and remember." },
  { n: "03", title: "One team", body: "Content, ads, search and websites under one roof. Nothing lost in handoffs." },
];

// Bento gallery: position classes per tile on desktop.
const GALLERY = [
  { src: "/work/photoshoots/fnb-cocktail-lineup.jpg", cls: "lg:row-span-2", alt: "Cocktail line-up from a bar photoshoot" },
  { src: "/work/grids/seezen.jpg", cls: "", alt: "Seezen Coffee House Instagram grid" },
  { src: "/work/photoshoots/fnb-terrine.jpg", cls: "", alt: "Vegetable terrine from a restaurant photoshoot" },
  { src: "/work/grids/mayfair.jpg", cls: "lg:row-span-2", alt: "Mayfair Instagram grid" },
  { src: "/work/photoshoots/fnb-martini-table.jpg", cls: "col-span-2", alt: "Cocktails on a candlelit table" },
  { src: "/work/photoshoots/fnb-croissant-tea.jpg", cls: "", alt: "Croissants and tea at a café table" },
  { src: "/work/grids/omora.jpg", cls: "", alt: "Omora Instagram grid" },
  { src: "/work/photoshoots/fnb-garnish-pinch.jpg", cls: "", alt: "A chef finishing a dish with a garnish" },
  { src: "/work/grids/monet.jpg", cls: "", alt: "Monet Instagram grid" },
];

const STORIES = [
  { client: "Effortless Events", what: "Google Ads", body: "200 conversations in the first 30 days from Google Ads." },
  { client: "Seezen", what: "Social, Meta ads & website", body: "A café feed with a clear look, Meta ads and a website to match." },
  { client: "IBCA", what: "Social media", body: "Grids, statics and reels for their Instagram." },
  { client: "REZORA", what: "Shopify store", body: "A UK cookware store built for search and AI answers from day one." },
];


// Framed hero card.
export function FramedHero() {
  return (
    <div className="bg-cream px-[3%] py-6">
      <div className={`${FRAME} mx-auto flex max-w-[1400px] flex-col gap-20 px-[4%] py-8 md:gap-24 md:py-10`}>
          {/* Hero */}
          <section className="relative isolate min-h-[560px] overflow-hidden rounded-[24px] bg-ink text-cream md:min-h-[620px]">
            <div aria-hidden className="absolute inset-0 -z-10 grid grid-cols-3">
              {HERO_IMAGES.map((src, i) => (
                <div key={src} className="relative">
                  <Image src={src} alt="" fill priority sizes="34vw" className="object-cover" />
                  {i > 0 && <span className="absolute inset-y-0 left-0 w-px bg-ink/60" />}
                </div>
              ))}
            </div>
            <div
              aria-hidden
              className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(25,23,21,.85)_0%,rgba(25,23,21,.35)_45%,rgba(25,23,21,.9)_100%)]"
            />
            <div className="flex min-h-[560px] flex-col justify-between gap-10 p-7 md:min-h-[620px] md:p-12">
              <div className="flex max-w-[760px] flex-col gap-4">
                <h1 className="font-wide text-[clamp(30px,4.2vw,58px)] font-medium uppercase leading-[1.05]">
                  AI-powered marketing,
                  <span className="block text-[0.55em] leading-[1.25] text-sand">that feels human.</span>
                </h1>
                <p className="max-w-[440px] text-[15px] leading-relaxed text-cream/85 md:text-base">
                  Social media, photoshoots, ads, search and websites for F&amp;B, hospitality and product brands
                  worldwide.
                </p>
              </div>
              <div className="flex flex-col gap-4">
                <p className="text-sm text-cream/80">Free 20-minute audit on your first call</p>
                <Link
                  href="/contact"
                  className="w-fit rounded-full bg-wine px-8 py-4 text-[13px] font-semibold tracking-[0.2em] text-cream transition-colors hover:bg-wine-deep"
                >
                  BOOK A FREE AUDIT
                </Link>
              </div>
            </div>
          </section>
      </div>
    </div>
  );
}

// Framed block: who we are, work gallery, client stories.
export function FramedProof() {
  return (
    <div className="bg-cream px-[3%] py-6">
      <div className={`${FRAME} mx-auto flex max-w-[1400px] flex-col gap-20 px-[4%] py-12 md:gap-28 md:py-16`}>
          {/* Who we are */}
          <section className="grid gap-8 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-12">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[20px] md:aspect-auto md:min-h-[460px]">
              <Image src="/about/bts-studio-shoot.jpg" alt="A Humanverse studio shoot" fill sizes="(min-width:768px) 40vw, 100vw" className="object-cover" />
            </div>
            <div className="flex flex-col gap-6">
              <h2 className={H2}>Who we are</h2>
              <p className="font-serif text-[clamp(22px,2vw,28px)] italic leading-snug text-wine">
                “Marketing is not just posting. It’s how your brand makes people feel.”
              </p>
              <p className="max-w-[560px] text-[15px] leading-relaxed text-muted">
                Humanverse is an AI-powered digital marketing agency founded by Mahi &amp; Mayank. We plan, shoot,
                post, advertise and build websites for brands that want to look as good as they actually are.
              </p>
              <Link href="/about" className="w-fit border-b border-ink pb-1 text-[12px] font-semibold tracking-[0.2em] hover:border-wine hover:text-wine">
                MORE ABOUT US →
              </Link>
              <div className="mt-2 grid gap-3 sm:grid-cols-3">
                {PILLARS.map((p) => (
                  <div key={p.n} className="flex flex-col gap-3 rounded-[18px] border border-line p-5">
                    <div className="flex items-baseline justify-between">
                      <h3 className="font-wide text-[13px] font-medium uppercase tracking-[0.04em] text-wine">{p.title}</h3>
                      <span className="text-[11px] text-subtle">{p.n}</span>
                    </div>
                    <p className="text-[13.5px] leading-relaxed text-muted">{p.body}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Gallery */}
          <section className="flex flex-col gap-8">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <h2 className={H2}>Our work</h2>
              <Link href="/work" className="border-b border-ink pb-1 text-[12px] font-semibold tracking-[0.2em] hover:border-wine hover:text-wine">
                SEE ALL WORK →
              </Link>
            </div>
            <div className="grid auto-rows-[160px] grid-cols-2 gap-3 md:auto-rows-[200px] lg:grid-cols-4">
              {GALLERY.map((g) => (
                <div key={g.src} className={`relative overflow-hidden rounded-[16px] ${g.cls}`}>
                  <Image src={g.src} alt={g.alt} fill sizes="(min-width:1024px) 25vw, 50vw" className="object-cover transition-transform duration-500 hover:scale-[1.04]" />
                </div>
              ))}
            </div>
          </section>

          {/* Client stories */}
          <section className="flex flex-col gap-8">
            <h2 className={H2}>What we did for them</h2>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {STORIES.map((s) => (
                <article key={s.client} className="relative flex flex-col gap-4 overflow-hidden rounded-[18px] border border-line p-6">
                  <span aria-hidden className="absolute right-0 top-0 h-10 w-10 rounded-bl-[18px] bg-cream-deep" />
                  <div className="flex items-center gap-3">
                    <span aria-hidden className="grid h-10 w-10 place-items-center rounded-full bg-wine font-serif text-lg italic text-cream">
                      {s.client[0]}
                    </span>
                    <div>
                      <h3 className="text-[15px] font-semibold">{s.client}</h3>
                      <p className="text-[11px] font-semibold tracking-[0.15em] text-wine">{s.what.toUpperCase()}</p>
                    </div>
                  </div>
                  <p className="text-[14px] leading-relaxed text-muted">{s.body}</p>
                </article>
              ))}
            </div>
          </section>

      </div>
    </div>
  );
}

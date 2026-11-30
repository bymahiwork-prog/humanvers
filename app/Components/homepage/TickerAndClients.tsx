import { CLIENTS, SERVICES } from "@/app/lib/site";

const ticker = SERVICES.map((s) => s.short);

export default function TickerAndClients() {
  return (
    <>
      <section
        aria-label="Our services"
        className="mx-[-2%] my-5 -rotate-[1.5deg] overflow-hidden bg-wine py-6 text-cream"
      >
        <div className="animate-marquee flex w-max gap-12 whitespace-nowrap font-display text-[clamp(28px,3vw,40px)] font-bold">
          {[...ticker, ...ticker].map((t, i) => (
            <span key={i} className="flex items-center gap-12" aria-hidden={i >= ticker.length}>
              {t}
              <span className="accent text-sand" aria-hidden="true">✦</span>
            </span>
          ))}
        </div>
      </section>

      <section aria-label="Clients" className="px-[5%] pb-10 pt-18">
        <div className="mx-auto flex max-w-[1320px] flex-wrap items-center justify-between gap-x-14 gap-y-6">
          <p className="accent text-[30px] text-wine">Brands we’ve grown —</p>
          {CLIENTS.map((c, i) => (
            <span
              key={c}
              className={
                i % 2
                  ? "font-serif text-[32px] font-semibold text-[#3a302c]"
                  : "font-display text-[26px] font-extrabold uppercase tracking-[0.12em] text-[#3a302c]"
              }
            >
              {c}
            </span>
          ))}
        </div>
      </section>
    </>
  );
}

import { CLIENTS, SERVICES } from "@/app/lib/site";

const services = SERVICES.map((s) => s.title);

export default function TickerAndClients() {
  return (
    <>
      {/* Quiet services line */}
      <section aria-label="Our services" className="overflow-hidden border-y border-line bg-cream-deep py-5">
        <div className="animate-marquee-slow flex w-max whitespace-nowrap">
          {[...services, ...services, ...services, ...services].map((t, i) => (
            <span
              key={i}
              aria-hidden={i >= services.length}
              className="flex items-center font-serif text-[22px] italic text-[#3a302c]"
            >
              <span className="px-8">{t}</span>
              <span className="text-wine" aria-hidden="true">·</span>
            </span>
          ))}
        </div>
      </section>

      {/* Clients */}
      <section aria-label="Clients" className="px-[5%] py-24">
        <div className="mx-auto max-w-[1320px]">
          <div className="mb-12 flex items-center gap-6">
            <span className="h-px flex-1 bg-line" />
            <h2 className="text-[11px] font-semibold tracking-[0.3em] text-subtle">TRUSTED BY BRANDS WE’VE GROWN</h2>
            <span className="h-px flex-1 bg-line" />
          </div>
          <ul className="grid grid-cols-2 border-l border-t border-line md:grid-cols-4">
            {CLIENTS.map((c) => (
              <li
                key={c}
                className="flex h-28 items-center justify-center border-b border-r border-line px-4 text-center font-serif text-[clamp(20px,1.9vw,26px)] text-[#3a302c] transition-colors duration-500 hover:bg-cream-deep hover:text-wine"
              >
                {c}
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}

/* eslint-disable @next/next/no-img-element -- small static logos in a loop */
import { CLIENT_LOGOS } from "@/app/lib/site";

export default function TickerAndClients() {
  const loop = [...CLIENT_LOGOS, ...CLIENT_LOGOS, ...CLIENT_LOGOS, ...CLIENT_LOGOS];
  return (
    <section aria-label="Clients" className="pause-on-hover overflow-hidden bg-wine py-7">
      <h2 className="sr-only">Brands we’ve worked with</h2>
      <ul className="animate-marquee-slow flex w-max items-center whitespace-nowrap">
        {loop.map((c, i) => (
          <li
            key={i}
            aria-hidden={i >= CLIENT_LOGOS.length}
            className="flex items-center"
          >
            <span className="flex h-14 items-center px-12 opacity-85 transition-opacity hover:opacity-100">
              {c.src ? (
                <img src={c.src} alt={c.name} width={c.w} height={56} className="h-14 w-auto" />
              ) : (
                <span className="font-serif text-[26px] text-cream">{c.name}</span>
              )}
            </span>
            <span className="text-sand" aria-hidden="true">·</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

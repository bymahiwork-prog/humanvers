import { STEPS } from "@/app/lib/site";

const stepOffsets = ["lg:mt-0", "lg:mt-10", "lg:mt-20", "lg:mt-30", "lg:mt-40"];

export function Process() {
  return (
    <section className="px-[5%] py-30">
      <div className="mx-auto max-w-[1320px]">
        <h2 className="mb-16 font-display text-[clamp(34px,4.2vw,60px)] font-extrabold leading-[0.95] tracking-[-0.03em]">
          How we <span className="accent text-wine">grow you</span>
        </h2>
        <ol className="flex flex-wrap">
          {STEPS.map((s, i) => (
            <li
              key={s.title}
              className={`flex flex-[1_1_220px] flex-col gap-3.5 border-l border-line px-6 pb-6 ${stepOffsets[i]}`}
            >
              <span className="font-serif text-[72px] font-medium leading-[0.8] text-wine" aria-hidden="true">
                {s.n}
              </span>
              <h3 className="font-display text-[26px] font-bold">{s.title}</h3>
              <p className="text-[15px] leading-relaxed text-muted">{s.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function Founder() {
  return (
    <section id="about" className="bg-cream-deep px-[5%] py-30">
      <div className="mx-auto flex max-w-[1320px] flex-wrap items-center gap-18">
        <div className="relative flex flex-[1_1_340px] justify-center">
          {/* TODO: founder photo */}
          <div className="flex h-[520px] w-full max-w-[400px] items-center justify-center rounded-t-[220px] rounded-b-xl bg-wine text-sm text-sand">
            Founder photo — Mahi
          </div>
          <span className="absolute -bottom-5 left-0 -rotate-[4deg] rounded-full bg-ink px-5 py-3 text-sm font-semibold text-cream">
            Founder, Humanverse
          </span>
        </div>
        <div className="flex min-w-0 flex-[999_1_480px] flex-col gap-7">
          <h2 className="text-xs font-bold tracking-[0.2em] text-wine">WHY HUMANVERSE</h2>
          <blockquote className="flex flex-col gap-6">
            <span className="h-14 font-serif text-[160px] leading-[0.5] text-wine" aria-hidden="true">
              “
            </span>
            <p className="accent text-[clamp(24px,2.4vw,34px)] leading-[1.2] text-ink">
              I started Humanverse because I kept seeing great restaurants and brands lose to louder
              competitors online. AI lets us move faster and test more than a traditional agency — but
              it’s the human part, the taste and the story, that makes people choose you.
            </p>
          </blockquote>
          <p className="font-display text-xl font-bold">
            Mahika Aswani <span className="font-sans text-base font-normal text-subtle">· Founder</span>
          </p>
        </div>
      </div>
    </section>
  );
}

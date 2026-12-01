import { STEPS } from "@/app/lib/site";

const stepOffsets = ["lg:mt-0", "lg:mt-6", "lg:mt-12", "lg:mt-18", "lg:mt-24"];

export function Process() {
  return (
    <section className="px-[5%] py-14 md:py-20">
      <div className="mx-auto max-w-[1320px]">
        <h2 className="mb-10 font-display text-[clamp(34px,4.2vw,60px)] font-extrabold leading-[0.95] tracking-[-0.03em]">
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

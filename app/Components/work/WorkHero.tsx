import Image from "next/image";

export default function WorkHero() {
  return (
    <section className="relative overflow-hidden bg-[#FAFAFA]">

      {/* Background Glow */}
      <div className="absolute right-[-10%] top-[-10%] h-[700px] w-[700px] rounded-full bg-violet-300/20 blur-[180px]" />

      <div className="relative mx-auto flex min-h-[92vh] max-w-[1500px] items-center px-8 pt-24 pb-20 lg:px-16">

        {/* Left Content */}

        <div className="z-10 w-full lg:w-1/2">

          <div className="mb-8 flex items-center gap-3">

            <div className="h-px w-10 bg-violet-500" />

            <span className="text-[11px] font-semibold uppercase tracking-[0.35em] text-violet-500">
              Selected Work
            </span>

          </div>

          <h1 className="font-serif text-[78px] leading-[0.92] tracking-[-0.03em] text-[#111111] lg:text-[96px]">

            Marketing
            <br />

            Systems.
            <br />

            Built.
            Measured.
            <br />

            <span className="italic text-violet-600">
              Proven.
            </span>

          </h1>

          <div className="mt-14 flex items-center gap-5">

            <button className="flex h-14 w-14 items-center justify-center rounded-full border border-violet-300 text-xl transition hover:bg-violet-600 hover:text-white">

              →

            </button>

            <span className="text-xs font-medium uppercase tracking-[0.28em] text-zinc-600">
              Scroll To Explore
            </span>

          </div>

        </div>

        {/* Right */}

        <div className="relative hidden w-1/2 items-center justify-center lg:flex">

          {/* Decorative Orbit */}

          <div className="absolute h-[520px] w-[520px] rounded-full border border-violet-100" />

          <div className="absolute h-[400px] w-[400px] rounded-full border border-violet-100/70" />

          <div className="absolute h-[300px] w-[300px] rounded-full border border-violet-100/50" />

          {/* Crystal */}

          <Image
            src="/crystal.png"
            alt="Crystal"
            width={420}
            height={420}
            priority
            className="relative z-10 object-contain"
          />

        </div>

      </div>
    </section>
  );
}

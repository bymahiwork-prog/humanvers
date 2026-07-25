import Image from "next/image";

export default function ServicesHero() {
  return (
    <section className="relative overflow-hidden bg-[#FAFAFA]">

      {/* Glow */}
      <div className="absolute right-0 top-0 h-[900px] w-[900px] rounded-full bg-violet-400/10 blur-[180px]" />

      <div className="relative mx-auto flex min-h-[90vh] max-w-[1500px] items-center px-8 lg:px-16">

        {/* LEFT */}

        <div className="w-full lg:w-1/2">

          <div className="mb-8 flex items-center gap-3">

            <div className="h-px w-12 bg-violet-500" />

            <span className="text-xs font-semibold uppercase tracking-[0.35em] text-violet-500">
              Our Services
            </span>

          </div>

          <h1 className="font-serif text-[84px] leading-[0.95] tracking-tight text-zinc-900">

            AI-Powered.

            <br />

            Human-Led.

            <br />

            <span className="text-violet-600">
              Results-Driven.
            </span>

          </h1>

          <p className="mt-10 max-w-xl text-[22px] leading-10 text-zinc-600">

            We combine the intelligence of AI with human creativity
            to build marketing systems that don't just generate
            attention — they drive real business growth.

          </p>

        </div>

        {/* RIGHT */}

        <div className="relative hidden w-1/2 items-center justify-center lg:flex">

          {/* Orbit */}

          <div className="absolute h-[720px] w-[720px] rounded-full border border-violet-200/40" />

          <div className="absolute h-[600px] w-[600px] rounded-full border border-violet-200/30" />

          <div className="absolute h-[480px] w-[480px] rounded-full border border-violet-200/20" />

          <div className="absolute h-[360px] w-[360px] rounded-full border border-violet-200/10" />

          {/* Center Glow */}

          <div className="absolute h-[280px] w-[280px] rounded-full bg-violet-400/20 blur-[120px]" />

          {/* Center Icon */}

          <Image
            src="/hero-star.png"
            alt="Humanverse"
            width={90}
            height={90}
            className="relative z-10"
          />

          {/* Orbit Dots */}

          <div className="absolute left-[15%] top-[28%] h-2 w-2 rounded-full bg-violet-500" />

          <div className="absolute right-[18%] top-[18%] h-2 w-2 rounded-full bg-violet-500" />

          <div className="absolute left-[28%] bottom-[24%] h-2 w-2 rounded-full bg-violet-500" />

          <div className="absolute right-[12%] bottom-[34%] h-2 w-2 rounded-full bg-violet-500" />

        </div>

      </div>

    </section>
  );
}

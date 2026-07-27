import Image from "next/image";

export default function AboutHero() {
  return (
    <section className="relative min-h-screen overflow-hidden bg-[#050505] text-white">

      {/* Purple Ambient Glow */}
      <div className="absolute right-[-180px] top-[-100px] h-[900px] w-[900px] rounded-full bg-violet-600/20 blur-[220px]" />

      {/* Main Container */}
      <div className="relative z-10 mx-auto flex min-h-screen max-w-[1550px] items-center justify-between px-8 pt-28 pb-16 lg:px-16">

        {/* LEFT CONTENT */}

        <div className="w-full lg:w-[48%]">

          {/* Label */}

          <div className="mb-10 flex items-center gap-4">

            <span className="text-sm font-medium text-violet-500">
              01
            </span>

            <div className="h-px w-12 bg-violet-500" />

            <span className="text-[11px] uppercase tracking-[0.35em] text-zinc-400">
              About Us
            </span>

          </div>

          {/* Heading */}

          <h1 className="font-serif text-[70px] leading-[0.9] tracking-[-0.05em] lg:text-[92px]">

            We don't follow

            <br />

            the future.

            <br />

            <span className="italic text-violet-500">
              We build it.
            </span>

          </h1>

          {/* Bottom Text */}

          <div className="mt-16 flex items-center gap-4">

            <p className="text-[11px] uppercase tracking-[0.32em] text-zinc-400">

              AI-POWERED. HUMAN-LED. RESULTS-DRIVEN.

            </p>

            <div className="h-2 w-2 rounded-full bg-violet-500" />

          </div>

        </div>

        {/* RIGHT IMAGE */}

        <div className="relative hidden w-[52%] items-center justify-center lg:flex">

          {/* Soft Glow */}

          <div className="absolute h-[650px] w-[650px] rounded-full bg-violet-500/20 blur-[160px]" />

          {/* Portal */}

          <Image
            src="/about-portal.png"
            alt="Humanverse Portal"
            width={700}
            height={900}
            priority
            className="relative z-20 object-contain"
          />

        </div>

      </div>

      {/* Bottom Fade */}

      <div className="absolute bottom-0 left-0 h-40 w-full bg-gradient-to-t from-[#050505] to-transparent" />

    </section>
  );
}

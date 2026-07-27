import Image from "next/image";

export default function AboutHero() {
  return (
    <section className="relative overflow-hidden bg-[#050505] text-white">
      {/* Background Glow */}
      <div className="absolute right-[-250px] top-[-150px] h-[900px] w-[900px] rounded-full bg-violet-500/20 blur-[180px]" />

      {/* Hero Container */}
      <div className="relative mx-auto flex min-h-screen max-w-[1600px] items-center px-8 pt-28 pb-20 lg:px-16">

        {/* Left Content */}
        <div className="relative z-10 w-full lg:w-1/2">

          {/* Section Label */}
          <div className="mb-12 flex items-center gap-4">

            <span className="text-sm font-medium text-violet-500">
              01
            </span>

            <div className="h-px w-14 bg-violet-500" />

            <span className="text-xs uppercase tracking-[0.35em] text-zinc-400">
              About Us
            </span>

          </div>

          {/* Heading */}
          <h1 className="font-serif text-[72px] leading-[0.9] tracking-[-0.04em] lg:text-[92px]">

            We don't follow

            <br />

            the future.

            <br />

            <span className="italic text-violet-500">

              We build it.

            </span>

          </h1>

          {/* Tagline */}
          <div className="mt-14 flex items-center gap-4">

            <p className="text-xs font-medium uppercase tracking-[0.28em] text-zinc-400">

              AI-Powered. Human-Led. Results-Driven.

            </p>

            <div className="h-2 w-2 rounded-full bg-violet-500" />

          </div>

        </div>

        {/* Right Side */}
        <div className="relative hidden w-1/2 items-center justify-center lg:flex">

          {/* Main Glow */}
          <div className="absolute h-[650px] w-[650px] rounded-full bg-violet-500/20 blur-[140px]" />

          {/* Orbital Ring */}
          <div className="absolute h-[600px] w-[600px] rounded-full border border-violet-400/10" />

          {/* Portal Image */}
          <Image
            src="/about-portal.png"
            alt="Humanverse Portal"
            width={650}
            height={850}
            priority
            className="relative z-10 object-contain drop-shadow-[0_0_70px_rgba(139,92,246,0.45)]"
          />

        </div>

      </div>

      {/* Bottom Gradient */}
      <div className="absolute bottom-0 left-0 h-40 w-full bg-gradient-to-t from-black to-transparent" />
    </section>
  );
}

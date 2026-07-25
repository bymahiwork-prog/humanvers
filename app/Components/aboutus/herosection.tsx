import Image from "next/image";

export default function AboutHero() {
  return (
    <section className="relative overflow-hidden bg-[#050505] text-white">

      {/* Background Glow */}

      <div className="absolute right-0 top-0 h-[900px] w-[900px] rounded-full bg-violet-600/15 blur-[180px]" />

      <div className="mx-auto flex min-h-screen max-w-[1550px] items-center px-8 lg:px-16">

        {/* LEFT */}

        <div className="relative z-10 w-full lg:w-1/2">

          <div className="mb-10 flex items-center gap-4">

            <span className="text-sm text-violet-500">
              01
            </span>

            <div className="h-px w-14 bg-violet-500" />

            <span className="text-xs uppercase tracking-[0.35em] text-zinc-400">
              About Us
            </span>

          </div>

          <h1 className="font-serif text-[84px] leading-[0.92] tracking-[-0.04em]">

            We don't follow

            <br />

            the future.

            <br />

            <span className="italic text-violet-500">

              We build it.

            </span>

          </h1>

          <p className="mt-12 text-sm uppercase tracking-[0.28em] text-zinc-400">

            AI-Powered. Human-Led. Results-Driven.

          </p>

          <div className="mt-6 h-2 w-2 rounded-full bg-violet-500" />

        </div>

        {/* RIGHT */}

        <div className="relative hidden w-1/2 justify-center lg:flex">

          <Image
            src="/about-portal.png"
            alt="About Humanverse"
            width={650}
            height={850}
            priority
            className="relative z-10 object-contain"
          />

        </div>

      </div>

    </section>
  );
}

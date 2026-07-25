import Image from "next/image";
import Link from "next/link";

export default function FeaturedProject() {
  return (
    <section className="bg-black text-white">

      <div className="mx-auto max-w-[1600px] border-t border-zinc-800">

        <div className="grid lg:grid-cols-[28%_50%_22%]">

          {/* Left */}

          <div className="flex flex-col justify-between p-12">

            <div>

              <p className="mb-8 text-sm text-violet-400">
                01
              </p>

              <h2 className="font-serif text-6xl leading-none">
                SEEZEN
              </h2>

              <p className="mt-2 font-serif text-3xl italic text-zinc-300">
                Coffee House & Kitchen
              </p>

            </div>

            <div className="mt-16 space-y-5 text-sm uppercase tracking-[0.25em]">

              <div className="flex justify-between border-b border-zinc-800 pb-3">
                <span>Brand Identity</span>
                <span className="text-violet-500">+</span>
              </div>

              <div className="flex justify-between border-b border-zinc-800 pb-3">
                <span>Website</span>
                <span className="text-violet-500">+</span>
              </div>

              <div className="flex justify-between border-b border-zinc-800 pb-3">
                <span>SEO</span>
                <span className="text-violet-500">+</span>
              </div>

              <div className="flex justify-between border-b border-zinc-800 pb-3">
                <span>Social Media</span>
                <span className="text-violet-500">+</span>
              </div>

            </div>

          </div>

          {/* Center Image */}

          <div className="relative h-[700px] overflow-hidden">

            <Image
              src="/seezen-work.jpg"
              alt="Seezen"
              fill
              className="object-cover transition duration-700 hover:scale-105"
            />

          </div>

          {/* Right */}

          <div className="flex flex-col justify-between p-12">

            <div>

              <p className="mb-10 text-sm uppercase tracking-[0.3em] text-violet-400">
                Results
              </p>

              <div>

                <h3 className="font-serif text-6xl">
                  +168%
                </h3>

                <p className="mt-3 text-zinc-400">
                  Organic Traffic Growth
                </p>

              </div>

              <div className="mt-16">

                <h3 className="font-serif text-6xl">
                  +93%
                </h3>

                <p className="mt-3 text-zinc-400">
                  Increase in Website Leads
                </p>

              </div>

            </div>

            <Link
              href="#"
              className="mt-12 inline-flex items-center gap-6"
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-full border border-violet-500 text-violet-400 transition hover:bg-violet-600 hover:text-white">
                →
              </div>

              <span className="text-sm uppercase tracking-[0.3em]">
                View Case Study
              </span>

            </Link>

          </div>

        </div>

      </div>

    </section>
  );
}

import Image from "next/image";

export default function HeroSphere() {
  return (
    <div className="relative flex items-center justify-center">

      {/* Purple Glow */}
      <div className="absolute h-[650px] w-[650px] rounded-full bg-violet-500/20 blur-[120px]" />

      {/* Sphere */}
      <div className="relative z-10 animate-float">
        <Image
          src="/hero-sphere.png"
          alt="Humanverse AI Sphere"
          width={600}
          height={600}
          priority
          className="h-auto w-full max-w-[520px] select-none"
        />
      </div>

    </div>
  );
}

import Image from "next/image";
import Link from "next/link";

interface ServiceCardProps {
  icon: string;
  title: string;
  description: string;
}

export default function ServiceCard({
  icon,
  title,
  description,
}: ServiceCardProps) {
  return (
    <div
      className="
        group
        rounded-[28px]
        border
        border-[#ECECEC]
        bg-white
        p-10
        transition-all
        duration-300
        hover:-translate-y-2
        hover:border-[#8B5CF6]
        hover:shadow-[0_20px_50px_rgba(139,92,246,0.08)]
      "
    >
      {/* Icon */}
      <div className="mb-8 flex h-16 w-16 items-center justify-center rounded-full bg-[#F5F3FF]">
        <Image
          src={icon}
          alt={title}
          width={28}
          height={28}
        />
      </div>

      {/* Title */}
      <h3 className="font-serif text-[36px] leading-tight text-black">
        {title}
      </h3>

      {/* Description */}
      <p className="mt-5 text-[17px] leading-8 text-[#666]">
        {description}
      </p>

      {/* Button */}
      <Link
        href="#"
        className="mt-12 inline-flex items-center gap-2 text-sm font-semibold text-black transition hover:text-[#7C5CFF]"
      >
        Learn More →

      </Link>
    </div>
  );
}

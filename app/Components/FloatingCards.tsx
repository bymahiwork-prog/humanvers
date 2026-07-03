export default function FloatingCards() {
  const cards = [
  {
    title: "AI Automation",
    className:
      "top-2 left-1/2 -translate-x-1/2",
  },

  {
    title: "SEO",
    className:
      "top-[34%] left-[6%]",
  },

  {
    title: "Strategy",
    className:
      "top-[28%] right-[4%]",
  },

  {
    title: "Content",
    className:
      "top-[60%] right-[2%]",
  },

  {
    title: "Analytics",
    className:
      "bottom-[12%] right-[10%]",
  },

  {
    title: "Paid Ads",
    className:
      "bottom-[28%] left-[8%]",
  },
];
  return (
    <>
      {cards.map((card) => (
        <div
          key={card.title}
          className={`absolute ${card.className}
          rounded-2xl
          border
          border-zinc-200
          bg-white/90
          backdrop-blur-md
          px-5
          py-3
          shadow-xl
          transition-all
          duration-300
          hover:-translate-y-1
          hover:shadow-2xl`}
        >
          <p className="text-sm font-medium text-zinc-800">
            {card.title}
          </p>
        </div>
      ))}
    </>
  );
}

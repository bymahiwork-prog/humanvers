export default function FloatingCards() {
  const cards = [
    {
      title: "AI Automation",
      className: "top-2 left-1/2 -translate-x-1/2",
    },
    {
      title: "SEO",
      className: "top-1/3 -left-8",
    },
    {
      title: "Strategy",
      className: "top-1/4 -right-8",
    },
    {
      title: "Content",
      className: "top-1/2 -right-12",
    },
    {
      title: "Analytics",
      className: "bottom-16 right-4",
    },
    {
      title: "Paid Ads",
      className: "bottom-24 -left-6",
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

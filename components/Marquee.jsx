export default function Marquee({ items }) {
  const row = [...items, ...items];
  return (
    <div className="marquee overflow-hidden border-y border-plum/10 bg-plum py-4 text-cream">
      <div className="marquee-track">
        {row.map((item, i) => (
          <span key={`${item}-${i}`} className="flex items-center gap-6 px-6 font-display text-lg md:text-xl">
            {item}
            <span className="h-1.5 w-1.5 rounded-full bg-rose" />
          </span>
        ))}
      </div>
    </div>
  );
}

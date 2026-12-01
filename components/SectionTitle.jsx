export default function SectionTitle({ eyebrow, title, light = false, className = "" }) {
  return (
    <div className={`max-w-3xl ${className}`}>
      <p className={`eyebrow reveal mb-5 inline-flex items-center gap-3 ${light ? "text-gold" : "text-rose"}`}>
        <span className={`h-px w-8 ${light ? "bg-gold" : "bg-rose"}`} />
        {eyebrow}
      </p>
      <h2 className={`h-section reveal font-display ${light ? "text-cream" : "text-plum"}`} data-delay="0.08">
        {title}
      </h2>
    </div>
  );
}

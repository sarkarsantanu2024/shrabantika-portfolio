import SectionTitle from "./SectionTitle.jsx";

export default function Education({ education }) {
  return (
    <section id="education" className="bg-cream-soft py-24 md:py-32">
      <div className="mx-auto max-w-[1440px] px-5 lg:px-10">
        <SectionTitle eyebrow={education.eyebrow} title={education.title} />
        <div className="reveal-group mt-12 grid gap-4 md:grid-cols-2">
          {education.items.map((e) => (
            <div key={e.degree} className="reveal-item reveal flex gap-5 rounded-3xl bg-white p-6 shadow-card">
              <span className="font-display text-3xl text-rose">{e.year}</span>
              <div>
                <h3 className="font-display text-xl leading-tight text-plum">{e.degree}</h3>
                <p className="mt-1 text-sm font-semibold text-plum-soft">{e.school}</p>
                {e.note && <p className="mt-2 text-sm text-plum-mute">{e.note}</p>}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

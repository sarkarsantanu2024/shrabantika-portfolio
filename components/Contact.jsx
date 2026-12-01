import SectionTitle from "./SectionTitle.jsx";

export default function Contact({ contact }) {
  return (
    <section id="contact" className="relative overflow-hidden py-24 md:py-32">
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 animate-blob bg-rose-blush opacity-60 blur-3xl" />
      <div className="relative mx-auto max-w-[1440px] px-5 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-[1fr_1fr]">
          <div>
            <SectionTitle eyebrow={contact.eyebrow} title={contact.title} />
            <p className="reveal mt-6 max-w-lg text-lg leading-[1.85] text-plum-soft">{contact.text}</p>
            <a href={`mailto:${contact.email}`} className="reveal mt-8 inline-block font-display text-2xl text-plum underline decoration-rose decoration-2 underline-offset-8 transition-colors hover:text-rose md:text-4xl">
              {contact.email}
            </a>
          </div>

          <div className="reveal-group grid gap-4 sm:grid-cols-2">
            <a href={`tel:${contact.phones[0].replace(/\s/g, "")}`} className="reveal-item reveal group rounded-3xl bg-white p-6 shadow-card transition-transform hover:-translate-y-1">
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-rose-blush text-rose"><span className="material-icons-round">call</span></span>
              <p className="eyebrow mt-5 text-plum-mute">Phone</p>
              {contact.phones.map((p) => <p key={p} className="font-display text-xl text-plum">{p}</p>)}
            </a>
            <a href={contact.whatsapp} target="_blank" rel="noopener" className="reveal-item reveal group rounded-3xl bg-plum p-6 text-cream shadow-card transition-transform hover:-translate-y-1">
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-teal text-white"><span className="material-icons-round">chat</span></span>
              <p className="eyebrow mt-5 text-cream/60">WhatsApp</p>
              <p className="font-display text-xl">Message me</p>
              <p className="mt-1 text-sm text-cream/70">Fastest way to reach me</p>
            </a>
            <div className="reveal-item reveal rounded-3xl bg-white p-6 shadow-card">
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gold-soft text-gold"><span className="material-icons-round">place</span></span>
              <p className="eyebrow mt-5 text-plum-mute">Location</p>
              <p className="font-display text-xl text-plum">{contact.location}</p>
            </div>
            <div className="reveal-item reveal rounded-3xl bg-teal-soft p-6">
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white text-teal"><span className="material-icons-round">favorite</span></span>
              <p className="eyebrow mt-5 text-plum-mute">Off the clock</p>
              <p className="font-display text-xl text-plum">{contact.hobbies.join(" · ")}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

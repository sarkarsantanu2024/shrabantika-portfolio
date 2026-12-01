"use client";
import { useEffect, useRef } from "react";
import SectionTitle from "./SectionTitle.jsx";

const TONE = {
  rose: { chip: "bg-rose-blush text-rose-deep", icon: "bg-rose text-white" },
  teal: { chip: "bg-teal-soft text-teal", icon: "bg-teal text-white" },
  gold: { chip: "bg-gold-soft text-[#9a6412]", icon: "bg-gold text-white" },
};

export default function Skills({ skills }) {
  const ref = useRef(null);

  useEffect(() => {
    let ctx;
    (async () => {
      const { default: gsap } = await import("gsap");
      const { ScrollTrigger } = await import("gsap/ScrollTrigger");
      gsap.registerPlugin(ScrollTrigger);
      ctx = gsap.context(() => {
        ref.current.querySelectorAll("[data-bar]").forEach((bar) => {
          gsap.fromTo(bar, { scaleX: 0 }, { scaleX: 1, duration: 1.3, ease: "power3.out", scrollTrigger: { trigger: bar, start: "top 90%", once: true } });
        });
      }, ref);
    })();
    return () => ctx?.revert();
  }, []);

  return (
    <section id="skills" ref={ref} className="relative overflow-hidden bg-plum py-24 text-cream md:py-32">
      <div className="pointer-events-none absolute -right-40 -top-40 h-[520px] w-[520px] rounded-full bg-rose/20 blur-3xl" data-parallax="60" />
      <div className="pointer-events-none absolute -left-40 bottom-0 h-[420px] w-[420px] rounded-full bg-teal/20 blur-3xl" data-parallax="-40" />

      <div className="relative mx-auto max-w-[1440px] px-5 lg:px-10">
        <SectionTitle eyebrow={skills.eyebrow} title={skills.title} light />

        <div className="reveal-group mt-14 grid gap-5 md:grid-cols-3">
          {skills.groups.map((g) => (
            <div key={g.name} className="reveal-item reveal rounded-3xl border border-white/10 bg-white/5 p-7 backdrop-blur transition-colors hover:bg-white/10">
              <span className={`flex h-12 w-12 items-center justify-center rounded-2xl ${TONE[g.tone].icon}`}>
                <span className="material-icons-round">{g.icon}</span>
              </span>
              <h3 className="mt-5 font-display text-2xl">{g.name}</h3>
              <ul className="mt-5 flex flex-wrap gap-2">
                {g.items.map((item) => (
                  <li key={item} className={`rounded-full px-3 py-1.5 text-sm font-semibold ${TONE[g.tone].chip}`}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="reveal mt-10 grid gap-6 rounded-3xl border border-white/10 bg-white/5 p-7 md:grid-cols-3">
          {skills.languages.map((l) => (
            <div key={l.name}>
              <div className="flex items-baseline justify-between">
                <span className="font-display text-xl">{l.name}</span>
                <span className="text-xs font-bold uppercase tracking-[0.15em] text-cream/60">{l.level}</span>
              </div>
              <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-white/10">
                <div data-bar className="h-full origin-left rounded-full bg-gradient-to-r from-rose to-gold" style={{ width: `${l.pct}%` }} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

"use client";
import { useEffect, useRef } from "react";
import SectionTitle from "./SectionTitle.jsx";

const TONE = {
  rose: "bg-rose",
  teal: "bg-teal",
  gold: "bg-gold",
  plum: "bg-plum",
};

export default function Experience({ experience }) {
  const ref = useRef(null);

  useEffect(() => {
    let ctx;
    (async () => {
      const { default: gsap } = await import("gsap");
      const { ScrollTrigger } = await import("gsap/ScrollTrigger");
      gsap.registerPlugin(ScrollTrigger);
      ctx = gsap.context(() => {
        gsap.to(".tl-progress", {
          scaleY: 1,
          ease: "none",
          scrollTrigger: { trigger: ".tl-wrap", start: "top 70%", end: "bottom 70%", scrub: 0.4 },
        });
      }, ref);
    })();
    return () => ctx?.revert();
  }, []);

  return (
    <section id="experience" ref={ref} className="relative bg-cream-soft py-24 md:py-32">
      <div className="mx-auto max-w-[1440px] px-5 lg:px-10">
        <SectionTitle eyebrow={experience.eyebrow} title={experience.title} />

        <div className="tl-wrap relative mt-14 pl-10 md:pl-14">
          <div className="tl-line" />
          <div className="tl-progress" style={{ height: "100%" }} />

          <div className="space-y-10">
            {experience.roles.map((role) => (
              <article key={role.title + role.company} className="reveal relative">
                <span className={`absolute -left-10 top-2 flex h-6 w-6 items-center justify-center rounded-full ring-4 ring-cream-soft md:-left-14 ${TONE[role.tone]}`}>
                  {role.current && <span className="h-2 w-2 animate-ping rounded-full bg-white" />}
                </span>
                <div className="rounded-3xl border border-plum/5 bg-white p-6 shadow-card transition-transform duration-300 hover:-translate-y-1 md:p-8">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <h3 className="font-display text-2xl text-plum md:text-3xl">{role.title}</h3>
                      <p className="mt-1 font-semibold text-plum-soft">{role.company} <span className="text-plum-mute">· {role.place}</span></p>
                    </div>
                    <span className={`rounded-full px-3 py-1.5 text-xs font-bold uppercase tracking-[0.15em] ${role.current ? "bg-rose text-white" : "bg-cream text-plum-mute"}`}>
                      {role.period}
                    </span>
                  </div>
                  <ul className="mt-5 grid gap-3 md:grid-cols-2">
                    {role.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-3 text-[15px] leading-relaxed text-plum-soft">
                        <span className={`mt-2 h-1.5 w-1.5 shrink-0 rounded-full ${TONE[role.tone]}`} />
                        {b}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

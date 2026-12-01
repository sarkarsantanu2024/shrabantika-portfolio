"use client";
import { useEffect, useRef } from "react";
import SectionTitle from "./SectionTitle.jsx";

export default function About({ about }) {
  const ref = useRef(null);

  useEffect(() => {
    let ctx;
    (async () => {
      const { default: gsap } = await import("gsap");
      const { ScrollTrigger } = await import("gsap/ScrollTrigger");
      gsap.registerPlugin(ScrollTrigger);
      ctx = gsap.context(() => {
        ref.current.querySelectorAll("[data-count]").forEach((el) => {
          const target = Number(el.dataset.count);
          const obj = { v: 0 };
          gsap.to(obj, {
            v: target,
            duration: 1.6,
            ease: "power2.out",
            scrollTrigger: { trigger: el, start: "top 90%", once: true },
            onUpdate: () => { el.textContent = Math.round(obj.v); },
          });
        });
      }, ref);
    })();
    return () => ctx?.revert();
  }, []);

  return (
    <section id="about" ref={ref} className="relative py-24 md:py-32">
      <div className="mx-auto max-w-[1440px] px-5 lg:px-10">
        <SectionTitle eyebrow={about.eyebrow} title={about.title} />

        <div className="mt-12 grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:gap-16">
          <div className="reveal-group space-y-6 text-base leading-[1.9] text-plum-soft md:text-lg">
            {about.paragraphs.map((p, i) => (
              <p key={i} className="reveal-item reveal">{p}</p>
            ))}
          </div>

          <div className="reveal-group grid grid-cols-2 gap-4">
            {about.stats.map((s, i) => (
              <div key={s.label} className={`reveal-item reveal rounded-3xl p-6 ${i % 3 === 0 ? "bg-plum text-cream" : i % 3 === 1 ? "bg-rose-blush" : "bg-teal-soft"}`}>
                <p className="font-display text-5xl font-medium">
                  <span data-count={s.value}>0</span>{s.suffix}
                </p>
                <p className={`mt-3 text-sm leading-snug ${i % 3 === 0 ? "text-cream/80" : "text-plum-soft"}`}>{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

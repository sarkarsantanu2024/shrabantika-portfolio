"use client";
import { useEffect, useRef } from "react";

export default function Hero({ hero }) {
  const ref = useRef(null);

  useEffect(() => {
    let ctx;
    (async () => {
      const { default: gsap } = await import("gsap");
      ctx = gsap.context(() => {
        const tl = gsap.timeline({ defaults: { ease: "power4.out" } });
        tl.from(".hero-eyebrow", { y: 20, opacity: 0, duration: 0.7 }, 0.1)
          .to(".hero-title .reveal-line > span", { y: 0, duration: 1.2, stagger: 0.14 }, 0.2)
          .from(".hero-copy > *", { y: 24, opacity: 0, duration: 0.8, stagger: 0.1 }, 0.7)
          .from(".hero-photo", { scale: 0.86, opacity: 0, duration: 1.2, ease: "expo.out" }, 0.3)
          .from(".hero-badge", { y: 18, opacity: 0, duration: 0.6, stagger: 0.12 }, 1.0)
          .from(".hero-orbit", { scale: 0.6, opacity: 0, duration: 1.4, ease: "expo.out" }, 0.5);

        // gentle tilt following the mouse
        const photo = ref.current.querySelector(".hero-photo");
        const onMove = (e) => {
          const r = ref.current.getBoundingClientRect();
          const dx = (e.clientX - (r.left + r.width / 2)) / r.width;
          const dy = (e.clientY - (r.top + r.height / 2)) / r.height;
          gsap.to(photo, { rotateY: dx * 8, rotateX: -dy * 8, duration: 0.8, ease: "power2.out", transformPerspective: 900 });
        };
        if (window.matchMedia("(hover: hover)").matches) ref.current.addEventListener("mousemove", onMove);
      }, ref);
    })();
    return () => ctx?.revert();
  }, []);

  return (
    <section id="top" ref={ref} className="relative overflow-hidden pt-32 pb-20 md:pt-40 md:pb-28">
      {/* ambient blobs */}
      <div className="pointer-events-none absolute -left-32 top-10 h-[420px] w-[420px] animate-blob bg-rose-blush opacity-70 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 bottom-0 h-[380px] w-[380px] animate-blob bg-teal-soft opacity-70 blur-3xl [animation-delay:-4s]" />
      <div className="pointer-events-none absolute right-1/3 top-0 h-[260px] w-[260px] animate-blob bg-gold-soft opacity-70 blur-3xl [animation-delay:-7s]" />

      <div className="relative mx-auto grid max-w-[1440px] items-center gap-12 px-5 lg:grid-cols-[1.15fr_0.85fr] lg:px-10">
        <div>
          <p className="hero-eyebrow eyebrow mb-6 inline-flex items-center gap-3 text-rose">
            <span className="h-px w-8 bg-rose" />
            {hero.eyebrow}
          </p>
          <h1 className="hero-title h-hero font-display text-plum reveal-lines">
            {hero.lines.map((line, i) => (
              <span key={line} className="reveal-line">
                <span className={i === hero.lines.length - 1 ? "italic text-rose" : ""}>{line}</span>
              </span>
            ))}
          </h1>
          <div className="hero-copy mt-8 max-w-xl">
            <p className="font-display text-2xl text-plum-soft md:text-3xl">{hero.tagline}</p>
            <p className="mt-5 text-base leading-[1.85] text-plum-mute md:text-lg">{hero.description}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={hero.primary.href} className="btn-primary">
                <span>{hero.primary.label}</span>
                <span className="material-icons-round text-[18px]">arrow_downward</span>
              </a>
              <a href={hero.secondary.href} className="btn-ghost">{hero.secondary.label}</a>
            </div>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[420px]">
          {/* orbit ring with rotating text */}
          <div className="hero-orbit pointer-events-none absolute -inset-6 md:-inset-10">
            <svg viewBox="0 0 400 400" className="h-full w-full animate-spinSlow">
              <defs>
                <path id="orbit" d="M200,200 m-170,0 a170,170 0 1,1 340,0 a170,170 0 1,1 -340,0" />
              </defs>
              <text className="fill-plum-mute" style={{ fontSize: 13, letterSpacing: "0.32em", fontWeight: 700 }}>
                <textPath href="#orbit">BILLING · ADMISSIONS · INSURANCE DESK · DESIGN · BILLING · ADMISSIONS · INSURANCE DESK · DESIGN ·</textPath>
              </text>
            </svg>
          </div>

          <div className="hero-photo arch relative overflow-hidden bg-rose-blush shadow-card" style={{ transformStyle: "preserve-3d" }}>
            <img src={hero.image} alt="Shrabantika Dhole" className="aspect-[4/5] w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-plum/40 via-transparent to-transparent" />
          </div>

          {/* floating badges */}
          <div className="hero-badge absolute -left-6 top-10 animate-float rounded-2xl bg-white px-4 py-3 text-sm font-semibold text-plum shadow-card md:-left-12">
            <span className="mr-2 inline-block h-2 w-2 rounded-full bg-rose" />{hero.badges[0]}
          </div>
          <div className="hero-badge absolute -right-4 top-1/2 animate-float rounded-2xl bg-white px-4 py-3 text-sm font-semibold text-plum shadow-card [animation-delay:-2s] md:-right-10">
            <span className="mr-2 inline-block h-2 w-2 rounded-full bg-teal" />{hero.badges[1]}
          </div>
          <div className="hero-badge absolute -bottom-5 left-8 animate-float rounded-2xl bg-white px-4 py-3 text-sm font-semibold text-plum shadow-card [animation-delay:-4s]">
            <span className="mr-2 inline-block h-2 w-2 rounded-full bg-gold" />{hero.badges[2]}
          </div>
        </div>
      </div>
    </section>
  );
}

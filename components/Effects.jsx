"use client";
import { useEffect } from "react";

/**
 * Site-wide motion: scroll progress bar, custom cursor, and the generic
 * `.reveal` / `.reveal-line` entrance animations driven by GSAP ScrollTrigger.
 * Each section only has to mark its elements; nothing else to wire.
 */
export default function Effects() {
  useEffect(() => {
    let ctx;
    let cleanupCursor = () => {};
    (async () => {
      const { default: gsap } = await import("gsap");
      const { ScrollTrigger } = await import("gsap/ScrollTrigger");
      gsap.registerPlugin(ScrollTrigger);

      ctx = gsap.context(() => {
        gsap.to(".progress", {
          scaleX: 1,
          ease: "none",
          scrollTrigger: { trigger: document.body, start: "top top", end: "bottom bottom", scrub: 0.3 },
        });

        gsap.utils.toArray(".reveal").forEach((el) => {
          gsap.to(el, {
            opacity: 1,
            y: 0,
            duration: 0.9,
            ease: "power3.out",
            delay: Number(el.dataset.delay || 0),
            scrollTrigger: { trigger: el, start: "top 88%", once: true },
          });
        });

        gsap.utils.toArray(".reveal-group").forEach((group) => {
          gsap.to(group.querySelectorAll(".reveal-item"), {
            opacity: 1,
            y: 0,
            duration: 0.8,
            stagger: 0.09,
            ease: "power3.out",
            scrollTrigger: { trigger: group, start: "top 85%", once: true },
          });
        });

        gsap.utils.toArray(".reveal-lines").forEach((block) => {
          gsap.to(block.querySelectorAll(".reveal-line > span"), {
            y: 0,
            duration: 1.1,
            stagger: 0.12,
            ease: "power4.out",
            scrollTrigger: { trigger: block, start: "top 85%", once: true },
          });
        });

        gsap.utils.toArray("[data-parallax]").forEach((el) => {
          const amount = Number(el.dataset.parallax || 40);
          gsap.fromTo(
            el,
            { y: -amount },
            { y: amount, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } },
          );
        });
      });

      // Cursor: only on devices with a fine pointer.
      if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
        const dot = document.querySelector(".cursor-dot");
        const ring = document.querySelector(".cursor-ring");
        if (dot && ring) {
          const xDot = gsap.quickTo(dot, "x", { duration: 0.12, ease: "power3" });
          const yDot = gsap.quickTo(dot, "y", { duration: 0.12, ease: "power3" });
          const xRing = gsap.quickTo(ring, "x", { duration: 0.45, ease: "power3" });
          const yRing = gsap.quickTo(ring, "y", { duration: 0.45, ease: "power3" });
          const move = (e) => { xDot(e.clientX); yDot(e.clientY); xRing(e.clientX); yRing(e.clientY); };
          const over = (e) => { if (e.target.closest("a, button, .work-card")) ring.classList.add("is-hover"); };
          const out = (e) => { if (e.target.closest("a, button, .work-card")) ring.classList.remove("is-hover"); };
          window.addEventListener("mousemove", move, { passive: true });
          document.addEventListener("mouseover", over);
          document.addEventListener("mouseout", out);
          cleanupCursor = () => {
            window.removeEventListener("mousemove", move);
            document.removeEventListener("mouseover", over);
            document.removeEventListener("mouseout", out);
          };
        }
      }
    })();
    return () => { ctx?.revert(); cleanupCursor(); };
  }, []);

  return (
    <>
      <div className="progress" aria-hidden />
      <div className="cursor-dot" aria-hidden />
      <div className="cursor-ring" aria-hidden />
    </>
  );
}

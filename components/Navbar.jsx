"use client";
import { useEffect, useState } from "react";

export default function Navbar({ nav }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  useEffect(() => {
    const sections = document.querySelectorAll("section[id]");
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(`#${e.target.id}`)),
      { rootMargin: "-40% 0px -55% 0px" },
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  return (
    <>
      <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${scrolled ? "nav-solid py-3" : "py-5"}`}>
        <div className="mx-auto flex max-w-[1440px] items-center justify-between px-5 lg:px-10">
          <a href="#top" className="group flex items-center gap-3">
            <span className="relative flex h-10 w-10 items-center justify-center rounded-full bg-plum text-cream font-display text-lg">
              S
              <span className="absolute -right-0.5 -top-0.5 h-3 w-3 rounded-full bg-rose ring-2 ring-cream" />
            </span>
            <span className="font-display text-xl text-plum">
              {nav.name}<span className="text-rose">.</span>
            </span>
          </a>

          <nav className="hidden items-center gap-8 md:flex" aria-label="Primary">
            {nav.links.map((l) => (
              <a key={l.href} href={l.href} className={`nav-link text-sm font-semibold text-plum-soft hover:text-plum ${active === l.href ? "active text-plum" : ""}`}>
                {l.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a href={nav.resume.href} download={nav.resume.fileName} className="btn-ghost hidden !py-2.5 text-sm md:inline-flex">
              <span className="material-icons-round text-[18px]">download</span>
              {nav.resume.label}
            </a>
            <button type="button" onClick={() => setOpen(true)} className="flex h-11 w-11 items-center justify-center rounded-full border border-plum/15 md:hidden" aria-label="Open menu">
              <span className="material-icons-round">menu</span>
            </button>
          </div>
        </div>
      </header>

      {/* mobile drawer */}
      <div className={`fixed inset-0 z-[60] bg-plum/40 backdrop-blur-sm transition-opacity ${open ? "opacity-100" : "pointer-events-none opacity-0"}`} onClick={() => setOpen(false)} />
      <aside className={`fixed right-0 top-0 z-[70] h-full w-[85vw] max-w-sm bg-cream p-7 shadow-2xl transition-transform duration-300 ${open ? "translate-x-0" : "translate-x-full"}`}>
        <div className="flex items-center justify-between">
          <span className="font-display text-2xl text-plum">{nav.name}<span className="text-rose">.</span></span>
          <button type="button" onClick={() => setOpen(false)} className="flex h-10 w-10 items-center justify-center" aria-label="Close menu">
            <span className="material-icons-round">close</span>
          </button>
        </div>
        <nav className="mt-10 flex flex-col gap-5">
          {nav.links.map((l, i) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="font-display text-3xl text-plum transition-colors hover:text-rose" style={{ transitionDelay: `${i * 30}ms` }}>
              {l.label}
            </a>
          ))}
          <a href={nav.resume.href} download={nav.resume.fileName} className="btn-primary mt-4 self-start" onClick={() => setOpen(false)}>
            <span className="material-icons-round text-[18px]">download</span>
            <span>{nav.resume.label}</span>
          </a>
        </nav>
      </aside>
    </>
  );
}

"use client";
import { useCallback, useEffect, useMemo, useState } from "react";
import SectionTitle from "./SectionTitle.jsx";

function PdfCover({ item }) {
  return (
    <div className="flex aspect-[4/3] w-full flex-col justify-between bg-gradient-to-br from-plum via-plum-soft to-rose p-6 text-cream">
      <span className="material-icons-round text-4xl text-gold">picture_as_pdf</span>
      <div>
        <p className="font-display text-2xl leading-tight">{item.title}</p>
        <p className="mt-1 text-sm text-cream/70">Multi-page report layout · opens as PDF</p>
      </div>
    </div>
  );
}

export default function Work({ work }) {
  const [filter, setFilter] = useState("all");
  const [open, setOpen] = useState(null);

  const items = useMemo(
    () => (filter === "all" ? work.items : work.items.filter((i) => i.type === filter)),
    [filter, work.items],
  );

  const openIndex = open === null ? -1 : items.findIndex((i) => i.id === open);
  const current = openIndex >= 0 ? items[openIndex] : null;

  const step = useCallback((d) => {
    if (openIndex < 0) return;
    const next = (openIndex + d + items.length) % items.length;
    setOpen(items[next].id);
  }, [openIndex, items]);

  useEffect(() => {
    if (!current) return;
    const onKey = (e) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => { window.removeEventListener("keydown", onKey); document.body.style.overflow = ""; };
  }, [current, step]);

  return (
    <section id="work" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-[1440px] px-5 lg:px-10">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionTitle eyebrow={work.eyebrow} title={work.title} />
          <p className="reveal max-w-md text-plum-mute md:text-right">{work.intro}</p>
        </div>

        <div className="reveal mt-10 flex flex-wrap gap-2">
          {work.filters.map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => setFilter(f.id)}
              className={`rounded-full px-4 py-2 text-sm font-semibold transition-all ${filter === f.id ? "bg-plum text-cream shadow-card" : "bg-white text-plum-soft hover:bg-rose-blush"}`}
            >
              {f.label}
              <span className="ml-2 text-xs opacity-60">
                {f.id === "all" ? work.items.length : work.items.filter((i) => i.type === f.id).length}
              </span>
            </button>
          ))}
        </div>

        <div key={filter} className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item, i) => (
            <button
              key={item.id}
              type="button"
              onClick={() => (item.pdf ? window.open(item.pdf, "_blank", "noopener") : setOpen(item.id))}
              className="work-card group relative overflow-hidden rounded-3xl bg-white text-left shadow-card transition-transform duration-300 hover:-translate-y-1.5"
              style={{ animation: `fadeUp 0.6s ${i * 60}ms both` }}
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-cream-soft">
                {item.pdf ? (
                  <PdfCover item={item} />
                ) : (
                  <img src={item.thumb} alt={item.title} loading="lazy" className={`peek h-full w-full object-cover object-top ${item.tall ? "tall" : ""}`} />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-plum/70 via-transparent to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
                <span className="absolute right-4 top-4 flex h-11 w-11 translate-y-2 items-center justify-center rounded-full bg-rose text-white opacity-0 transition-all group-hover:translate-y-0 group-hover:opacity-100">
                  <span className="material-icons-round">{item.pdf ? "open_in_new" : "zoom_in"}</span>
                </span>
                {item.tall && (
                  <span className="absolute bottom-4 left-4 rounded-full bg-white/90 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.15em] text-plum opacity-0 transition-opacity group-hover:opacity-100">
                    Full page inside
                  </span>
                )}
              </div>
              <div className="p-5">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="font-display text-xl text-plum">{item.title}</h3>
                    <p className="mt-0.5 text-sm text-plum-mute">{item.client}</p>
                  </div>
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  {item.tags.map((t) => (
                    <span key={t} className="rounded-full bg-cream px-2.5 py-1 text-xs font-semibold text-plum-soft">{t}</span>
                  ))}
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {current && !current.pdf && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label={current.title} onClick={() => setOpen(null)}>
          <button type="button" className="absolute right-5 top-5 flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-white hover:bg-rose" aria-label="Close" onClick={() => setOpen(null)}>
            <span className="material-icons-round">close</span>
          </button>
          <button type="button" className="absolute left-3 top-1/2 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white hover:bg-rose md:flex" aria-label="Previous" onClick={(e) => { e.stopPropagation(); step(-1); }}>
            <span className="material-icons-round">chevron_left</span>
          </button>
          <button type="button" className="absolute right-3 top-1/2 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white hover:bg-rose md:flex" aria-label="Next" onClick={(e) => { e.stopPropagation(); step(1); }}>
            <span className="material-icons-round">chevron_right</span>
          </button>

          <div className="lightbox-body" onClick={(e) => e.stopPropagation()}>
            <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-plum/10 bg-white/95 px-5 py-3 backdrop-blur">
              <div>
                <p className="font-display text-lg text-plum">{current.title}</p>
                <p className="text-xs text-plum-mute">{current.client}{current.tall ? " · scroll to see the full page" : ""}</p>
              </div>
              <span className="text-xs font-bold uppercase tracking-[0.15em] text-plum-mute">{openIndex + 1} / {items.length}</span>
            </div>
            <img src={current.full} alt={current.title} className="block w-full" />
          </div>
        </div>
      )}

      <style>{`@keyframes fadeUp { from { opacity: 0; transform: translateY(22px); } to { opacity: 1; transform: none; } }`}</style>
    </section>
  );
}

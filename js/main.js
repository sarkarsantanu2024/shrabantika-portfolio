/* Shrabantika Dhole portfolio — vanilla JS + GSAP */
(function () {
  const S = window.SITE;
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  const TONE = {
    rose: { dot: "bg-rose", chip: "bg-rose-blush text-rose-deep", icon: "bg-rose text-white" },
    teal: { dot: "bg-teal", chip: "bg-teal-soft text-teal", icon: "bg-teal text-white" },
    gold: { dot: "bg-gold", chip: "bg-gold-soft text-[#9a6412]", icon: "bg-gold text-white" },
    plum: { dot: "bg-plum", chip: "bg-cream text-plum", icon: "bg-plum text-white" },
  };

  /* ── Render: marquee ── */
  $("#marquee-track").innerHTML = [...S.marquee, ...S.marquee]
    .map((t) => `<span class="flex items-center gap-6 px-6 font-display text-lg md:text-xl">${esc(t)}<span class="h-1.5 w-1.5 rounded-full bg-rose"></span></span>`)
    .join("");

  /* ── Render: timeline ── */
  $("#timeline").innerHTML = S.roles.map((r) => `
    <article class="reveal relative">
      <span class="absolute -left-10 top-2 flex h-6 w-6 items-center justify-center rounded-full ring-4 ring-cream-soft md:-left-14 ${TONE[r.tone].dot}">
        ${r.current ? '<span class="h-2 w-2 animate-ping rounded-full bg-white"></span>' : ""}
      </span>
      <div class="rounded-3xl border border-plum/5 bg-white p-6 shadow-card transition-transform duration-300 hover:-translate-y-1 md:p-8">
        <div class="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h3 class="font-display text-2xl md:text-3xl">${esc(r.title)}</h3>
            <p class="mt-1 font-semibold text-plum-soft">${esc(r.company)} <span class="text-plum-mute">· ${esc(r.place)}</span></p>
          </div>
          <span class="rounded-full px-3 py-1.5 text-xs font-bold uppercase tracking-[0.15em] ${r.current ? "bg-rose text-white" : "bg-cream text-plum-mute"}">${esc(r.period)}</span>
        </div>
        <ul class="mt-5 grid gap-3 md:grid-cols-2">
          ${r.bullets.map((b) => `<li class="flex items-start gap-3 text-[15px] leading-relaxed text-plum-soft"><span class="mt-2 h-1.5 w-1.5 shrink-0 rounded-full ${TONE[r.tone].dot}"></span>${esc(b)}</li>`).join("")}
        </ul>
      </div>
    </article>`).join("");

  /* ── Render: skills ── */
  $("#skill-groups").innerHTML = S.skillGroups.map((g) => `
    <div class="reveal-item reveal rounded-3xl border border-white/10 bg-white/5 p-7 backdrop-blur transition-colors hover:bg-white/10">
      <span class="flex h-12 w-12 items-center justify-center rounded-2xl ${TONE[g.tone].icon}"><span class="material-icons-round">${g.icon}</span></span>
      <h3 class="mt-5 font-display text-2xl">${esc(g.name)}</h3>
      <ul class="mt-5 flex flex-wrap gap-2">${g.items.map((i) => `<li class="rounded-full px-3 py-1.5 text-sm font-semibold ${TONE[g.tone].chip}">${esc(i)}</li>`).join("")}</ul>
    </div>`).join("");

  $("#languages").innerHTML = S.languages.map((l) => `
    <div>
      <div class="flex items-baseline justify-between"><span class="font-display text-xl">${esc(l.name)}</span><span class="text-xs font-bold uppercase tracking-[0.15em] text-cream/60">${esc(l.level)}</span></div>
      <div class="mt-3 h-1.5 overflow-hidden rounded-full bg-white/10"><div data-bar class="h-full origin-left rounded-full bg-gradient-to-r from-rose to-gold" style="width:${l.pct}%"></div></div>
    </div>`).join("");

  /* ── Render: education ── */
  $("#education-list").innerHTML = S.education.map((e) => `
    <div class="reveal-item reveal flex gap-5 rounded-3xl bg-white p-6 shadow-card">
      <span class="font-display text-3xl text-rose">${esc(e.year)}</span>
      <div>
        <h3 class="font-display text-xl leading-tight">${esc(e.degree)}</h3>
        <p class="mt-1 text-sm font-semibold text-plum-soft">${esc(e.school)}</p>
        ${e.note ? `<p class="mt-2 text-sm text-plum-mute">${esc(e.note)}</p>` : ""}
      </div>
    </div>`).join("");

  /* ── Gallery with filters + lightbox ── */
  let filter = "all";
  let visible = [];
  let lbIndex = -1;

  const filtersEl = $("#filters");
  const galleryEl = $("#gallery");

  function renderFilters() {
    filtersEl.innerHTML = S.filters.map((f) => {
      const n = f.id === "all" ? S.work.length : S.work.filter((w) => w.type === f.id).length;
      const on = f.id === filter;
      return `<button type="button" data-filter="${f.id}" class="rounded-full px-4 py-2 text-sm font-semibold transition-all ${on ? "bg-plum text-cream shadow-card" : "bg-white text-plum-soft hover:bg-rose-blush"}">${esc(f.label)}<span class="ml-2 text-xs opacity-60">${n}</span></button>`;
    }).join("");
  }

  function renderGallery() {
    visible = filter === "all" ? S.work : S.work.filter((w) => w.type === filter);
    galleryEl.innerHTML = visible.map((w, i) => `
      <button type="button" data-index="${i}" class="work-card fade-up group relative overflow-hidden rounded-3xl bg-white text-left shadow-card transition-transform duration-300 hover:-translate-y-1.5" style="animation-delay:${i * 60}ms">
        <div class="relative aspect-[4/3] overflow-hidden bg-cream-soft">
          ${w.pdf
            ? `<div class="flex aspect-[4/3] w-full flex-col justify-between bg-gradient-to-br from-plum via-plum-soft to-rose p-6 text-cream"><span class="material-icons-round text-4xl text-gold">picture_as_pdf</span><div><p class="font-display text-2xl leading-tight">${esc(w.title)}</p><p class="mt-1 text-sm text-cream/70">Multi-page report layout · opens as PDF</p></div></div>`
            : `<img src="${w.thumb}" alt="${esc(w.title)}" loading="lazy" class="h-full w-full object-cover object-top ${w.tall ? "tall" : ""}" />`}
          <div class="absolute inset-0 bg-gradient-to-t from-plum/70 via-transparent to-transparent opacity-0 transition-opacity group-hover:opacity-100"></div>
          <span class="absolute right-4 top-4 flex h-11 w-11 translate-y-2 items-center justify-center rounded-full bg-rose text-white opacity-0 transition-all group-hover:translate-y-0 group-hover:opacity-100"><span class="material-icons-round">${w.pdf ? "open_in_new" : "zoom_in"}</span></span>
          ${w.tall ? '<span class="absolute bottom-4 left-4 rounded-full bg-white/90 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.15em] opacity-0 transition-opacity group-hover:opacity-100">Full page inside</span>' : ""}
        </div>
        <div class="p-5">
          <h3 class="font-display text-xl">${esc(w.title)}</h3>
          <p class="mt-0.5 text-sm text-plum-mute">${esc(w.client)}</p>
          <div class="mt-4 flex flex-wrap gap-2">${w.tags.map((t) => `<span class="rounded-full bg-cream px-2.5 py-1 text-xs font-semibold text-plum-soft">${esc(t)}</span>`).join("")}</div>
        </div>
      </button>`).join("");
  }

  filtersEl.addEventListener("click", (e) => {
    const b = e.target.closest("[data-filter]");
    if (!b) return;
    filter = b.dataset.filter;
    renderFilters();
    renderGallery();
  });

  galleryEl.addEventListener("click", (e) => {
    const card = e.target.closest("[data-index]");
    if (!card) return;
    const w = visible[Number(card.dataset.index)];
    if (w.pdf) { window.open(w.pdf, "_blank", "noopener"); return; }
    openLightbox(Number(card.dataset.index));
  });

  const lb = $("#lightbox");
  function openLightbox(i) {
    lbIndex = i;
    const w = visible[i];
    $("#lb-img").src = w.full;
    $("#lb-img").alt = w.title;
    $("#lb-title").textContent = w.title;
    $("#lb-sub").textContent = w.client + (w.tall ? " · scroll to see the full page" : "");
    $("#lb-count").textContent = `${i + 1} / ${visible.length}`;
    $(".lightbox-body").scrollTop = 0;
    lb.classList.remove("hidden");
    document.body.style.overflow = "hidden";
  }
  function closeLightbox() { lb.classList.add("hidden"); document.body.style.overflow = ""; lbIndex = -1; }
  function stepLightbox(d) {
    if (lbIndex < 0) return;
    let n = lbIndex;
    do { n = (n + d + visible.length) % visible.length; } while (visible[n].pdf && n !== lbIndex);
    openLightbox(n);
  }
  $("#lb-close").addEventListener("click", closeLightbox);
  $("#lb-prev").addEventListener("click", () => stepLightbox(-1));
  $("#lb-next").addEventListener("click", () => stepLightbox(1));
  lb.addEventListener("click", (e) => { if (e.target === lb) closeLightbox(); });
  window.addEventListener("keydown", (e) => {
    if (lbIndex < 0) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowRight") stepLightbox(1);
    if (e.key === "ArrowLeft") stepLightbox(-1);
  });

  renderFilters();
  renderGallery();

  /* ── Header, drawer, active link ── */
  const header = $("#header");
  const toTop = $("#to-top");
  const onScroll = () => {
    header.classList.toggle("solid", window.scrollY > 40);
    toTop.classList.toggle("show", window.scrollY > window.innerHeight * 0.6);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  const drawer = $("#drawer"), backdrop = $("#drawer-backdrop");
  const setDrawer = (open) => { drawer.classList.toggle("open", open); backdrop.classList.toggle("open", open); document.body.style.overflow = open ? "hidden" : ""; };
  $("#menu-open").addEventListener("click", () => setDrawer(true));
  $("#menu-close").addEventListener("click", () => setDrawer(false));
  backdrop.addEventListener("click", () => setDrawer(false));
  $$(".drawer-link").forEach((a) => a.addEventListener("click", () => setDrawer(false)));

  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      $$(".nav-link").forEach((a) => a.classList.toggle("active", a.getAttribute("href") === `#${en.target.id}`));
    });
  }, { rootMargin: "-40% 0px -55% 0px" });
  $$("section[id]").forEach((s) => io.observe(s));

  /* ── GSAP motion ── */
  if (!window.gsap) return;
  gsap.registerPlugin(ScrollTrigger);
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // scroll progress
  gsap.to(".progress", { scaleX: 1, ease: "none", scrollTrigger: { trigger: document.body, start: "top top", end: "bottom bottom", scrub: 0.3 } });

  // hero intro
  const tl = gsap.timeline({ defaults: { ease: "power4.out" } });
  tl.from(".hero-eyebrow", { y: 20, opacity: 0, duration: 0.7 }, 0.1)
    .to(".hero-title .reveal-line > span", { y: 0, duration: 1.2, stagger: 0.14 }, 0.2)
    .from(".hero-copy > *", { y: 24, opacity: 0, duration: 0.8, stagger: 0.1 }, 0.7)
    .from(".hero-photo", { scale: 0.86, opacity: 0, duration: 1.2, ease: "expo.out" }, 0.3)
    .from(".hero-badge", { y: 18, opacity: 0, duration: 0.6, stagger: 0.12 }, 1.0)
    .from(".hero-orbit", { scale: 0.6, opacity: 0, duration: 1.4, ease: "expo.out" }, 0.5);

  // hero tilt with the mouse
  if (window.matchMedia("(hover: hover)").matches && !reduce) {
    const wrap = $("#hero-visual"), photo = $(".hero-photo");
    $("#top").addEventListener("mousemove", (e) => {
      const r = wrap.getBoundingClientRect();
      const dx = (e.clientX - (r.left + r.width / 2)) / r.width;
      const dy = (e.clientY - (r.top + r.height / 2)) / r.height;
      gsap.to(photo, { rotateY: dx * 8, rotateX: -dy * 8, duration: 0.8, ease: "power2.out", transformPerspective: 900 });
    });
  }

  // generic reveals
  $$(".reveal:not(.reveal-item)").forEach((el) => {
    gsap.to(el, { opacity: 1, y: 0, duration: 0.9, ease: "power3.out", delay: Number(el.dataset.delay || 0), scrollTrigger: { trigger: el, start: "top 88%", once: true } });
  });
  $$(".reveal-group").forEach((g) => {
    gsap.to(g.querySelectorAll(".reveal-item"), { opacity: 1, y: 0, duration: 0.8, stagger: 0.09, ease: "power3.out", scrollTrigger: { trigger: g, start: "top 85%", once: true } });
  });
  $$("[data-parallax]").forEach((el) => {
    const a = Number(el.dataset.parallax || 40);
    gsap.fromTo(el, { y: -a }, { y: a, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } });
  });

  // counters
  $$("[data-count]").forEach((el) => {
    const target = Number(el.dataset.count), o = { v: 0 };
    gsap.to(o, { v: target, duration: 1.6, ease: "power2.out", scrollTrigger: { trigger: el, start: "top 90%", once: true }, onUpdate: () => { el.textContent = Math.round(o.v); } });
  });

  // timeline progress + language bars
  gsap.to(".tl-progress", { scaleY: 1, ease: "none", scrollTrigger: { trigger: ".tl-wrap", start: "top 70%", end: "bottom 70%", scrub: 0.4 } });
  $$("[data-bar]").forEach((bar) => {
    gsap.fromTo(bar, { scaleX: 0 }, { scaleX: 1, duration: 1.3, ease: "power3.out", scrollTrigger: { trigger: bar, start: "top 90%", once: true } });
  });

  // custom cursor
  if (window.matchMedia("(hover: hover) and (pointer: fine)").matches && !reduce) {
    const dot = $(".cursor-dot"), ring = $(".cursor-ring");
    const xD = gsap.quickTo(dot, "x", { duration: 0.12, ease: "power3" }), yD = gsap.quickTo(dot, "y", { duration: 0.12, ease: "power3" });
    const xR = gsap.quickTo(ring, "x", { duration: 0.45, ease: "power3" }), yR = gsap.quickTo(ring, "y", { duration: 0.45, ease: "power3" });
    window.addEventListener("mousemove", (e) => { xD(e.clientX); yD(e.clientY); xR(e.clientX); yR(e.clientY); }, { passive: true });
    document.addEventListener("mouseover", (e) => { if (e.target.closest("a, button")) ring.classList.add("is-hover"); });
    document.addEventListener("mouseout", (e) => { if (e.target.closest("a, button")) ring.classList.remove("is-hover"); });
  }
})();

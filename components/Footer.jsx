export default function Footer({ footer, nav }) {
  return (
    <footer className="border-t border-plum/10 bg-cream py-10">
      <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-6 px-5 lg:px-10">
        <div>
          <p className="font-display text-xl text-plum">Shrabantika<span className="text-rose">.</span></p>
          <p className="mt-1 text-sm text-plum-mute">{footer.text}</p>
        </div>
        <nav className="flex flex-wrap gap-5 text-sm font-semibold text-plum-soft">
          {nav.links.map((l) => <a key={l.href} href={l.href} className="hover:text-rose">{l.label}</a>)}
          <a href={nav.resume.href} download={nav.resume.fileName} className="hover:text-rose">Resume</a>
        </nav>
        <a href="#top" className="flex h-11 w-11 items-center justify-center rounded-full bg-plum text-cream transition-colors hover:bg-rose" aria-label="Back to top">
          <span className="material-icons-round">arrow_upward</span>
        </a>
      </div>
    </footer>
  );
}

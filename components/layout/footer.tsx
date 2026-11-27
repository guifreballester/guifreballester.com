import Link from "next/link";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-container py-10 md:py-14">
        <div className="flex flex-col justify-between gap-8 sm:flex-row sm:items-start">
          <div><p className="font-display text-2xl tracking-tight">Guifré Ballester</p><p className="mt-2 text-xs text-(--color-muted)">Product Lead at <a href="https://hilberts.ai" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-(--color-accent)">Hilbert</a> · Barcelona</p></div>
          <div className="flex flex-wrap gap-x-7 gap-y-3 text-sm">
            <Link href="mailto:guifre.ballester@gmail.com" className="inline-flex min-h-11 items-center hover:text-(--color-accent)">Email</Link>
            <a href="https://www.linkedin.com/in/guifre-ballester/" target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center hover:text-(--color-accent)">LinkedIn</a>
            <Link href="/contact" className="inline-flex min-h-11 items-center hover:text-(--color-accent)">Let&apos;s talk</Link>
          </div>
        </div>
        <div className="mt-10 flex flex-col justify-between gap-3 text-xs text-(--color-muted) sm:flex-row">
          <p>© {new Date().getFullYear()} Guifré Ballester</p>
          <p>Also making <a href="https://theimpostor.app" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-(--color-accent)">The Impostor</a>, a party game for friends.</p>
        </div>
        <a href="#main-content" className="mt-6 inline-flex min-h-11 items-center text-sm hover:text-(--color-accent) sm:hidden">Back to top</a>
      </div>
    </footer>
  );
}

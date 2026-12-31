import { NAV_LINKS } from "../constants";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="cafe-wrap">
        <div className="grid gap-10 pb-12 md:grid-cols-[1.2fr_1fr_1fr_1.4fr]">
          {/* Brand note */}
          <div>
            <p className="font-note text-[28px] text-primary">Good coffee. Better days.</p>
            <p className="mt-3 max-w-[240px] text-[12px] text-hero-muted">
              Your daily dose of fresh brews, warm welcomes, and little moments
              of bliss.
            </p>
          </div>

          {/* Links */}
          <ul className="space-y-3 text-[13px]">
            {NAV_LINKS.slice(0, 3).map((link) => (
              <li key={link.href}>
                <a href={link.href}>{link.label}</a>
              </li>
            ))}
          </ul>
          <ul className="space-y-3 text-[13px]">
            {NAV_LINKS.slice(3).map((link) => (
              <li key={link.href}>
                <a href={link.href}>{link.label}</a>
              </li>
            ))}
            <li>
              <a href="#booking">Book a table</a>
            </li>
          </ul>

          {/* Newsletter (UI only) */}
          <div>
            <p className="text-[13px] font-semibold">A little bliss in your inbox.</p>
            <p className="mt-1 text-[11px] text-hero-muted">
              Fresh drops, sweet news. No bitter emails.
            </p>
            <div className="mt-4 flex gap-2">
              <input
                type="email"
                placeholder="Your email address"
                className="w-full rounded-full border border-cream/30 bg-transparent px-4 py-2.5 text-[12px] text-cream placeholder:text-hero-muted"
              />
              <button
                type="button"
                aria-label="Subscribe"
                className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground"
              >
                →
              </button>
            </div>
          </div>
        </div>

        <div className="footer-wordmark">
          thamizh bliss cafe<span className="text-primary">.</span>
        </div>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Thamizh Bliss Cafe. All good things, brewed with love.</span>
          <span>Instagram · Facebook · Made for coffee people</span>
        </div>
      </div>
    </footer>
  );
}
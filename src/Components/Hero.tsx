import { Coffee, Star } from "lucide-react";
import Button from "./UI/Button";

const HERO_IMAGE =
  "https://images.unsplash.com/photo-1442512595331-e89e73853f31?auto=format&fit=crop&w=1800&q=80";

export default function Hero() {
  return (
    <section id="top" className="hero">
      {/* Background image + dark overlay */}
      <img src={HERO_IMAGE} alt="thamizh bliss pouring coffee" className="hero-image" />
      <div className="hero-shade" />

      <div className="cafe-wrap hero-content">
        <span className="hero-eyebrow">YOUR DAILY HAPPY PLACE</span>

        <h1 className="hero-title">
          Where every sip feels like <em>bliss.</em>
        </h1>

        <p className="hero-text">
          Seriously good coffee. Ridiculously cozy corners. A little escape from
          the everyday, just for you.
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          <Button href="#booking" arrow>
            Book a table
          </Button>
          <Button href="#menu" variant="outline" arrow>
            Explore the menu
          </Button>
        </div>

        {/* Rating */}
        <div className="hero-rating">
          <div className="avatar-stack">
            <span>AS</span>
            <span>AM</span>
            <span>PN</span>
            <span>RK</span>
          </div>
          <div>
            <div className="flex items-center gap-1 text-[12px] font-bold">
              {[1, 2, 3, 4, 5].map((n) => (
                <Star key={n} size={11} className="fill-primary text-primary" />
              ))}
              <span className="ml-1">4.9</span>
            </div>
            <p className="text-[11px] text-hero-muted">Loved by 500+ coffee people</p>
          </div>
        </div>
      </div>

      {/* Round sticker (desktop la mattum) */}
      <div className="hero-note">
        <Coffee size={26} />
        <span className="note">
          Brewed with love. Always.
        </span>
        <small>SINCE DAY ONE</small>
      </div>

      {/* Bottom strip */}
      <div className="cafe-wrap hero-bottom">
        <span className="open-chip">
          <span className="status-dot" /> DAILY · 9 AM – 10 PM
        </span>
        <a href="#story">SCROLL FOR THE GOOD STUFF ↓</a>
      </div>
    </section>
  );
}
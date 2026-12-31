import { Bean, Coffee, Heart, PawPrint, Music, Wifi } from "lucide-react";

const ABOUT_IMAGE =
  "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=1000&q=80";

export default function About() {
  return (
    <section id="story" className="section-space">
      <div className="cafe-wrap about-layout">
        {/* Left: text */}
        <div>
          <p className="eyebrow">
            <Heart size={13} /> MORE THAN A COFFEE SHOP
          </p>

          <h2 className="section-title mt-4">
            Your kind of coffee. Your kind of{" "}
            <span className="font-note font-medium italic text-primary">place.</span>
          </h2>

          <p className="section-copy mt-6">
            We believe the best things in life aren't rushed. A perfectly pulled
            shot. A conversation that runs long. That first bite of a warm
            croissant.
          </p>
          <p className="section-copy mt-4">
            At Thamizh Bliss Cafe, we bring them all together. Thoughtfully sourced
            beans, freshly baked treats, and a space that feels a little like
            home, only with better coffee.
          </p>

          <p className="mt-6 font-note text-[26px] text-primary">
            Come as you are. ♡
          </p>

          <div className="mt-5 flex gap-6 text-[11px]">
            <span className="flex items-center gap-2">
              <Coffee size={13} /> Small batches. Big love.
            </span>
            <span className="flex items-center gap-2">
              <Music size={13} /> Friday live music
            </span>
          </div>
        </div>

        {/* Right: bento grid */}
        <div className="about-bento">
          <div className="bento-tile bg-matcha">
            <Bean size={22} />
            <h3>From bean to bliss.</h3>
            <p>Ethically sourced. Freshly roasted.</p>
          </div>

          <div className="bento-tile bg-berry">
            <PawPrint size={22} />
            <h3>Paws welcome.</h3>
            <p>Your best friend is our best friend.</p>
          </div>

          <div className="bento-tile bento-photo">
            <img src={ABOUT_IMAGE} alt="Cozy cafe interior" />
            <span>Stay a little longer</span>
          </div>

          <div className="bento-tile bg-lemon">
            <Wifi size={22} />
            <h3>Work. Sip. Repeat.</h3>
            <p>Fast WiFi. Slow coffee breaks.</p>
          </div>

          <div className="bento-tile bg-accent">
            <Coffee size={22} />
            <h3>A hug in a mug.</h3>
            <p>Made your way, every single day.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
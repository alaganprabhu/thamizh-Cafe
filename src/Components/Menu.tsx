import { useState } from "react";
import { Coffee, Sparkles } from "lucide-react";
import Button from "./UI/Button";
import { categories, menuItems } from "../Components/mockData/MenuMock";
import type { MenuCategory, MenuItem } from "../Types";

// Oru menu card. Chinna component, adhunaala same file la vechirukken.
function MenuCard({ item }: { item: MenuItem }) {
  return (
    <article className="menu-card">
      <div className="menu-image">
        <img src={item.image} alt={item.name} loading="lazy" />
        {item.tag && <span className="menu-sticker">★ {item.tag}</span>}
      </div>

      <div className="menu-detail">
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-[18px] font-semibold">{item.name}</h3>
          <span className="font-display text-[16px] font-bold text-primary">
            ₹{item.price}
          </span>
        </div>
        <p className="mt-2 text-[13px] text-muted-foreground">{item.description}</p>

        <div className="mt-5 flex items-center justify-between text-[11px] text-muted-foreground">
          <span>
            <span className="veg-dot" style={item.veg ? undefined : { borderColor: "var(--destructive)" }} />
            {item.veg ? "Vegetarian" : "Non-vegetarian"}
          </span>
          <Coffee size={14} />
        </div>
      </div>
    </article>
  );
}

export default function Menu() {
  // Ethu category select aagirukku nu store pannum
  const [activeCategory, setActiveCategory] = useState<MenuCategory>("Hot Coffee");

  // Select panna category items mattum filter pannum
  const visibleItems = menuItems.filter((item) => item.category === activeCategory);

  return (
    <section id="menu" className="menu-section section-space">
      <div className="cafe-wrap">
        <div className="section-heading">
          <div>
            <p className="eyebrow">
              <Coffee size={13} /> BREWED TO MAKE YOUR DAY
            </p>
            <h2 className="section-title mt-4">
              A little something for{" "}
              <span className="text-primary">every craving.</span>
            </h2>
          </div>
          <p className="section-copy text-right">
            Your daily favourite. Your next obsession. All made fresh, all made
            with a whole lot of love.
          </p>
        </div>

        {/* Category tabs */}
        <div className="category-tabs">
          {categories.map((category:any) => (
            <button
              key={category}
              type="button"
              onClick={() => setActiveCategory(category)}
              className={`rounded-full border px-4 py-2 text-[12px] font-semibold transition ${
                activeCategory === category
                  ? "border-espresso bg-espresso text-cream"
                  : "border-border bg-card hover:border-primary"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Cards */}
        <div className="menu-grid">
          {visibleItems.map((item) => (
            <MenuCard key={item.id} item={item} />
          ))}
        </div>

        {/* thamizh's special */}
        <div className="special-strip">
          <div className="flex items-center gap-4">
            <Sparkles size={26} />
            <div>
              <p className="text-[10px] font-bold tracking-[2px]">THE THAMIZH BLISS CAFE SPECIAL</p>
              <p className="font-display text-[20px] font-semibold">
                Pistachio Cloud Latte <span className="text-[13px] font-medium">₹320</span>
              </p>
              <p className="text-[12px] opacity-75">
                Nutty, dreamy, a little out of the ordinary. Just like you.
              </p>
            </div>
          </div>
          <Button href="#booking" variant="dark" arrow>
            Make it a coffee date
          </Button>
        </div>

        <p className="mt-6 text-center text-[11px] text-muted-foreground">
          Freshly prepared · Vegetarian friendly · Prices inclusive of taxes
        </p>
      </div>
    </section>
  );
}
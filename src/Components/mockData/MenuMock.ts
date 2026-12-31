
// Mock menu data. Later: backend /api/menu la irundhu fetch pannalam.

import type { MenuItem } from "../../Types";

// Images Unsplash URLs; un cafe oda real photos ku maathikko.
const img = (id: string) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=800&q=80`;

const LATTE = img("photo-1495474472287-4d71bcdd2085");
const ICED = img("photo-1461023058943-07fcbe16d735");
const BREW = img("photo-1509042239860-f550ce710b93");
const BEANS = img("photo-1447933601403-0c6688de566e");

export const menuItems: MenuItem[] = [
  // Hot Coffee
  { id: 1, name: "The Bliss Latte", description: "Velvety espresso, silky milk. A little cup of happy.", price: 220, category: "Hot Coffee", image: LATTE, tag: "Crowd favourite", veg: true },
  { id: 2, name: "Caramel Cloud", description: "Buttery caramel meets our signature double shot.", price: 260, category: "Hot Coffee", image: ICED, tag: "Popular", veg: true },
  { id: 3, name: "Classic Cappuccino", description: "Bold, balanced, and crowned with dreamy foam.", price: 190, category: "Hot Coffee", image: BREW, veg: true },

  // Cold Brews
  { id: 4, name: "Midnight Cold Brew", description: "Steeped for 18 hours. Smooth, strong, no bitterness.", price: 240, category: "Cold Brews", image: ICED, tag: "New", veg: true },
  { id: 5, name: "Vanilla Iced Latte", description: "Chilled espresso, cold milk, a hint of vanilla.", price: 230, category: "Cold Brews", image: LATTE, veg: true },
  { id: 6, name: "Orange Espresso Tonic", description: "Sparkling tonic, fresh orange, a bright espresso shot.", price: 250, category: "Cold Brews", image: BEANS, veg: true },

  // Teas & Shakes
  { id: 7, name: "Masala Chai", description: "Slow-simmered with fresh ginger and cardamom.", price: 120, category: "Teas & Shakes", image: BREW, tag: "Popular", veg: true },
  { id: 8, name: "Matcha Cloud", description: "Ceremonial matcha with soft, sweet milk foam.", price: 280, category: "Teas & Shakes", image: LATTE, veg: true },
  { id: 9, name: "Cold Coffee Shake", description: "Thick, creamy and just sweet enough.", price: 210, category: "Teas & Shakes", image: ICED, veg: true },

  // Snacks
  { id: 10, name: "Butter Croissant", description: "Flaky, golden and baked fresh every morning.", price: 150, category: "Snacks", image: BEANS, tag: "Fresh today", veg: true },
  { id: 11, name: "Paneer Tikka Sandwich", description: "Grilled paneer, mint chutney, toasted multigrain.", price: 240, category: "Snacks", image: BREW, veg: true },
  { id: 12, name: "Chicken Pesto Panini", description: "Grilled chicken, basil pesto, melted cheese.", price: 290, category: "Snacks", image: LATTE, veg: false },

  // Desserts
  { id: 13, name: "Molten Chocolate Cake", description: "Warm centre, dark chocolate, a scoop of vanilla.", price: 220, category: "Desserts", image: BEANS, tag: "Popular", veg: true },
  { id: 14, name: "Tiramisu Jar", description: "Coffee-soaked sponge layered with mascarpone.", price: 260, category: "Desserts", image: LATTE, veg: true },
  { id: 15, name: "Blueberry Cheesecake", description: "Creamy baked cheesecake with berry compote.", price: 280, category: "Desserts", image: ICED, veg: true },
];

export const categories:any = [
  "Hot Coffee",
  "Cold Brews",
  "Teas & Shakes",
  "Snacks",
  "Desserts",
] ;
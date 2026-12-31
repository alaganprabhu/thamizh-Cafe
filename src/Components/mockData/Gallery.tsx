// Gallery images (Unsplash placeholders). Un cafe oda real photos ku maathikko.
const img = (id: string) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=900&q=80`;

export const galleryImages = [
  { src: img("photo-1495474472287-4d71bcdd2085"), alt: "Latte art in a white cup" },
  { src: img("photo-1555507036-ab1f4038808a"), alt: "Fresh baked croissant" },
  { src: img("photo-1554118811-1e0d58224f24"), alt: "Cozy cafe seating" },
];
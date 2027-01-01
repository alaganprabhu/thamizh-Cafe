// Ella shared types inga dhaan. Backend response shape um idhe maadhiri irukkum.

export type MenuCategory =
  | "Hot Coffee"
  | "Cold Brews"
  | "Teas & Shakes"
  | "Snacks"
  | "Desserts";

export type MenuItem = {
  id: number;
  name: string;
  description: string;
  price: number; // in INR
  category: MenuCategory;
  image: string;
  tag?: string; // "Crowd favourite", "Popular", "New"
  veg: boolean;
};

// ---------- Booking ----------
export type Table = {
  tableNo: number;
  seats: number;
};

// User form la type panradhu
export type BookingForm = {
  name: string;
  phone: string;
  email: string;
  date: string; // "2026-12-30"
  time: string; // "10:30"
  guests: number;
  tableNo: number | null; // table select pannala na null
};

export type BookingStatus = "pending" | "confirmed" | "cancelled";

// Booking success aana backend tharum data
export type Booking = {
  id: string; // "BB1023"
  name: string;
  phone: string;
  email: string;
  date: string;
  time: string;
  guests: number;
  tableNo: number;
  status: BookingStatus;
};

// Form errors: field name -> error message
export type BookingErrors = Partial<Record<keyof BookingForm | "form", string>>;



// ---------- Reviews ----------
export type Review = {
  id: number | string;
  name: string;
  rating: string; // 1 to 5
  // rating: number; // 1 to 5
  comment: string;
  date: string; // "2026-11-24"
};

// "Leave a little love" form
export type ReviewForm = {
  name: string;
  rating: number; // 0 = innum select pannala
  comment: string;
};

export type ReviewErrors = Partial<Record<keyof ReviewForm | "form", string>>;

// ---------- Contact ----------
export type ContactForm = {
  name: string;
  email: string;
  message: string;
};

export type ContactErrors = Partial<Record<keyof ContactForm | "form", string>>;

// Confirmation email status (modal la kaattum)
export type EmailStatus =
  | "sending" // anuppitu irukku
  | "sent" // user ku anuppitten
  | "limit" // indha browser ku innaikku limit mudinjiduchu
  | "not-configured" // .env la EmailJS keys illa
  | "failed"; // anuppa mudiyala

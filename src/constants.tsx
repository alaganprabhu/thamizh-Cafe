// Cafe details + settings. Maathanum na inga mattum maathina podhum.

export const CAFE = {
    name: "Thamizh bliss cafe",
    tagline: "Coffee & Good Company",
    phone: "+91 XXXXX XXXXX",
    email: "hello@thamizhblisscafe.example",
    hours: "Every day · 9:00 AM – 10:00 PM",
    instagram: "@thamizhblisscafe",
    address: "Cafe address coming soon",
  };
  
  // .env la irundhu varum (illana placeholder)
  export const WHATSAPP_NUMBER =
    import.meta.env.VITE_WHATSAPP_NUMBER || "91XXXXXXXXXX";
  
  // Navbar + footer links. id = section oda id
  export const NAV_LINKS = [
    { label: "Our story", href: "#story" },
    { label: "Menu", href: "#menu" },
    { label: "The love", href: "#reviews" },
    { label: "Gallery", href: "#gallery" },
    { label: "Find us", href: "#contact" },
  ];
  
  export const MARQUEE_WORDS = [
    "Fresh brews",
    "Cozy corners",
    "Good company",
    "Baked with love",
    "A little everyday bliss",
  ];

  // ---------- Booking settings ----------
export const TIME_SLOTS = [
  "09:00",
  "10:30",
  "12:00",
  "13:30",
  "15:00",
  "16:30",
  "18:00",
  "19:30",
];

// Oru booking evlo neram table ah hold pannum (minutes)
export const SLOT_MINUTES = 90;

export const MIN_GUESTS = 1;
export const MAX_GUESTS = 10;


// ---------- Email settings ----------
// Oru browser la oru naalaikku evlo bookings ku email anuppalam.
// (EmailJS free quota 200/month, adha yaaralum kaali pannaama irukka)
export const EMAIL_DAILY_LIMIT = 3;
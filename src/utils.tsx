import { MAX_GUESTS, MIN_GUESTS, SLOT_MINUTES, WHATSAPP_NUMBER } from "./constants";
import type { Booking, BookingErrors, BookingForm } from "./Types";

// ---------- Date / time helpers ----------

// "2026-12-30" format la date tharum. daysFromNow = 1 na naalaikku.
export function getDate(daysFromNow = 0): string {
  const d = new Date();
  d.setDate(d.getDate() + daysFromNow);
  const month = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${d.getFullYear()}-${month}-${day}`;
}

// "10:30" -> 630 (minutes). Compare panna easy.
export function toMinutes(time: string): number {
  const [hours, minutes] = time.split(":").map(Number);
  return hours * 60 + minutes;
}

// "10:30" -> "12:00" (90 min serthu)
export function getEndTime(time: string): string {
  const total = toMinutes(time) + SLOT_MINUTES;
  const hours = String(Math.floor(total / 60)).padStart(2, "0");
  const minutes = String(total % 60).padStart(2, "0");
  return `${hours}:${minutes}`;
}

// "2026-12-30" -> "Wed, 30 Dec 2026"
export function formatDate(date: string): string {
  return new Date(`${date}T00:00:00`).toLocaleDateString("en-IN", {
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

// Innaikku already mudinja time slot ah nu check
export function isSlotPassed(date: string, time: string): boolean {
  if (!date || !time || date !== getDate()) return false;
  const now = new Date();
  return toMinutes(time) <= now.getHours() * 60 + now.getMinutes();
}

// Rendu slots overlap aagudha? 90 min kulla irundha overlap.
// Example: 10:30 vs 12:00 = 90 min gap -> overlap illa
//          10:30 vs 11:00 = 30 min gap -> overlap
export function isOverlapping(timeA: string, timeB: string): boolean {
  return Math.abs(toMinutes(timeA) - toMinutes(timeB)) < SLOT_MINUTES;
}

// ---------- Validation ----------

// Form errors return pannum. Empty object = ellam correct.
export function validateBooking(form: BookingForm): BookingErrors {
  const errors: BookingErrors = {};

  if (form.name.trim().length < 2) {
    errors.name = "Please enter your name";
  }

  if (!/^[6-9]\d{9}$/.test(form.phone)) {
    errors.phone = "Enter a valid 10-digit mobile number";
  }

  if (!form.date) {
    errors.date = "Pick a date";
  } else if (form.date < getDate()) {
    errors.date = "Date can't be in the past";
  }

  if (!form.time) {
    errors.time = "Pick a time";
  } else if (isSlotPassed(form.date, form.time)) {
    errors.time = "That time has already passed";
  }

  if (form.guests < MIN_GUESTS || form.guests > MAX_GUESTS) {
    errors.guests = `Guests must be between ${MIN_GUESTS} and ${MAX_GUESTS}`;
  }

  if (form.tableNo === null) {
    errors.tableNo = "Please choose a table";
  }

  return errors;
}

// ---------- Reviews + Contact ----------

// "2026-11-24" -> "Nov 24, 2026"
export function formatShortDate(date: string): string {
  return new Date(`${date}T00:00:00`).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

// "Ananya Sharma" -> "AS"
export function getInitials(name: string): string {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word[0]?.toUpperCase() ?? "")
    .join("");
}

// export function validateReview(form: ReviewForm): ReviewErrors {
//   const errors: ReviewErrors = {};

//   if (form.name.trim().length < 2) {
//     errors.name = "Please enter your name";
//   }
//   if (form.rating < 1 || form.rating > 5) {
//     errors.rating = "Please pick a star rating";
//   }
//   if (form.comment.trim().length < 10) {
//     errors.comment = "Tell us a little more (at least 10 characters)";
//   } else if (form.comment.length > 300) {
//     errors.comment = "Please keep it under 300 characters";
//   }

//   return errors;
// }

// export function validateContact(form: ContactForm): ContactErrors {
//   const errors: ContactErrors = {};

//   if (form.name.trim().length < 2) {
//     errors.name = "Please enter your name";
//   }
//   if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
//     errors.email = "Enter a valid email address";
//   }
//   if (form.message.trim().length < 5) {
//     errors.message = "Write a short message";
//   }

//   return errors;
// }


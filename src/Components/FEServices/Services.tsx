import { sampleBookings } from "../mockData/Tables";
import type { Booking, BookingForm } from "../../Types";
import { isOverlapping } from "../../utils";

// .env la VITE_USE_MOCK=false pannina real backend call pannum
const USE_MOCK = import.meta.env.VITE_USE_MOCK !== "false";
const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

// Mock mode: bookings memory la irukkum (page refresh panna reset aagum)
const mockBookings: Booking[] = [...sampleBookings];

// Network delay simulate panna
const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

// -------------------------------------------------------------
// 1. Andha date + time ku booked aana table numbers
//    Backend: GET /api/bookings/booked-tables?date=2026-12-30&time=10:30
//    Response: [2, 7, 11]
// -------------------------------------------------------------
export async function getBookedTables(date: string, time: string): Promise<number[]> {
  if (USE_MOCK) {
    await wait(400);
    return mockBookings
      .filter(
        (b) => b.date === date && b.status !== "cancelled" && isOverlapping(b.time, time)
      )
      .map((b) => b.tableNo);
  }

  const response = await fetch(
    `${API_URL}/bookings/booked-tables?date=${date}&time=${time}`
  );
  if (!response.ok) throw new Error("Could not load tables");
  return response.json();
}

// -------------------------------------------------------------
// 2. Booking create pannum
//    Backend: POST /api/bookings   (body = form data)
//    Response: Booking object
// -------------------------------------------------------------
export async function createBooking(form: BookingForm): Promise<Booking> {
  if (USE_MOCK) {
    await wait(700);

    // Save panra munnadi marubadiyum check pannu.
    // Rendu perukku same table kidaikkaama irukka (double booking thadukka).
    const booked = await getBookedTables(form.date, form.time);
    if (form.tableNo === null || booked.includes(form.tableNo)) {
      throw new Error("Sorry, that table was just booked. Please pick another one.");
    }

    const booking: Booking = {
      id: `BB${1000 + mockBookings.length}`,
      name: form.name.trim(),
      phone: form.phone,
      date: form.date,
      time: form.time,
      guests: form.guests,
      tableNo: form.tableNo,
      status: "confirmed",
    };
    mockBookings.push(booking);
    return booking;
  }

  const response = await fetch(`${API_URL}/bookings`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(form),
  });

  if (!response.ok) {
    // Backend error message anuppuna adhai kaattu
    const data = await response.json().catch(() => null);
    throw new Error(data?.message || "Could not create booking. Please try again.");
  }
  return response.json();
}
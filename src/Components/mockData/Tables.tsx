import type { Booking, Table } from "../../Types";
import { getDate } from "../../utils";

// Cafe la irukkura 20 tables. seats = evlo per okkaralam.
// Backend vandhadhum idha /api/tables la irundhu kooda edukkalam.
export const TABLES: Table[] = Array.from({ length: 20 }, (_, index) => ({
  tableNo: index + 1,
  seats: index < 5 ? 2 : index < 15 ? 4 : 6, // T1-5: 2, T6-15: 4, T16-20: 6
}));

// Demo ku sila bookings (innaikku, naalaikku, naalai maraunaal).
// Idhu mock mode la mattum. Real backend la DB la irundhu varum.
const sample = [
  { day: 0, time: "10:30", tableNo: 2 },
  { day: 0, time: "10:30", tableNo: 7 },
  { day: 0, time: "12:00", tableNo: 5 },
  { day: 0, time: "18:00", tableNo: 11 },
  { day: 1, time: "10:30", tableNo: 1 },
  { day: 1, time: "10:30", tableNo: 8 },
  { day: 1, time: "12:00", tableNo: 14 },
  { day: 1, time: "19:30", tableNo: 17 },
  { day: 2, time: "13:30", tableNo: 3 },
  { day: 2, time: "18:00", tableNo: 9 },
];

export const sampleBookings: Booking[] = sample.map((item, index) => ({
  id: `BB${1000 + index}`,
  name: "Demo Guest",
  phone: "9876543210",
  email:"",
  date: getDate(item.day),
  time: item.time,
  guests: 2,
  tableNo: item.tableNo,
  status: "confirmed",
}));
import emailjs from "@emailjs/browser";
import { CAFE, EMAIL_DAILY_LIMIT } from "../../constants";
import type { Booking, EmailStatus } from "../../Types";
import { formatDate, getDate, getEndTime } from "../../utils";

// EmailJS keys (.env la irundhu). Public key frontend la theriyum, adhu normal.
// PRIVATE key ah inga kandippa podaadha.
const SERVICE_ID = "service_mx6n9l4";
const PUBLIC_KEY = "7BPjWaAJ9oIDVoR99";
const USER_TEMPLATE_ID = "template_3un83md";
const CAFE_TEMPLATE_ID = "template_i0n4klu";
// const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
// const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;
// const USER_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_USER_TEMPLATE_ID;
// const CAFE_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_CAFE_TEMPLATE_ID;



// 4 keys um irundha dhaan email work aagum
const EMAIL_CONFIGURED = Boolean(
    SERVICE_ID && PUBLIC_KEY && USER_TEMPLATE_ID && CAFE_TEMPLATE_ID
  );


// ---------------------------------------------------------------
// RISK PROTECTION 1: Daily limit (oru browser ku)
// localStorage la "innaikku evlo thadavai anuppinom" nu count pannum
// ---------------------------------------------------------------
const STORAGE_KEY = "bb_email_usage";

type Usage = { date: string; count: number };

function readUsage(): Usage {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const usage: Usage = JSON.parse(saved);
        // Innaikku date na adhe count, illana puthusa 0 la irundhu
        if (usage.date === getDate()) return usage;
      }
    } catch {
      // localStorage block aanaalum app crash aagaadhu
    }
    return { date: getDate(), count: 0 };
  }
  
  function hasReachedLimit(): boolean {
    return readUsage().count >= EMAIL_DAILY_LIMIT;
  }

function recordUsage() {
    try {
      const usage = readUsage();
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ date: usage.date, count: usage.count + 1 })
      );
    } catch {
      // ignore
    }
  }

// ---------------------------------------------------------------
// RISK PROTECTION 2: Template ku pogura text ah clean pannu
// < > remove, extra spaces remove, length limit
// ---------------------------------------------------------------
function clean(text: string, maxLength = 60): string {
    return text.replace(/[<>]/g, "").replace(/\s+/g, " ").trim().slice(0, maxLength);
  }
  
  // ---------------------------------------------------------------
  // Main function: booking save aana appuram call pannanum.
  // Idhu error THROW pannaadhu. Email fail aanaalum booking success dhaan.
  // ---------------------------------------------------------------

export async function sendBookingEmails(booking: Booking): Promise<EmailStatus> {
    if (!EMAIL_CONFIGURED) return "not-configured";
    if (hasReachedLimit()) return "limit";
  
    // Fail aanaalum count aagum (appo dhaan abuse thadukkum)
    recordUsage();
  
    // Rendu templates um same variables use pannum
    const params = {
      to_email: booking.email, // user template: "To Email" = {{to_email}}
      booking_id: booking.id,
      name: clean(booking.name, 40),
      customer_phone: booking.phone,
      customer_email: booking.email,
      date: formatDate(booking.date),
      time: `${booking.time} - ${getEndTime(booking.time)}`,
      guests: String(booking.guests),
      table_no: String(booking.tableNo),
      cafe_name: "Barista Bliss",
      cafe_address: clean(CAFE.address, 80),
      cafe_phone: CAFE.phone,
    };
  
    const options = { publicKey: PUBLIC_KEY };
  
    // allSettled = rendu um try pannum, onnu fail aanaalum matha onnu povum
    const [userResult, cafeResult] = await Promise.allSettled([
      emailjs.send(SERVICE_ID, USER_TEMPLATE_ID, params, options),
      emailjs.send(SERVICE_ID, CAFE_TEMPLATE_ID, params, options),
    ]);
  
    if (cafeResult.status === "rejected") {
      console.warn("Cafe alert email failed:", cafeResult.reason);
    }
    if (userResult.status === "rejected") {
      console.warn("User confirmation email failed:", userResult.reason);
      return "failed";
    }
    return "sent";
  }
  
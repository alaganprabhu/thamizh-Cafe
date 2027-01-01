import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import { Armchair, Check, Clock, Minus, Plus } from "lucide-react";
import Button from "./UI/Button";
import Toast from "./UI/Toast";import TableFloor from "./TableFloor";
import BookingConfirmation from "./BookingConfirmation";
import { MAX_GUESTS, MIN_GUESTS, TIME_SLOTS } from "../constants";
import { TABLES } from "./mockData/Tables";
import { createBooking, getBookedTables } from "./FEServices/Services";
import type { Booking, BookingErrors, BookingForm, EmailStatus  } from "../Types";
import { getDate, isSlotPassed, validateBooking } from "../utils";
import { sendBookingEmails } from "./FEServices/EmailServices";

const BOOKING_IMAGE =
  "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=1000&q=80";

// Form empty ah irukkumbodhu values
const emptyForm: BookingForm = {
  name: "",
  phone: "",
  email: "",
  date: "",
  time: "",
  guests: 2,
  tableNo: null,
};

export default function Booking() {
  // ---------- State ----------
  const [form, setForm] = useState<BookingForm>(emptyForm);
  const [errors, setErrors] = useState<BookingErrors>({});
  const [bookedTables, setBookedTables] = useState<number[]>([]); // andha slot la booked tables
  const [loadingTables, setLoadingTables] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [confirmedBooking, setConfirmedBooking] = useState<Booking | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const [emailStatus, setEmailStatus] = useState<EmailStatus>("sending");
  const [refreshCount, setRefreshCount] = useState(0); // idha +1 panna tables marubadi load aagum

  // Date + time rendum select panna dhaan tables kaattuvom
  const slotReady = form.date !== "" && form.time !== "";

  // ---------- Date / time maarina booked tables fetch pannu ----------
  useEffect(() => {
    if (!form.date || !form.time) {
      setBookedTables([]);
      return;
    }

    // User veegama date maathina, pazhaya response ah ignore pannanum
    let ignore = false;
    setLoadingTables(true);

    getBookedTables(form.date, form.time)
      .then((list) => {
        if (!ignore) setBookedTables(list);
      })
      .catch(() => {
        if (!ignore) setErrors((prev) => ({ ...prev, tableNo: "Could not load tables. Please try again." }));
      })
      .finally(() => {
        if (!ignore) setLoadingTables(false);
      });

    return () => {
      ignore = true;
    };
  }, [form.date, form.time, refreshCount]);

  // ---------- Handlers ----------

  // Name, phone maadhiri simple fields
  function updateField(field: "name" | "phone" | "email", value: string) {
    setForm((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: undefined, form: undefined }));
  }

  // Date / time / guests maarina table selection reset aagum
  // (munnadi select panna table ippo available ah irukkaadhu)
  function changeSlot(changes: Partial<BookingForm>) {
    setForm((prev) => ({ ...prev, ...changes, tableNo: null }));
    setErrors({});
  }

  function selectTable(tableNo: number) {
    setForm((prev) => ({ ...prev, tableNo }));
    setErrors((prev) => ({ ...prev, tableNo: undefined, form: undefined }));
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault(); // page reload aagaama

    const foundErrors = validateBooking(form);
    if (Object.keys(foundErrors).length > 0) {
      setErrors(foundErrors);
      return;
    }

    setSubmitting(true);
    try {
      const booking = await createBooking(form);
      setConfirmedBooking(booking); // modal open aagum
      setToast(`Table ${booking.tableNo} booked successfully!`);
      setForm(emptyForm);

      // Booking save aana appuram email. Wait pannaama background la.
      // sendBookingEmails error throw pannaadhu, status mattum return pannum.
      setEmailStatus("sending");
      sendBookingEmails(booking).then(setEmailStatus);

    } catch (error) {
      // Example: andha table vera yaaro book pannitaanga
      const message = error instanceof Error ? error.message : "Something went wrong. Please try again.";
      setErrors({ form: message });
      setForm((prev) => ({ ...prev, tableNo: null }));
      setRefreshCount((count) => count + 1); // tables list refresh
    } finally {
      setSubmitting(false);
    }
  }

  // ---------- UI ----------
  return (
    <section id="booking" className="section-space">
      <div className="cafe-wrap booking-layout">
        {/* Left: text + image */}
        <div>
          <p className="eyebrow">
            <Armchair size={13} /> A PLACE FOR YOU
          </p>
          <h2 className="section-title mt-4">
            Good company. Great coffee.{" "}
            <span className="text-primary">Your table awaits.</span>
          </h2>
          <p className="section-copy mt-5">
            A catch-up, a first date, or a little me-time. Make yourself at home,
            we'll save you a seat.
          </p>

          <div className="mt-5 flex gap-6 text-[12px]">
            <span className="flex items-center gap-2">
              <Check size={14} className="text-primary" /> No booking fee
            </span>
            <span className="flex items-center gap-2">
              <Clock size={14} className="text-primary" /> 90 minutes of bliss
            </span>
          </div>

          <div className="booking-visual">
            <img src={BOOKING_IMAGE} alt="Cozy corner at thamizh Bliss cafe" />
            <span className="booking-note">Your favourite new corner ♡</span>
          </div>
        </div>

        {/* Right: form */}
        <form className="booking-form" onSubmit={handleSubmit} noValidate>
          <h3 className="text-[22px] font-bold">Save your seat</h3>
          <p className="mb-6 text-[12px] text-muted-foreground">A little plan for a lovely day.</p>

          {/* Name + phone */}
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="name" className="field-label">Your name</label>
              <input
                id="name"
                className="cafe-input"
                placeholder="e.g. Ananya"
                value={form.name}
                onChange={(e) => updateField("name", e.target.value)}
              />
              {errors.name && <p className="error-text">{errors.name}</p>}
            </div>
            <div>
              <label htmlFor="phone" className="field-label">Phone number</label>
              <input
                id="phone"
                className="cafe-input"
                placeholder="Your mobile number"
                inputMode="numeric"
                maxLength={10}
                value={form.phone}
                // Numbers mattum allow pannum
                onChange={(e) => updateField("phone", e.target.value.replace(/\D/g, ""))}
              />
              {errors.phone && <p className="error-text">{errors.phone}</p>}
            </div>
            {/* Email (confirmation inga varum) */}
          <div className="mt-4">
            <label htmlFor="email" className="field-label">Email (for your confirmation)</label>
            <input
              id="email"
              type="email"
              className="cafe-input"
              placeholder="you@example.com"
              maxLength={80}
              value={form.email}
              onChange={(e) => updateField("email", e.target.value)}
            />
            {errors.email && <p className="error-text">{errors.email}</p>}
          </div>
          </div>

          {/* Date + guests */}
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="date" className="field-label">Pick a date</label>
              <input
                id="date"
                type="date"
                className="cafe-input"
                min={getDate()}
                value={form.date}
                onChange={(e) =>
                  changeSlot({
                    date: e.target.value,
                    // Innaikku nu select panna, mudinja time ah clear pannu
                    time: isSlotPassed(e.target.value, form.time) ? "" : form.time,
                  })
                }
              />
              {errors.date && <p className="error-text">{errors.date}</p>}
            </div>

            <div>
              <span className="field-label">Guests</span>
              <div className="cafe-input flex items-center justify-between">
                <button
                  type="button"
                  aria-label="Fewer guests"
                  disabled={form.guests <= MIN_GUESTS}
                  onClick={() => changeSlot({ guests: form.guests - 1 })}
                  className="disabled:opacity-30"
                >
                  <Minus size={16} />
                </button>
                <span className="font-semibold">{form.guests}</span>
                <button
                  type="button"
                  aria-label="More guests"
                  disabled={form.guests >= MAX_GUESTS}
                  onClick={() => changeSlot({ guests: form.guests + 1 })}
                  className="disabled:opacity-30"
                >
                  <Plus size={16} />
                </button>
              </div>
            </div>
          </div>

          {/* Time slots */}
          <div className="mt-5">
            <span className="field-label">What time works for you?</span>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
              {TIME_SLOTS.map((slot) => {
                const passed = isSlotPassed(form.date, slot);
                const selected = form.time === slot;
                return (
                  <button
                    key={slot}
                    type="button"
                    disabled={passed}
                    aria-pressed={selected}
                    onClick={() => changeSlot({ time: slot })}
                    className={`rounded-full border py-2 text-[12px] font-semibold transition disabled:cursor-not-allowed disabled:opacity-40 ${
                      selected
                        ? "border-espresso bg-espresso text-cream"
                        : "border-border bg-background hover:border-primary"
                    }`}
                  >
                    {slot}
                  </button>
                );
              })}
            </div>
            {errors.time && <p className="error-text">{errors.time}</p>}
          </div>

          {/* Table selection */}
          <div className="mt-5">
            <div className="mb-2 flex items-center justify-between">
              <span className="text-[12px] font-semibold">Choose your little corner</span>
              <span className="text-[10px] text-muted-foreground">
                {TABLES.length} tables · {form.guests} {form.guests === 1 ? "guest" : "guests"}
              </span>
            </div>

            {!slotReady && (
              <div className="grid place-items-center gap-2 rounded-2xl border border-dashed border-border bg-background py-10 text-[12px] text-muted-foreground">
                <Armchair size={18} />
                Pick a date and time to find your table.
              </div>
            )}

            {slotReady && loadingTables && (
              <div className="grid place-items-center rounded-2xl border border-dashed border-border bg-background py-10 text-[12px] text-muted-foreground">
                Finding free tables...
              </div>
            )}

            {slotReady && !loadingTables && (
              <TableFloor
                bookedTables={bookedTables}
                guests={form.guests}
                selectedTable={form.tableNo}
                onSelect={selectTable}
              />
            )}

            {errors.tableNo && <p className="error-text">{errors.tableNo}</p>}
          </div>

          {errors.form && <p className="error-text mt-4 text-center">{errors.form}</p>}

          <Button type="submit" arrow disabled={submitting} className="mt-6 w-full py-3.5">
            {submitting ? "Booking your table..." : "Book my table"}
          </Button>

          <p className="mt-3 text-center text-[10px] text-muted-foreground">
            Demo reservations · Made with love, not a booking fee.
          </p>
        </form>
      </div>

      {/* Success modal + toast */}
      <BookingConfirmation booking={confirmedBooking} emailStatus={emailStatus} onClose={() => setConfirmedBooking(null)} />
      <Toast message={toast} onClose={() => setToast(null)} />
    </section>
  );
}
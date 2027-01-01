// import { MessageCircle } from "lucide-react";
// import Button from "./UI/Button";
// import Confetti from "./ui/Confetti";
import Modal from "./UI/Modal";
import type { Booking, EmailStatus  } from "../Types";
import {  formatDate, getEndTime } from "../utils";

type BookingConfirmationProps = {
  booking: Booking | null; // null na modal close
  emailStatus: EmailStatus;
  onClose: () => void;
};

// Email status padi enna message kaattanum
function getEmailMessage(status: EmailStatus, email: string): string {
  switch (status) {
    case "sending":
      return "Sending your confirmation email...";
    case "sent":
      return `Confirmation sent to ${email}. Please check your spam folder too.`;
    case "limit":
      return "Email limit reached for today on this browser. Use the WhatsApp button below.";
    case "failed":
      return "We couldn't send the email, but your table is booked. Use the WhatsApp button below.";
    case "not-configured":
      return "Email confirmation is turned off in this demo.";
  }
}

export default function BookingConfirmation({
  booking,
  emailStatus,
  onClose,
}: BookingConfirmationProps) {
  return (
    <Modal open={booking !== null} onClose={onClose}>
      {booking && (
        <>
          {/* <Confetti /> */}

          <p className="font-note text-[26px] text-primary">You're all set!</p>
          <h3 className="mt-1 text-[26px] font-bold">
            Table {booking.tableNo} is yours, {booking.name.split(" ")[0]}.
          </h3>

          {/* Booking details */}
          <dl className="mt-6 space-y-3 rounded-2xl bg-background p-5 text-[13px]">
            <Row label="Booking ID" value={booking.id} />
            <Row label="Date" value={formatDate(booking.date)} />
            <Row label="Time" value={`${booking.time} – ${getEndTime(booking.time)}`} />
            <Row label="Guests" value={String(booking.guests)} />
            <Row label="Table" value={`T${booking.tableNo}`} />
          </dl>

          {/* Email status */}
          <p className="mt-4 text-center text-[12px] text-muted-foreground" role="status">
            {getEmailMessage(emailStatus, booking.email)}
          </p>

          {/* WhatsApp: pre-filled message cafe number ku povum */}
          {/* <div className="mt-5 flex flex-col gap-3">
            <a
              href={buildWhatsAppLink(booking)}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-5 py-3 text-[13px] font-bold text-espresso transition hover:-translate-y-0.5"
            >
              <MessageCircle size={16} /> Confirm on WhatsApp
            </a>
            <Button variant="dark" onClick={onClose}>
              Done
            </Button>
          </div> */}
        </>
      )}
    </Modal>
  );
}

// Oru row: left la label, right la value
function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between gap-4">
      <dt className="text-muted-foreground">{label}</dt>
      <dd className="font-semibold">{value}</dd>
    </div>
  );
}
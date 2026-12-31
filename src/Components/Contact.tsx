// import { useState } from "react";
// import type { FormEvent } from "react";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
// import Button from "./UI/Button";
// import Toast from "./UI/Toast";
import { CAFE } from "../constants";
// import { sendContactMessage } from "../services/contactService";
// import type { ContactErrors, ContactForm } from "../types";
// import { validateContact } from "..";

// const emptyForm: ContactForm = { name: "", email: "", message: "" };

export default function Contact() {
//   const [form, setForm] = useState<ContactForm>(emptyForm);
//   const [errors, setErrors] = useState<ContactErrors>({});
//   const [sending, setSending] = useState(false);
//   const [toast, setToast] = useState<string | null>(null);

//   function updateField(field: keyof ContactForm, value: string) {
//     setForm((prev) => ({ ...prev, [field]: value }));
//     setErrors((prev) => ({ ...prev, [field]: undefined, form: undefined }));
//   }

//   async function handleSubmit(e: FormEvent) {
//     e.preventDefault();

//     const foundErrors = validateContact(form);
//     if (Object.keys(foundErrors).length > 0) {
//       setErrors(foundErrors);
//       return;
//     }

//     setSending(true);
//     try {
//       await sendContactMessage(form);
//       setToast("Message sent. We'll say hello soon!");
//       setForm(emptyForm);
//     } catch (error) {
//       const message = error instanceof Error ? error.message : "Something went wrong. Please try again.";
//       setErrors({ form: message });
//     } finally {
//       setSending(false);
//     }
//   }

  return (
    <section id="contact" className="contact-section section-space">
    {/* <section id="contact" className="contact-section section-space"> */}
      <div style={{display: "flex", justifyContent:"center", alignItems:"center", flexDirection:"column", width:"100%"}}>
        {/* Left: cafe details */}
        {/* <div> */}
          <p className="eyebrow">
            <MapPin size={13} /> FOLLOW THE COFFEE AROMA
          </p>
          <h2 className="section-title mt-4">
            See you
            <span className="block font-note text-[0.95em] font-medium italic">at our place.</span>
          </h2>

          <ul className="mt-6 space-y-4 text-[13px]">
            <li className="flex gap-3">
              <MapPin size={16} className="mt-0.5 shrink-0 text-primary" />
              <span>
                <strong>thamizh cafe</strong>
                <br />
                <span className="text-[12px]">{CAFE.address}</span>
              </span>
            </li>
            <li className="flex items-center gap-3">
              <Clock size={16} className="shrink-0 text-primary" /> {CAFE.hours}
            </li>
            <li className="flex items-center gap-3">
              <Phone size={16} className="shrink-0 text-primary" /> {CAFE.phone}
            </li>
            <li className="flex items-center gap-3">
              <Mail size={16} className="shrink-0 text-primary" /> {CAFE.email}
            </li>
          </ul>

          {/* Real map ah later Google Maps embed (iframe) la maathalam */}
          <div className="map-placeholder mt-8 text-center text-[12px]">
            <MapPin size={18} className="text-primary" />
            <p>Your next happy place, pinned soon.</p>
            <p className="text-[10px] text-muted-foreground">Map location coming soon</p>
          </div>
        {/* </div> */}

        {/* Right: contact form */}
        {/* <form onSubmit={handleSubmit} noValidate>
          <h3 className="text-[26px] font-bold">Say hello.</h3>
          <p className="mb-6 mt-1 text-[13px]">A question, a suggestion, or just a little love?</p>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="contact-name" className="field-label">Your name</label>
              <input
                id="contact-name"
                className="cafe-input"
                placeholder="Your lovely name"
                value={form.name}
                onChange={(e) => updateField("name", e.target.value)}
              />
              {errors.name && <p className="error-text">{errors.name}</p>}
            </div>
            <div>
              <label htmlFor="contact-email" className="field-label">Your email</label>
              <input
                id="contact-email"
                type="email"
                className="cafe-input"
                placeholder="you@example.com"
                value={form.email}
                onChange={(e) => updateField("email", e.target.value)}
              />
              {errors.email && <p className="error-text">{errors.email}</p>}
            </div>
          </div>

          <div className="mt-4">
            <label htmlFor="contact-message" className="field-label">What's on your mind?</label>
            <textarea
              id="contact-message"
              rows={4}
              className="cafe-input"
              placeholder="We're all ears..."
              value={form.message}
              onChange={(e) => updateField("message", e.target.value)}
            />
            {errors.message && <p className="error-text">{errors.message}</p>}
          </div>

          {errors.form && <p className="error-text mt-3">{errors.form}</p>}

          <Button type="submit" variant="dark" arrow disabled={sending} className="mt-5">
            {sending ? "Sending..." : "Send a little hello"}
          </Button>
        </form> */}
      </div>

      {/* <Toast message={toast} onClose={() => setToast(null)} /> */}
    </section>
  );
}
import { useState } from "react";

/** Front-end interest form. Connect to the approved admissions API before production. */
export function EnquiryForm() {
  const [submitted, setSubmitted] = useState(false);
  return <form onSubmit={(event) => { event.preventDefault(); setSubmitted(true); }} onChange={() => setSubmitted(false)}>
    <label>Full name<input name="name" type="text" autoComplete="name" placeholder="Your full name" required/></label>
    <label>Email address<input name="email" type="email" autoComplete="email" placeholder="you@example.com" required/></label>
    <label>Phone number<input name="phone" type="tel" autoComplete="tel" placeholder="Your phone number" required/></label>
    <label>Area of interest<select name="interest" defaultValue=""><option value="" disabled>Select an option</option><option>Certificate in Theology</option><option>Diploma in Theology</option><option>Pastoral Ministry</option><option>General enquiry</option><option>Campus visit</option></select></label>
    <label>Message (optional)<textarea name="message" rows={3} placeholder="How can we help?"/></label>
    <button type="submit">Send enquiry <span aria-hidden>→</span></button>
    <p role="status" aria-live="polite">{submitted ? "Thank you. This is a preview form and your enquiry has not been sent. Please use the College's verified contact channel once published." : "Your details are not transmitted from this preview website."}</p>
  </form>;
}

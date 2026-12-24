import { useState } from "react";

/** Short information-request form, intentionally separate from the admission application. */
export function InformationRequestForm() {
  const [submitted, setSubmitted] = useState(false);
  return <form onSubmit={(event) => { event.preventDefault(); setSubmitted(true); }} onChange={() => setSubmitted(false)}>
    <label>Full name<input name="name" autoComplete="name" required placeholder="Your full name"/></label>
    <label>Email address<input name="email" type="email" autoComplete="email" required placeholder="you@example.com"/></label>
    <label>Phone number<input name="phone" type="tel" autoComplete="tel" required placeholder="+234…"/></label>
    <label>What information do you need?<select name="topic" defaultValue="" required><option value="" disabled>Select a topic</option><option>Programmes and courses</option><option>Admission requirements</option><option>Fees and financial assistance</option><option>Campus visit</option><option>General information</option></select></label>
    <label>Your question<textarea name="message" rows={4} placeholder="Write your question here…"/></label>
    <button type="submit">Request information <span aria-hidden>→</span></button>
    <p role="status" aria-live="polite">{submitted ? "Thank you. This preview request has not been sent. The College's verified enquiry channel will be added before launch." : "Your details are not transmitted from this preview website."}</p>
  </form>;
}

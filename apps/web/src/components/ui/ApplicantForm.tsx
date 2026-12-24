import { useState } from "react";

/** Admission application preview. Connect to the College-approved admissions backend before launch. */
export function ApplicantForm() {
  const [submitted, setSubmitted] = useState(false);
  return <form className="application-form" onSubmit={(event) => { event.preventDefault(); setSubmitted(true); }} onChange={() => setSubmitted(false)}>
    <div className="form-section-heading"><span>01</span><div><h3>Personal information</h3><p>Tell us how to identify and contact you.</p></div></div>
    <div className="form-two-columns">
      <label>First name<input name="firstName" autoComplete="given-name" required placeholder="First name"/></label>
      <label>Last name<input name="lastName" autoComplete="family-name" required placeholder="Last name"/></label>
      <label>Other names (optional)<input name="otherNames" placeholder="Other names"/></label>
      <label>Date of birth<input name="dateOfBirth" type="date" required/></label>
      <label>Email address<input name="email" type="email" autoComplete="email" required placeholder="you@example.com"/></label>
      <label>Phone number<input name="phone" type="tel" autoComplete="tel" required placeholder="+234…"/></label>
      <label>Gender<select name="gender" defaultValue="" required><option value="" disabled>Select gender</option><option>Male</option><option>Female</option><option>Prefer not to say</option></select></label>
      <label>State of origin<input name="state" required placeholder="State"/></label>
      <label className="form-full">Residential address<textarea name="address" rows={2} required placeholder="Your current address"/></label>
    </div>
    <div className="form-section-heading"><span>02</span><div><h3>Academic background</h3><p>Provide your most recent educational details.</p></div></div>
    <div className="form-two-columns">
      <label>Highest qualification<input name="qualification" required placeholder="e.g. SSCE, Diploma, Degree"/></label>
      <label>Institution attended<input name="institution" required placeholder="Name of institution"/></label>
      <label>Year completed<input name="yearCompleted" type="number" min="1950" max="2100" required placeholder="YYYY"/></label>
      <label>Previous ministry / church experience (optional)<input name="ministryExperience" placeholder="Briefly state your experience"/></label>
    </div>
    <div className="form-section-heading"><span>03</span><div><h3>Programme selection</h3><p>Choose the programme you wish to apply for.</p></div></div>
    <div className="form-two-columns">
      <label className="form-full">Programme of interest<select name="programme" defaultValue="" required><option value="" disabled>Select a programme</option><option>Certificate in Theology (proposed)</option><option>Advanced Certificate in Theology (proposed)</option><option>Diploma in Theology (proposed)</option><option>Advanced Diploma in Theology (proposed)</option><option>Certificate in Pastoral Ministry (proposed)</option><option>Diploma in Pastoral Ministry (proposed)</option></select><small>Programme names are provisional and subject to official confirmation.</small></label>
      <label>Preferred admission session<input name="session" placeholder="e.g. 2027/2028"/></label>
      <label>How did you hear about us?<select name="referral" defaultValue=""><option value="">Select an option</option><option>Church</option><option>Friend or family</option><option>Social media</option><option>Website</option><option>Other</option></select></label>
      <label className="form-full">Why do you wish to study at the College?<textarea name="motivation" rows={4} required placeholder="Briefly tell us about your interest in theological education…"/></label>
      <label className="form-full">Supporting documents (optional)<input name="documents" type="file" multiple accept=".pdf,.jpg,.jpeg,.png"/><small>File selection is a preview only; uploads are not transmitted until the admissions system is connected.</small></label>
    </div>
    <label className="consent-check"><input type="checkbox" required/> I confirm that the information supplied is accurate to the best of my knowledge and consent to being contacted about this application.</label>
    <button type="submit" className="form-submit">Submit application of interest <span aria-hidden>→</span></button>
    <p className="form-status" role="status" aria-live="polite">{submitted ? "Thank you. Your application preview has been completed locally, but has NOT been sent to the College. Please wait for official application channels." : "Preview form only — no information is transmitted or stored. Official admission instructions will be published after confirmation."}</p>
  </form>;
}

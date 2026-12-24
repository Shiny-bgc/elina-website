"use client";
import { useState, type FormEvent } from "react";

export default function EnquiryForm({ interest }: { interest: string }) {
  const [draft, setDraft] = useState("");
  function prepare(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const subject = "ELINA enquiry: " + String(data.get("interest") || "Kitchen project");
    const body = ["Name: " + data.get("name"), "Email: " + data.get("email"), "Company: " + (data.get("company") || "Not provided"), "Area of interest: " + data.get("interest"), "", String(data.get("message"))].join("\n");
    setDraft("mailto:sales@elina.so?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body));
  }
  return <form className="enquiry-form" onSubmit={prepare} onChange={() => setDraft("")}>
    <label>Your name <input name="name" required autoComplete="name" /></label>
    <label>Email address <input name="email" type="email" required autoComplete="email" /></label>
    <label>Company <input name="company" autoComplete="organization" /></label>
    <label>Area of interest <input name="interest" defaultValue={interest} placeholder="e.g. Kitchen Design & MEP" required /></label>
    <label>Project requirements <textarea name="message" rows={5} required placeholder="Tell us about your location, timeline and equipment needs." /></label>
    <button className="button" type="submit">Prepare email ↗</button>
    {draft && <div className="draft-notice" role="status">Your draft is ready. <a href={draft}>Open in your email app ↗</a><small>Review and send it from your email app.</small></div>}
  </form>;
}

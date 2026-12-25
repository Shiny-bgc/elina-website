"use client";
import { useState, type FormEvent } from "react";

export default function EnquiryForm({ interest }: { interest: string }) {
  const [status, setStatus] = useState("");
  const [fallbackLink, setFallbackLink] = useState("");
  const [saving, setSaving] = useState(false);
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    setSaving(true);
    setStatus("");
    setFallbackLink("");
    const values = Object.fromEntries(new FormData(form).entries());
    try {
      const response = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const result = await response.json() as { error?: string };
      if (!response.ok) throw new Error(result.error || "We could not save your enquiry.");
      form.reset();
      setStatus("Thank you. Your enquiry has been received by our team.");
    } catch (error) {
      setStatus(error instanceof Error ? error.message : "We could not save your enquiry. Please email sales@elina.so.");
      const subject = `ELINA enquiry: ${String(values.interest || "Kitchen project")}`;
      const body = [`Name: ${values.name}`, `Email: ${values.email}`, `Company: ${values.company || "Not provided"}`, `Area of interest: ${values.interest}`, "", String(values.message)].join("\n");
      setFallbackLink(`mailto:sales@elina.so?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`);
    } finally {
      setSaving(false);
    }
  }
  return <form className="enquiry-form" onSubmit={submit} onChange={() => { setStatus(""); setFallbackLink(""); }}>
    <label className="form-trap" aria-hidden="true" tabIndex={-1}>Website <input name="website" tabIndex={-1} autoComplete="off" /></label>
    <label>Your name <input name="name" required autoComplete="name" /></label>
    <label>Email address <input name="email" type="email" required autoComplete="email" /></label>
    <label>Company <input name="company" autoComplete="organization" /></label>
    <label>Area of interest <input name="interest" defaultValue={interest} placeholder="e.g. Kitchen Design & MEP" required /></label>
    <label>Project requirements <textarea name="message" rows={5} required placeholder="Tell us about your location, timeline and equipment needs." /></label>
    <button className="button" type="submit" disabled={saving}>{saving ? "Sending…" : "Send enquiry ↗"}</button>
    {status && <div className="draft-notice" role="status">{status}{fallbackLink && <> <a href={fallbackLink}>Prepare an email with your enquiry ↗</a></>}</div>}
  </form>;
}

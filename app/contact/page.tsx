import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import EnquiryForm from "./enquiry-form";
import { company } from "../../lib/company";

export const metadata: Metadata = { title: "Project enquiries", description: "Prepare an enquiry for your commercial kitchen project." };

async function FormWithInterest({ searchParams }: { searchParams: Promise<{ interest?: string; service?: string }> }) {
  const { interest, service } = await searchParams;
  const serviceInterest = service === "installation" ? "Equipment installation" : service === "annual-maintenance" ? "1 year Annual Maintenance Contract (AMC)" : "";
  return <EnquiryForm interest={interest ?? serviceInterest}/>;
}

export default function ContactPage({ searchParams }: { searchParams: Promise<{ interest?: string; service?: string }> }) {
  return <main className="section wrap contact-page">
    <div><Link href="/" className="back-link dark">← Back to home</Link><p className="eyebrow">PROJECT ENQUIRIES</p><h1>Tell us about your kitchen.</h1><p className="lead">Share your project requirements to prepare an enquiry for the ELINA sales team.</p>
      <div className="contact-details"><h3>Sales enquiries</h3><a href={"tel:" + company.salesTel}>{company.salesPhone}</a><a href={"mailto:" + company.salesEmail}>{company.salesEmail}</a>
      <h3>Visit us in Bengaluru</h3><address>{company.address.map(line => <span key={line}>{line}</span>)}</address></div>
    </div>
    <Suspense fallback={<p>Loading enquiry form…</p>}><FormWithInterest searchParams={searchParams}/></Suspense>
  </main>;
}

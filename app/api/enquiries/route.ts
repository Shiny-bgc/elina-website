import { NextResponse } from "next/server";

export const runtime = "nodejs";

type Enquiry = {
  name?: unknown;
  email?: unknown;
  company?: unknown;
  interest?: unknown;
  message?: unknown;
  website?: unknown;
};

const cleanText = (value: unknown, max: number) => typeof value === "string" ? value.trim().slice(0, max) : "";

export async function POST(request: Request) {
  let data: Enquiry;
  try {
    data = await request.json() as Enquiry;
  } catch {
    return NextResponse.json({ error: "Please submit the form again." }, { status: 400 });
  }

  // Quietly accept bot submissions without storing them.
  if (cleanText(data.website, 200)) return NextResponse.json({ ok: true });

  const name = cleanText(data.name, 120);
  const email = cleanText(data.email, 254).toLowerCase();
  const company = cleanText(data.company, 160);
  const interest = cleanText(data.interest, 160);
  const message = cleanText(data.message, 5000);
  if (!name || !interest || !message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ error: "Please check the required fields and email address." }, { status: 400 });
  }

  const supabaseUrl = process.env.SUPABASE_URL?.replace(/\/$/, "");
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!supabaseUrl || !serviceKey) {
    console.error("Enquiry storage is not configured: Supabase server environment variables are missing.");
    return NextResponse.json({ error: "The enquiry form is temporarily unavailable. Please email sales@elina.so." }, { status: 503 });
  }

  try {
    const response = await fetch(`${supabaseUrl}/rest/v1/customer_enquiries`, {
      method: "POST",
      headers: {
        apikey: serviceKey,
        Authorization: `Bearer ${serviceKey}`,
        "Content-Type": "application/json",
        Prefer: "return=minimal",
      },
      body: JSON.stringify({ name, email, company: company || null, interest, message }),
      cache: "no-store",
    });
    if (!response.ok) {
      console.error("Supabase did not accept an enquiry; status:", response.status);
      return NextResponse.json({ error: "We could not save your enquiry. Please email sales@elina.so." }, { status: 502 });
    }
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Enquiry database request failed:", error);
    return NextResponse.json({ error: "We could not save your enquiry. Please email sales@elina.so." }, { status: 502 });
  }
}

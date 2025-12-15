import { NextResponse } from "next/server";
import { z } from "zod";
import { createClient } from "@supabase/supabase-js";

const InquirySchema = z.object({
  name: z.string().max(80).optional().or(z.literal("")),
  email: z.string().email().optional().or(z.literal("")),
  phone: z.string().max(40).optional().or(z.literal("")),
  message: z.string().min(3).max(2000)
});

function escapeHtml(input: string) {
  return input
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll("\"", "&quot;")
    .replaceAll("'", "&#039;");
}

export async function POST(req: Request) {
  const json = await req.json().catch(() => null);
  const parsed = InquirySchema.safeParse(json);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid form submission." }, { status: 400 });
  }

  const { name, email, phone, message } = parsed.data;

  // 1) Store inquiry in Supabase (recommended) so you have a backup history even if email fails.
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anon = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (url && anon) {
    const supabase = createClient(url, anon);
    await supabase
      .from("inquiries")
      .insert({
        name: name || null,
        email: email || null,
        phone: phone || null,
        message,
        source: "website"
      })
      .then(() => null)
      .catch(() => null);
  }

  // 2) Optional: Email notification (configure env vars to enable)
  const resendKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL;

  if (resendKey && to && from) {
    const safe = {
      name: escapeHtml(name || ""),
      email: escapeHtml(email || ""),
      phone: escapeHtml(phone || ""),
      message: escapeHtml(message)
    };

    const subject = `New website inquiry${safe.phone ? ` — ${safe.phone}` : ""}`;

    const html = `
      <div style="font-family: ui-sans-serif, -apple-system, Segoe UI, Arial; line-height:1.5">
        <h2 style="margin:0 0 12px">New inquiry from EliteFurniture website</h2>
        <p style="margin:0 0 6px"><b>Name:</b> ${safe.name || "(not provided)"}</p>
        <p style="margin:0 0 6px"><b>Email:</b> ${safe.email || "(not provided)"}</p>
        <p style="margin:0 0 12px"><b>Phone:</b> ${safe.phone || "(not provided)"}</p>
        <div style="padding:12px; border:1px solid #e5e7eb; border-radius:12px; background:#fafafa">
          ${safe.message.replaceAll("\n", "<br />")}
        </div>
        <p style="margin:12px 0 0; color:#6b7280; font-size:12px">Source: website inquiry form</p>
      </div>
    `;

    await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${resendKey}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        from,
        to,
        subject,
        html
      })
    }).catch(() => null);
  }

  return NextResponse.json({ ok: true });
}

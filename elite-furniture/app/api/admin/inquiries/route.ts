import { NextRequest, NextResponse } from "next/server";
import { requireAdmin } from "@/lib/requireAdmin";
import { supabaseAdmin } from "@/lib/supabaseAdmin";

export async function GET(req: NextRequest) {
  try {
    requireAdmin(req);
    const { data, error } = await supabaseAdmin
      .from("inquiries")
      .select("id,name,email,phone,message,status,source,created_at")
      .order("created_at", { ascending: false })
      .limit(25);
    if (error) return NextResponse.json({ ok: false, error: error.message }, { status: 500 });
    return NextResponse.json({ ok: true, inquiries: data ?? [] });
  } catch (e: any) {
    const status = e?.status ?? 500;
    return NextResponse.json({ ok: false, error: e?.message ?? "Failed." }, { status });
  }
}

export async function PATCH(req: NextRequest) {
  try {
    requireAdmin(req);
    const body = await req.json().catch(() => ({}));
    const id = String(body.id ?? "");
    const status = String(body.status ?? "");
    if (!id) return NextResponse.json({ ok: false, error: "id is required." }, { status: 400 });
    if (!status) return NextResponse.json({ ok: false, error: "status is required." }, { status: 400 });

    const { error } = await supabaseAdmin.from("inquiries").update({ status }).eq("id", id);
    if (error) return NextResponse.json({ ok: false, error: error.message }, { status: 500 });
    return NextResponse.json({ ok: true });
  } catch (e: any) {
    const status = e?.status ?? 500;
    return NextResponse.json({ ok: false, error: e?.message ?? "Failed." }, { status });
  }
}

import { NextRequest, NextResponse } from "next/server";
import { requireAdmin } from "@/lib/requireAdmin";
import { supabaseAdmin } from "@/lib/supabaseAdmin";
import { slugify } from "@/lib/slug";

export async function GET(req: NextRequest) {
  try {
    requireAdmin(req);
    const { data, error } = await supabaseAdmin
      .from("promotions")
      .select("*")
      .order("created_at", { ascending: false })
      .limit(200);
    if (error) return NextResponse.json({ ok: false, error: error.message }, { status: 500 });
    return NextResponse.json({ ok: true, promotions: data ?? [] });
  } catch (e: any) {
    const status = e?.status ?? 500;
    return NextResponse.json({ ok: false, error: e?.message ?? "Failed." }, { status });
  }
}

export async function POST(req: NextRequest) {
  try {
    requireAdmin(req);
    const body = await req.json();

    const name = String(body.name ?? "Weekly Special").trim();
    const visibility = (body.visibility === "members" ? "members" : "public") as "public" | "members";
    const percent_off = Math.max(0, Math.min(95, Number(body.percent_off ?? 10)));
    const applies_to = (body.applies_to === "all" ? "all" : "category") as "all" | "category";
    const category_slug = applies_to === "category" ? (String(body.category_slug ?? "living") as any) : null;

    const slug = slugify(`${name}-${applies_to}-${category_slug ?? "all"}-${percent_off}`);

    const { error } = await supabaseAdmin.from("promotions").insert({
      name,
      slug,
      visibility,
      percent_off,
      applies_to,
      category_slug,
      product_id: null,
      starts_at: null,
      ends_at: null,
      is_weekly: body.is_weekly !== false,
      is_active: body.is_active !== false
    });

    if (error) return NextResponse.json({ ok: false, error: error.message }, { status: 500 });
    return NextResponse.json({ ok: true });
  } catch (e: any) {
    const status = e?.status ?? 500;
    return NextResponse.json({ ok: false, error: e?.message ?? "Failed." }, { status });
  }
}

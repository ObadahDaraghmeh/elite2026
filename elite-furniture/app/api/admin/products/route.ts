import { NextRequest, NextResponse } from "next/server";
import { requireAdmin } from "@/lib/requireAdmin";
import { supabaseAdmin } from "@/lib/supabaseAdmin";
import { slugify } from "@/lib/slug";

type VariantInput = {
  color?: string;
  configuration?: string;
  price_cents?: number | null;
  inventory?: number | null;
};

export async function GET(req: NextRequest) {
  try {
    requireAdmin(req);
    const { data, error } = await supabaseAdmin
      .from("products")
      .select("*")
      .order("created_at", { ascending: false })
      .limit(200);

    if (error) return NextResponse.json({ ok: false, error: error.message }, { status: 500 });
    return NextResponse.json({ ok: true, products: data ?? [] });
  } catch (e: any) {
    const status = e?.status ?? 500;
    return NextResponse.json({ ok: false, error: e?.message ?? "Failed." }, { status });
  }
}

export async function POST(req: NextRequest) {
  try {
    requireAdmin(req);
    const body = await req.json();

    const category_slug = String(body.category_slug ?? "living") as "living" | "dining" | "bedrooms";
    const title = String(body.title ?? "").trim();
    if (!title) return NextResponse.json({ ok: false, error: "Title is required." }, { status: 400 });

    const price = Number(body.price ?? 0);
    const compare_at = body.compare_at === undefined || body.compare_at === null ? null : Number(body.compare_at);

    const slug = slugify(title);

    const insertRes = await supabaseAdmin
      .from("products")
      .insert({
        category_slug,
        title,
        slug,
        subtitle: body.subtitle ? String(body.subtitle) : null,
        description: body.description ? String(body.description) : null,
        price_cents: Math.round(price * 100),
        compare_at_cents: compare_at ? Math.round(compare_at * 100) : null,
        currency: "USD",
        width_in: body.width_in ?? null,
        depth_in: body.depth_in ?? null,
        height_in: body.height_in ?? null,
        is_active: body.is_active !== false,
        is_featured: body.is_featured === true
      })
      .select("id")
      .single();

    if (insertRes.error) return NextResponse.json({ ok: false, error: insertRes.error.message }, { status: 500 });

    const productId = (insertRes.data as any).id as string;

    const variants: VariantInput[] = Array.isArray(body.variants) ? body.variants : [];
    if (variants.length) {
      const rows = variants.map((v, idx) => ({
        product_id: productId,
        color: v.color ? String(v.color) : null,
        configuration: v.configuration ? String(v.configuration) : null,
        price_cents: v.price_cents === null || v.price_cents === undefined ? null : Math.round(Number(v.price_cents)),
        inventory: v.inventory === null || v.inventory === undefined ? null : Number(v.inventory),
        sort_order: idx
      }));
      const vRes = await supabaseAdmin.from("variants").insert(rows);
      if (vRes.error) return NextResponse.json({ ok: false, error: vRes.error.message }, { status: 500 });
    }

    return NextResponse.json({ ok: true, id: productId });
  } catch (e: any) {
    const status = e?.status ?? 500;
    return NextResponse.json({ ok: false, error: e?.message ?? "Failed." }, { status });
  }
}

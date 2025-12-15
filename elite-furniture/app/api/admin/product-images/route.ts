import { NextRequest, NextResponse } from "next/server";
import { requireAdmin } from "@/lib/requireAdmin";
import { supabaseAdmin } from "@/lib/supabaseAdmin";

function extFromName(name: string) {
  const p = name.split(".").pop();
  if (!p) return "jpg";
  return p.toLowerCase().replace(/[^a-z0-9]+/g, "").slice(0, 10) || "jpg";
}

export async function POST(req: NextRequest) {
  try {
    requireAdmin(req);
    const fd = await req.formData();
    const productId = String(fd.get("productId") ?? "");
    if (!productId) return NextResponse.json({ ok: false, error: "productId is required." }, { status: 400 });

    const files = fd.getAll("files").filter(Boolean) as File[];
    if (!files.length) return NextResponse.json({ ok: false, error: "No files uploaded." }, { status: 400 });

    const uploads: { url: string; alt: string; sort_order: number }[] = [];

    // Fetch product title for alt text
    const prod = await supabaseAdmin.from("products").select("title").eq("id", productId).single();
    const altBase = (prod.data as any)?.title ?? "";

    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      const ext = extFromName(file.name);
      const path = `${productId}/${Date.now()}-${i}.${ext}`;
      const buf = Buffer.from(await file.arrayBuffer());

      const up = await supabaseAdmin.storage.from("products").upload(path, buf, {
        upsert: false,
        cacheControl: "3600",
        contentType: file.type || undefined
      });
      if (up.error) return NextResponse.json({ ok: false, error: up.error.message }, { status: 500 });

      const { data } = supabaseAdmin.storage.from("products").getPublicUrl(path);
      uploads.push({ url: data.publicUrl, alt: altBase, sort_order: i });
    }

    const ins = await supabaseAdmin
      .from("product_images")
      .insert(uploads.map((u) => ({ product_id: productId, url: u.url, alt: u.alt, sort_order: u.sort_order })));
    if (ins.error) return NextResponse.json({ ok: false, error: ins.error.message }, { status: 500 });

    return NextResponse.json({ ok: true });
  } catch (e: any) {
    const status = e?.status ?? 500;
    return NextResponse.json({ ok: false, error: e?.message ?? "Failed." }, { status });
  }
}

export async function DELETE(req: NextRequest) {
  try {
    requireAdmin(req);
    const body = await req.json().catch(() => ({}));
    const productId = String(body.productId ?? "");
    if (!productId) return NextResponse.json({ ok: false, error: "productId is required." }, { status: 400 });

    const imgs = await supabaseAdmin.from("product_images").select("url").eq("product_id", productId);
    if (imgs.error) return NextResponse.json({ ok: false, error: imgs.error.message }, { status: 500 });

    const urls = (imgs.data as any[] | null) ?? [];
    const paths: string[] = [];
    for (const img of urls) {
      const url = String(img.url ?? "");
      const m = url.match(/\/products\/([^?]+)/);
      if (m?.[1]) paths.push(m[1]);
    }
    if (paths.length) {
      await supabaseAdmin.storage.from("products").remove(paths);
    }

    const del = await supabaseAdmin.from("product_images").delete().eq("product_id", productId);
    if (del.error) return NextResponse.json({ ok: false, error: del.error.message }, { status: 500 });

    return NextResponse.json({ ok: true });
  } catch (e: any) {
    const status = e?.status ?? 500;
    return NextResponse.json({ ok: false, error: e?.message ?? "Failed." }, { status });
  }
}

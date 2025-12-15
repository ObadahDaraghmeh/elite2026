"use client";

import { useEffect, useMemo, useState } from "react";
import type { Product, Promotion } from "@/lib/types";
import { supabase } from "@/lib/supabaseClient";
import ProductCard from "@/components/ProductCard";

export default function ProductGrid({ category }: { category?: "living" | "dining" | "bedrooms" }) {
  const [products, setProducts] = useState<Product[]>([]);
  const [images, setImages] = useState<Record<string, string>>({});
  const [promotions, setPromotions] = useState<Promotion[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      setLoading(true);

      const promosRes = await supabase
        .from("promotions")
        .select("*")
        .eq("is_active", true);

      if (!cancelled && promosRes.data) setPromotions(promosRes.data as any);

      let query = supabase.from("products").select("*").eq("is_active", true).order("created_at", { ascending: false });
      if (category) query = query.eq("category_slug", category);

      const res = await query;
      if (!cancelled && res.data) setProducts(res.data as any);

      // pull first image per product
      const ids = (res.data ?? []).map((p: any) => p.id);
      if (ids.length) {
        const imgRes = await supabase
          .from("product_images")
          .select("*")
          .in("product_id", ids)
          .order("sort_order", { ascending: true });

        if (!cancelled && imgRes.data) {
          const map: Record<string, string> = {};
          for (const img of imgRes.data as any[]) {
            if (!map[img.product_id]) map[img.product_id] = img.url;
          }
          setImages(map);
        }
      }

      if (!cancelled) setLoading(false);
    }

    load();
    return () => { cancelled = true; };
  }, [category]);

  const skeleton = useMemo(() => new Array(9).fill(0), []);

  return (
    <div className="mt-8">
      {loading ? (
        <div className="grid gap-4 md:grid-cols-3">
          {skeleton.map((_, idx) => (
            <div
              key={idx}
              className="rounded-2xl border border-black/10 dark:border-white/10 overflow-hidden bg-black/5 dark:bg-white/5"
            >
              <div className="aspect-[4/3] relative">
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-shimmer" />
              </div>
              <div className="p-4">
                <div className="h-4 w-2/3 bg-black/10 dark:bg-white/10 rounded" />
                <div className="mt-2 h-3 w-1/2 bg-black/10 dark:bg-white/10 rounded" />
                <div className="mt-4 h-8 w-full bg-black/10 dark:bg-white/10 rounded-xl" />
              </div>
            </div>
          ))}
        </div>
      ) : products.length ? (
        <div className="grid gap-4 md:grid-cols-3">
          {products.map((p) => (
            <ProductCard key={p.id} product={p} imageUrl={images[p.id]} promotions={promotions} />
          ))}
        </div>
      ) : (
        <div className="rounded-2xl border border-black/10 dark:border-white/10 p-6 bg-elite-paper/60 dark:bg-elite-paper/10">
          <div className="font-semibold">No products yet.</div>
          <p className="mt-1 text-sm opacity-80">
            Add your first products in <a className="underline" href="/admin">Admin</a>.
          </p>
        </div>
      )}
    </div>
  );
}

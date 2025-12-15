"use client";

import { useEffect, useMemo, useState } from "react";
import { Boxes, Flame, MessageSquare } from "lucide-react";

type Promotion = { id: string; is_active: boolean; is_weekly?: boolean | null };
type Product = { id: string; is_active?: boolean | null };
type Inquiry = { id: string; status: "new" | "contacted" | "closed" };

async function getJson(url: string) {
  const r = await fetch(url);
  return r.json().catch(() => ({}));
}

export default function AdminStats() {
  const [loading, setLoading] = useState(true);
  const [products, setProducts] = useState<Product[]>([]);
  const [promotions, setPromotions] = useState<Promotion[]>([]);
  const [inquiries, setInquiries] = useState<Inquiry[]>([]);

  useEffect(() => {
    let alive = true;
    (async () => {
      setLoading(true);
      const [p, pr, i] = await Promise.all([
        getJson("/api/admin/products"),
        getJson("/api/admin/promotions"),
        getJson("/api/admin/inquiries")
      ]);
      if (!alive) return;
      setProducts((p.products as Product[]) || []);
      setPromotions((pr.promotions as Promotion[]) || []);
      setInquiries((i.inquiries as Inquiry[]) || []);
      setLoading(false);
    })();
    return () => {
      alive = false;
    };
  }, []);

  const counts = useMemo(() => {
    const activeProducts = products.filter((x) => x.is_active !== false).length;
    const activePromos = promotions.filter((x) => x.is_active).length;
    const weeklyPromos = promotions.filter((x) => x.is_active && x.is_weekly).length;
    const newInquiries = inquiries.filter((x) => x.status === "new").length;
    return { activeProducts, activePromos, weeklyPromos, newInquiries };
  }, [products, promotions, inquiries]);

  return (
    <div className="grid gap-3 md:grid-cols-3">
      <div className="rounded-2xl border border-black/10 dark:border-white/10 p-5 bg-elite-paper/60 dark:bg-elite-paper/10 backdrop-blur">
        <div className="flex items-center justify-between">
          <div className="text-sm font-semibold">Live products</div>
          <Boxes className="h-4 w-4 opacity-70" />
        </div>
        <div className="mt-2 text-3xl font-semibold tracking-tight">
          {loading ? "—" : counts.activeProducts}
        </div>
        <div className="mt-1 text-xs opacity-70">Visible on the public store right now.</div>
      </div>

      <div className="rounded-2xl border border-black/10 dark:border-white/10 p-5 bg-elite-paper/60 dark:bg-elite-paper/10 backdrop-blur">
        <div className="flex items-center justify-between">
          <div className="text-sm font-semibold">Promotions active</div>
          <Flame className="h-4 w-4 opacity-70" />
        </div>
        <div className="mt-2 text-3xl font-semibold tracking-tight">
          {loading ? "—" : counts.activePromos}
        </div>
        <div className="mt-1 text-xs opacity-70">
          Weekly specials live: <b>{loading ? "—" : counts.weeklyPromos}</b>
        </div>
      </div>

      <div className="rounded-2xl border border-black/10 dark:border-white/10 p-5 bg-elite-paper/60 dark:bg-elite-paper/10 backdrop-blur">
        <div className="flex items-center justify-between">
          <div className="text-sm font-semibold">New inquiries</div>
          <MessageSquare className="h-4 w-4 opacity-70" />
        </div>
        <div className="mt-2 text-3xl font-semibold tracking-tight">
          {loading ? "—" : counts.newInquiries}
        </div>
        <div className="mt-1 text-xs opacity-70">Website messages that still need a response.</div>
      </div>
    </div>
  );
}

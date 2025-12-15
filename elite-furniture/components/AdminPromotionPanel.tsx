"use client";

import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { Flame, Percent, Plus, Trash2 } from "lucide-react";
import type { Promotion } from "@/lib/types";

type Form = {
  name: string;
  visibility: "public" | "members";
  percent_off: number;
  applies_to: "all" | "category";
  category_slug?: "living" | "dining" | "bedrooms";
  is_weekly: boolean;
  is_active: boolean;
};

export default function AdminPromotionPanel() {
  const [promos, setPromos] = useState<Promotion[]>([]);
  const [msg, setMsg] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const { register, handleSubmit, reset, watch } = useForm<Form>({
    defaultValues: {
      name: "Weekly Special",
      visibility: "public",
      percent_off: 10,
      applies_to: "category",
      category_slug: "living",
      is_weekly: true,
      is_active: true
    }
  });

  const applies = watch("applies_to");

  async function refresh() {
    const r = await fetch("/api/admin/promotions");
    const j = await r.json().catch(() => ({}));
    if (j.promotions) setPromos(j.promotions as any);
  }

  useEffect(() => { refresh(); }, []);

  async function createPromotion(data: Form) {
    setBusy(true);
    setMsg(null);
    try {
      const r = await fetch("/api/admin/promotions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.name,
          visibility: data.visibility,
          percent_off: data.percent_off,
          applies_to: data.applies_to,
          category_slug: data.applies_to === "category" ? (data.category_slug ?? null) : null,
          is_weekly: data.is_weekly,
          is_active: data.is_active
        })
      });
      const j = await r.json().catch(() => ({}));
      if (!r.ok || !j.ok) throw new Error(j.error || "Failed.");
      setMsg("Promotion created.");
      reset();
      refresh();
    } catch (e: any) {
      setMsg(e.message ?? "Failed.");
    } finally {
      setBusy(false);
    }
  }

  async function togglePromo(id: string, is_active: boolean) {
    setBusy(true);
    setMsg(null);
    const r = await fetch(`/api/admin/promotions/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ is_active })
    });
    const j = await r.json().catch(() => ({}));
    setBusy(false);
    if (!r.ok || !j.ok) setMsg(j.error || "Failed.");
    else refresh();
  }

  async function deletePromo(id: string) {
    setBusy(true);
    setMsg(null);
    const r = await fetch(`/api/admin/promotions/${id}`, { method: "DELETE" });
    const j = await r.json().catch(() => ({}));
    setBusy(false);
    if (!r.ok || !j.ok) setMsg(j.error || "Failed.");
    else refresh();
  }

  return (
    <div className="rounded-2xl border border-black/10 dark:border-white/10 p-6 bg-elite-paper/60 dark:bg-elite-paper/10 backdrop-blur">
      <div className="flex items-start justify-between gap-6 flex-wrap">
        <div>
          <div className="font-semibold">Promotions Engine</div>
          <p className="mt-1 text-sm opacity-80">
            Create “10% off Living Room” with one click. Prices update instantly across the site — no manual edits.
          </p>
        </div>
      </div>

      <form className="mt-5 grid gap-4" onSubmit={handleSubmit(createPromotion)}>
        <div className="grid gap-3 md:grid-cols-3">
          <div className="grid gap-1 md:col-span-2">
            <label className="text-xs opacity-70">Name</label>
            <input className="h-11 rounded-xl border border-black/10 dark:border-white/10 bg-transparent px-3"
              {...register("name", { required: true })} />
          </div>
          <div className="grid gap-1">
            <label className="text-xs opacity-70">Visibility</label>
            <select className="h-11 rounded-xl border border-black/10 dark:border-white/10 bg-transparent px-3"
              {...register("visibility")}>
              <option value="public">Public</option>
              <option value="members">Members only</option>
            </select>
          </div>
        </div>

        <div className="grid gap-3 md:grid-cols-4">
          <div className="grid gap-1">
            <label className="text-xs opacity-70">Percent Off</label>
            <input className="h-11 rounded-xl border border-black/10 dark:border-white/10 bg-transparent px-3"
              type="number" step="1" {...register("percent_off", { valueAsNumber: true, required: true })} />
          </div>

          <div className="grid gap-1">
            <label className="text-xs opacity-70">Applies To</label>
            <select className="h-11 rounded-xl border border-black/10 dark:border-white/10 bg-transparent px-3"
              {...register("applies_to")}>
              <option value="category">Category</option>
              <option value="all">All products</option>
            </select>
          </div>

          <div className="grid gap-1">
            <label className="text-xs opacity-70">Category</label>
            <select className="h-11 rounded-xl border border-black/10 dark:border-white/10 bg-transparent px-3"
              disabled={applies !== "category"}
              {...register("category_slug")}>
              <option value="living">Living</option>
              <option value="dining">Dining</option>
              <option value="bedrooms">Bedrooms</option>
            </select>
          </div>

          <div className="grid gap-1">
            <label className="text-xs opacity-70">Flags</label>
            <div className="h-11 rounded-xl border border-black/10 dark:border-white/10 px-3 flex items-center gap-3">
              <label className="inline-flex items-center gap-2 text-sm">
                <input type="checkbox" {...register("is_weekly")} />
                Weekly
              </label>
              <label className="inline-flex items-center gap-2 text-sm">
                <input type="checkbox" {...register("is_active")} />
                Active
              </label>
            </div>
          </div>
        </div>

        <button
          disabled={busy}
          className="inline-flex items-center gap-2 rounded-xl bg-elite-ink text-elite-paper dark:bg-elite-paper dark:text-elite-ink px-5 py-3 text-sm shadow-glow-sm"
        >
          <Plus className="h-4 w-4" />
          Create Promotion
        </button>

        {msg && <div className="text-sm opacity-85">{msg}</div>}
      </form>

      <div className="mt-8">
        <div className="font-semibold">Existing Promotions</div>
        <div className="mt-3 grid gap-3">
          {promos.map((p) => (
            <div key={p.id} className="rounded-2xl border border-black/10 dark:border-white/10 p-4 flex flex-col md:flex-row md:items-center justify-between gap-3">
              <div>
                <div className="flex items-center gap-2">
                  {p.is_weekly ? <Flame className="h-4 w-4 text-elite-auburn" /> : <Percent className="h-4 w-4" />}
                  <div className="font-semibold">{p.name}</div>
                  <span className="text-xs opacity-70">({p.visibility})</span>
                </div>
                <div className="text-sm opacity-80 mt-1">
                  {p.percent_off}% off • {p.applies_to === "all" ? "All products" : `Category: ${p.category_slug}`}
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => togglePromo(p.id, !p.is_active)}
                  disabled={busy}
                  className="inline-flex items-center rounded-xl border border-black/10 dark:border-white/10 px-4 py-2 text-sm hover:bg-black/5 dark:hover:bg-white/10"
                >
                  {p.is_active ? "Deactivate" : "Activate"}
                </button>
                <button
                  onClick={() => deletePromo(p.id)}
                  disabled={busy}
                  className="inline-flex items-center gap-2 rounded-xl border border-black/10 dark:border-white/10 px-4 py-2 text-sm hover:bg-black/5 dark:hover:bg-white/10"
                >
                  <Trash2 className="h-4 w-4" />
                  Delete
                </button>
              </div>
            </div>
          ))}

          {!promos.length && (
            <div className="rounded-2xl border border-black/10 dark:border-white/10 p-4 text-sm opacity-80">
              No promotions yet.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

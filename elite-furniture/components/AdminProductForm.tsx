"use client";

import { useEffect, useMemo, useState } from "react";
import { useForm, useFieldArray } from "react-hook-form";
import { slugify } from "@/lib/slug";
import { Plus, Trash2, UploadCloud } from "lucide-react";

type VariantInput = {
  color?: string;
  configuration?: string; // e.g. "Table + 4 Chairs" / "Table + 6 Chairs"
  price_cents?: number | null;
  inventory?: number | null;
};

type Form = {
  category_slug: "living" | "dining" | "bedrooms";
  title: string;
  subtitle?: string;
  description?: string;
  price: number;
  compare_at?: number;
  width_in?: number;
  depth_in?: number;
  height_in?: number;
  is_active: boolean;
  is_featured: boolean;
  variants: VariantInput[];
};

export default function AdminProductForm() {
  const [msg, setMsg] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const { register, handleSubmit, reset, control, watch } = useForm<Form>({
    defaultValues: {
      category_slug: "living",
      title: "",
      subtitle: "",
      description: "",
      price: 1299,
      compare_at: undefined,
      width_in: undefined,
      depth_in: undefined,
      height_in: undefined,
      is_active: true,
      is_featured: false,
      variants: []
    }
  });

  const { fields, append, remove } = useFieldArray({ control, name: "variants" });

  const title = watch("title");
  const slug = useMemo(() => (title ? slugify(title) : ""), [title]);

  async function onSubmit(data: Form) {
    setBusy(true);
    setMsg(null);

    try {
      const res = await fetch("/api/admin/products", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, slug })
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok || !json.ok) throw new Error(json.error || "Failed to create product.");

      setMsg("Product created. Now upload images below, or add another product.");
      reset();
    } catch (e: any) {
      setMsg(e.message ?? "Failed to create product.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="rounded-2xl border border-black/10 dark:border-white/10 p-6 bg-elite-paper/60 dark:bg-elite-paper/10 backdrop-blur">
      <div className="flex items-start justify-between gap-6 flex-wrap">
        <div>
          <div className="font-semibold">Add a Product</div>
          <p className="mt-1 text-sm opacity-80">
            Create a product with options like colors and configurations (e.g., “Table + 4 Chairs / Table + 6 Chairs”).
          </p>
        </div>
        <div className="text-xs opacity-70">
          Auto‑slug: <code>{slug || "—"}</code>
        </div>
      </div>

      <form className="mt-5 grid gap-4" onSubmit={handleSubmit(onSubmit)}>
        <div className="grid gap-3 md:grid-cols-3">
          <div className="grid gap-1">
            <label className="text-xs opacity-70">Category</label>
            <select className="h-11 rounded-xl border border-black/10 dark:border-white/10 bg-transparent px-3"
              {...register("category_slug")}>
              <option value="living">Living Room</option>
              <option value="dining">Dining Room</option>
              <option value="bedrooms">Bedrooms</option>
            </select>
          </div>

          <div className="grid gap-1 md:col-span-2">
            <label className="text-xs opacity-70">Title</label>
            <input className="h-11 rounded-xl border border-black/10 dark:border-white/10 bg-transparent px-3"
              placeholder="e.g., Aurora Velvet Sectional"
              {...register("title", { required: true })} />
          </div>
        </div>

        <div className="grid gap-3 md:grid-cols-2">
          <div className="grid gap-1">
            <label className="text-xs opacity-70">Subtitle</label>
            <input className="h-11 rounded-xl border border-black/10 dark:border-white/10 bg-transparent px-3"
              placeholder="e.g., Modular comfort with premium fabric"
              {...register("subtitle")} />
          </div>
          <div className="grid gap-3 md:grid-cols-2">
            <div className="grid gap-1">
              <label className="text-xs opacity-70">Price (USD)</label>
              <input className="h-11 rounded-xl border border-black/10 dark:border-white/10 bg-transparent px-3"
                type="number" step="0.01" {...register("price", { valueAsNumber: true, required: true })} />
            </div>
            <div className="grid gap-1">
              <label className="text-xs opacity-70">Compare at (optional)</label>
              <input className="h-11 rounded-xl border border-black/10 dark:border-white/10 bg-transparent px-3"
                type="number" step="0.01" {...register("compare_at", { valueAsNumber: true })} />
            </div>
          </div>
        </div>

        <div className="grid gap-1">
          <label className="text-xs opacity-70">Description</label>
          <textarea className="min-h-[110px] rounded-xl border border-black/10 dark:border-white/10 bg-transparent px-3 py-2"
            placeholder="Explain materials, comfort, what comes in the set, delivery notes, etc."
            {...register("description")} />
        </div>

        <div className="grid gap-3 md:grid-cols-3">
          <div className="grid gap-1">
            <label className="text-xs opacity-70">Width (in)</label>
            <input className="h-11 rounded-xl border border-black/10 dark:border-white/10 bg-transparent px-3"
              type="number" step="0.1" {...register("width_in", { valueAsNumber: true })} />
          </div>
          <div className="grid gap-1">
            <label className="text-xs opacity-70">Depth (in)</label>
            <input className="h-11 rounded-xl border border-black/10 dark:border-white/10 bg-transparent px-3"
              type="number" step="0.1" {...register("depth_in", { valueAsNumber: true })} />
          </div>
          <div className="grid gap-1">
            <label className="text-xs opacity-70">Height (in)</label>
            <input className="h-11 rounded-xl border border-black/10 dark:border-white/10 bg-transparent px-3"
              type="number" step="0.1" {...register("height_in", { valueAsNumber: true })} />
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <label className="inline-flex items-center gap-2 text-sm">
            <input type="checkbox" {...register("is_active")} />
            Active (public)
          </label>
          <label className="inline-flex items-center gap-2 text-sm">
            <input type="checkbox" {...register("is_featured")} />
            Featured
          </label>
        </div>

        <div className="rounded-2xl border border-black/10 dark:border-white/10 p-4">
          <div className="flex items-center justify-between">
            <div className="font-semibold">Variants (optional)</div>
            <button
              type="button"
              onClick={() => append({ color: "", configuration: "", price_cents: null, inventory: null })}
              className="inline-flex items-center gap-2 rounded-xl border border-black/10 dark:border-white/10 px-3 py-2 text-sm hover:bg-black/5 dark:hover:bg-white/10"
            >
              <Plus className="h-4 w-4" /> Add variant
            </button>
          </div>

          <div className="mt-3 grid gap-3">
            {fields.map((f, idx) => (
              <div key={f.id} className="rounded-2xl border border-black/10 dark:border-white/10 p-3">
                <div className="grid gap-3 md:grid-cols-4">
                  <div className="grid gap-1">
                    <label className="text-xs opacity-70">Color</label>
                    <input className="h-10 rounded-xl border border-black/10 dark:border-white/10 bg-transparent px-3"
                      placeholder="e.g., Cream / Charcoal"
                      {...register(`variants.${idx}.color` as const)} />
                  </div>
                  <div className="grid gap-1 md:col-span-2">
                    <label className="text-xs opacity-70">Configuration</label>
                    <input className="h-10 rounded-xl border border-black/10 dark:border-white/10 bg-transparent px-3"
                      placeholder="e.g., Sofa + Loveseat / Table + 6 Chairs"
                      {...register(`variants.${idx}.configuration` as const)} />
                  </div>
                  <div className="grid gap-1">
                    <label className="text-xs opacity-70">Inventory</label>
                    <input className="h-10 rounded-xl border border-black/10 dark:border-white/10 bg-transparent px-3"
                      type="number"
                      {...register(`variants.${idx}.inventory` as const, { valueAsNumber: true })} />
                  </div>
                </div>

                <div className="mt-3 flex items-center justify-between">
                  <div className="text-xs opacity-70">
                    Optional price override (in cents):{" "}
                    <input
                      className="ml-2 h-9 w-32 rounded-xl border border-black/10 dark:border-white/10 bg-transparent px-3"
                      type="number"
                      {...register(`variants.${idx}.price_cents` as const, { valueAsNumber: true })}
                    />
                  </div>

                  <button
                    type="button"
                    onClick={() => remove(idx)}
                    className="inline-flex items-center gap-2 rounded-xl border border-black/10 dark:border-white/10 px-3 py-2 text-sm hover:bg-black/5 dark:hover:bg-white/10"
                  >
                    <Trash2 className="h-4 w-4" /> Remove
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="submit"
            disabled={busy}
            className="inline-flex items-center gap-2 rounded-xl bg-elite-ink text-elite-paper dark:bg-elite-paper dark:text-elite-ink px-5 py-3 text-sm shadow-glow-sm"
          >
            <UploadCloud className="h-4 w-4" />
            Create Product
          </button>

          <div className="text-xs opacity-70">
            After creation, add images in the “Manage Images” panel below.
          </div>
        </div>

        {msg && <div className="text-sm opacity-85">{msg}</div>}
      </form>
    </div>
  );
}

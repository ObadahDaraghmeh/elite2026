"use client";

import { useEffect, useMemo, useState } from "react";
import { UploadCloud, Trash2 } from "lucide-react";
import type { Product } from "@/lib/types";

export default function AdminImageManager() {
  const [products, setProducts] = useState<Product[]>([]);
  const [selected, setSelected] = useState<string>("");
  const [files, setFiles] = useState<FileList | null>(null);
  const [msg, setMsg] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    fetch("/api/admin/products")
      .then((r) => r.json())
      .then((j) => setProducts((j.products as Product[]) || []))
      .catch(() => setProducts([]));
  }, []);

  const chosen = useMemo(() => products.find((p) => p.id === selected), [products, selected]);

  async function upload() {
    setBusy(true);
    setMsg(null);
    try {
      if (!selected) throw new Error("Select a product first.");
      if (!files || files.length === 0) throw new Error("Choose at least one image.");

      const fd = new FormData();
      fd.set("productId", selected);
      for (let i = 0; i < files.length; i++) fd.append("files", files[i]);
      const res = await fetch("/api/admin/product-images", { method: "POST", body: fd });
      const json = await res.json().catch(() => ({}));
      if (!res.ok || !json.ok) throw new Error(json.error || "Upload failed.");

      setMsg("Images uploaded and published.");
      setFiles(null);
      (document.getElementById("img-input") as HTMLInputElement | null)?.value && ((document.getElementById("img-input") as HTMLInputElement).value = "");
    } catch (e: any) {
      setMsg(e.message ?? "Upload failed.");
    } finally {
      setBusy(false);
    }
  }

  async function deleteAllImages() {
    setBusy(true);
    setMsg(null);
    try {
      if (!selected) throw new Error("Select a product first.");

      const res = await fetch("/api/admin/product-images", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ productId: selected })
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok || !json.ok) throw new Error(json.error || "Delete failed.");

      setMsg("All images removed.");
    } catch (e: any) {
      setMsg(e.message ?? "Delete failed.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="rounded-2xl border border-black/10 dark:border-white/10 p-6 bg-elite-paper/60 dark:bg-elite-paper/10 backdrop-blur">
      <div className="font-semibold">Manage Images</div>
      <p className="mt-1 text-sm opacity-80">
        Select a product, upload photos, and it becomes visible to customers immediately.
      </p>

      <div className="mt-4 grid gap-3 md:grid-cols-3">
        <div className="grid gap-1 md:col-span-2">
          <label className="text-xs opacity-70">Product</label>
          <select
            value={selected}
            onChange={(e) => setSelected(e.target.value)}
            className="h-11 rounded-xl border border-black/10 dark:border-white/10 bg-transparent px-3"
          >
            <option value="">Select a product…</option>
            {products.map((p) => (
              <option key={p.id} value={p.id}>
                [{p.category_slug}] {p.title}
              </option>
            ))}
          </select>
        </div>

        <div className="grid gap-1">
          <label className="text-xs opacity-70">Images</label>
          <input
            id="img-input"
            type="file"
            multiple
            accept="image/*"
            onChange={(e) => setFiles(e.target.files)}
            className="h-11 rounded-xl border border-black/10 dark:border-white/10 bg-transparent px-3 py-2"
          />
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-2">
        <button
          onClick={upload}
          disabled={busy}
          className="inline-flex items-center gap-2 rounded-xl bg-elite-ink text-elite-paper dark:bg-elite-paper dark:text-elite-ink px-4 py-2 text-sm shadow-glow-sm"
        >
          <UploadCloud className="h-4 w-4" />
          Upload & Publish
        </button>
        <button
          onClick={deleteAllImages}
          disabled={busy}
          className="inline-flex items-center gap-2 rounded-xl border border-black/10 dark:border-white/10 px-4 py-2 text-sm hover:bg-black/5 dark:hover:bg-white/10"
        >
          <Trash2 className="h-4 w-4" />
          Remove images
        </button>

        {chosen && (
          <div className="text-xs opacity-70">
            Selected: <span className="font-semibold">{chosen.title}</span>
          </div>
        )}
      </div>

      {msg && <div className="mt-3 text-sm opacity-85">{msg}</div>}
      <div className="mt-3 text-xs opacity-70">
        Note: product photos are stored in Supabase Storage. If photos don’t show on the website, ensure the
        <code className="mx-1">products</code> bucket allows public reads.
      </div>
    </div>
  );
}

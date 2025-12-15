"use client";

import { useEffect, useMemo, useState } from "react";
import { Loader2, Mail, MessageCircle, Phone, RefreshCcw } from "lucide-react";
import Reveal from "@/components/Reveal";

type Inquiry = {
  id: string;
  name: string | null;
  email: string | null;
  phone: string | null;
  message: string;
  status: "new" | "contacted" | "closed";
  source: string | null;
  created_at: string;
};

function fmt(ts: string) {
  try {
    const d = new Date(ts);
    return d.toLocaleString();
  } catch {
    return ts;
  }
}

export default function AdminInquiriesPanel() {
  const [loading, setLoading] = useState(true);
  const [items, setItems] = useState<Inquiry[]>([]);
  const [error, setError] = useState<string>("");

  const fetchInquiries = async () => {
    setLoading(true);
    setError("");
    const r = await fetch("/api/admin/inquiries");
    const j = await r.json().catch(() => ({}));
    if (!r.ok || !j.ok) {
      setError(j.error || "Failed to load inquiries.");
      setItems([]);
    } else {
      setItems((j.inquiries as Inquiry[]) || []);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchInquiries();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const counts = useMemo(() => {
    const c = { new: 0, contacted: 0, closed: 0 } as Record<Inquiry["status"], number>;
    for (const i of items) c[i.status]++;
    return c;
  }, [items]);

  const setStatus = async (id: string, status: Inquiry["status"]) => {
    const r = await fetch("/api/admin/inquiries", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, status })
    });
    const j = await r.json().catch(() => ({}));
    if (r.ok && j.ok) {
      setItems((prev) => prev.map((x) => (x.id === id ? { ...x, status } : x)));
    }
  };

  return (
    <Reveal className="rounded-[var(--radius-xl)] border border-black/10 dark:border-white/10 p-6 bg-elite-paper/60 dark:bg-elite-paper/10 backdrop-blur">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-semibold tracking-tight">Website Inquiries</h2>
          <p className="mt-1 text-sm opacity-80">
            Messages from the website contact form. (Saved in Supabase so you always have a backup.)
          </p>
        </div>
        <div className="flex items-center gap-2">
          <div className="text-xs opacity-80 rounded-full border border-black/10 dark:border-white/10 px-3 py-1">
            New: <b>{counts.new}</b> • Contacted: <b>{counts.contacted}</b> • Closed: <b>{counts.closed}</b>
          </div>
          <button
            onClick={fetchInquiries}
            className="inline-flex items-center gap-2 rounded-xl border border-black/10 dark:border-white/10 px-3 py-2 text-sm hover:bg-black/5 dark:hover:bg-white/10"
          >
            <RefreshCcw className="h-4 w-4" /> Refresh
          </button>
        </div>
      </div>

      {loading ? (
        <div className="mt-6 flex items-center gap-2 text-sm opacity-80">
          <Loader2 className="h-4 w-4 animate-spin" /> Loading…
        </div>
      ) : error ? (
        <div className="mt-6 text-sm text-elite-auburn">{error}</div>
      ) : items.length === 0 ? (
        <div className="mt-6 text-sm opacity-80">No inquiries yet.</div>
      ) : (
        <div className="mt-6 grid gap-3">
          {items.map((i) => (
            <div
              key={i.id}
              className="rounded-2xl border border-black/10 dark:border-white/10 p-4 bg-elite-paper/70 dark:bg-elite-paper/10"
            >
              <div className="flex flex-col md:flex-row md:items-start justify-between gap-3">
                <div className="min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <div className="font-semibold truncate">
                      {i.name || "(No name)"}
                    </div>
                    <div className="text-xs opacity-70">• {fmt(i.created_at)}</div>
                    <div className="text-xs rounded-full border border-black/10 dark:border-white/10 px-2 py-0.5">
                      {i.status}
                    </div>
                  </div>
                  <div className="mt-1 text-sm opacity-85 break-words">{i.message}</div>
                </div>

                <div className="flex flex-col gap-2 md:items-end">
                  <div className="flex items-center gap-2">
                    {i.phone && (
                      <>
                        <a
                          className="h-9 w-9 inline-flex items-center justify-center rounded-xl border border-black/10 dark:border-white/10 hover:bg-black/5 dark:hover:bg-white/10"
                          href={`tel:${i.phone}`}
                          title="Call"
                        >
                          <Phone className="h-4 w-4" />
                        </a>
                        <a
                          className="h-9 w-9 inline-flex items-center justify-center rounded-xl border border-black/10 dark:border-white/10 hover:bg-black/5 dark:hover:bg-white/10"
                          href={`sms:${i.phone}`}
                          title="Text"
                        >
                          <MessageCircle className="h-4 w-4" />
                        </a>
                      </>
                    )}
                    {i.email && (
                      <a
                        className="h-9 w-9 inline-flex items-center justify-center rounded-xl border border-black/10 dark:border-white/10 hover:bg-black/5 dark:hover:bg-white/10"
                        href={`mailto:${i.email}`}
                        title="Email"
                      >
                        <Mail className="h-4 w-4" />
                      </a>
                    )}
                  </div>

                  <select
                    value={i.status}
                    onChange={(e) => setStatus(i.id, e.target.value as Inquiry["status"])}
                    className="h-10 rounded-xl bg-elite-paper/70 dark:bg-elite-paper/10 border border-black/10 dark:border-white/10 px-3 text-sm outline-none"
                  >
                    <option value="new">New</option>
                    <option value="contacted">Contacted</option>
                    <option value="closed">Closed</option>
                  </select>
                </div>
              </div>

              {(i.phone || i.email) && (
                <div className="mt-3 text-xs opacity-70">
                  {i.phone ? `Phone: ${i.phone}` : ""}
                  {i.phone && i.email ? " • " : ""}
                  {i.email ? `Email: ${i.email}` : ""}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </Reveal>
  );
}

"use client";

import { useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Lock, Shield, Sparkles } from "lucide-react";

export default function AdminCredentialLogin() {
  const router = useRouter();
  const params = useSearchParams();
  const show = useMemo(() => params.get("admin") === "1" || params.get("tab") === "admin", [params]);
  const [open, setOpen] = useState<boolean>(show);
  const [username, setUsername] = useState("admin");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<string | null>(null);

  async function submit() {
    setBusy(true);
    setMsg(null);
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password })
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok || !json.ok) {
        throw new Error(json.error || "Login failed.");
      }
      router.push("/admin/dashboard");
      router.refresh();
    } catch (e: any) {
      setMsg(e?.message ?? "Login failed.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="rounded-[var(--radius-xl)] border border-black/10 dark:border-white/10 bg-elite-paper/60 dark:bg-elite-paper/10 backdrop-blur p-6">
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <div className="inline-flex items-center gap-2 text-sm font-semibold">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-2xl bg-elite-ink text-elite-paper dark:bg-elite-paper dark:text-elite-ink shadow-glow-sm">
              <Shield className="h-4 w-4" />
            </span>
            Owner Dashboard
          </div>
          <p className="mt-2 text-sm opacity-80 max-w-2xl">
            Sign in to manage products, upload photos, and launch weekly promotions — all inside your website.
          </p>
        </div>

        <button
          onClick={() => setOpen((v) => !v)}
          className="inline-flex items-center gap-2 rounded-xl border border-black/10 dark:border-white/10 px-3 py-2 text-sm hover:bg-black/5 dark:hover:bg-white/10"
        >
          {open ? "Hide" : "Admin login"}
          <Sparkles className="h-4 w-4" />
        </button>
      </div>

      {open && (
        <div className="mt-5 grid gap-3">
          <div className="grid gap-3 md:grid-cols-2">
            <div className="grid gap-1">
              <label className="text-xs opacity-70">Username</label>
              <input
                className="h-11 rounded-xl border border-black/10 dark:border-white/10 bg-transparent px-3"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                autoComplete="username"
              />
            </div>
            <div className="grid gap-1">
              <label className="text-xs opacity-70">Password</label>
              <input
                className="h-11 rounded-xl border border-black/10 dark:border-white/10 bg-transparent px-3"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                type="password"
                autoComplete="current-password"
                placeholder="••••••••"
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={submit}
              disabled={busy}
              className="inline-flex items-center gap-2 rounded-xl bg-elite-gold text-elite-ink px-5 py-3 text-sm font-semibold shadow-glow-sm hover:shadow-glow transition"
            >
              <Lock className="h-4 w-4" />
              Enter dashboard
            </button>
            <div className="text-xs opacity-70">
              Default login: <b>admin</b> / <b>elite</b> (change in <code>.env.local</code>).
            </div>
          </div>

          {msg && <div className="text-sm text-elite-auburn">{msg}</div>}
        </div>
      )}
    </div>
  );
}

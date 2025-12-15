"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { LogOut, Monitor, Sparkles } from "lucide-react";

export default function AdminTopBar() {
  const router = useRouter();

  async function logout() {
    await fetch("/api/admin/logout", { method: "POST" });
    router.push("/account?admin=1");
    router.refresh();
  }

  return (
    <div className="mb-6 flex flex-col md:flex-row md:items-center justify-between gap-3">
      <div className="inline-flex items-center gap-2">
        <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-elite-gold text-elite-ink shadow-glow-sm">
          <Sparkles className="h-4 w-4" />
        </span>
        <div className="leading-tight">
          <div className="font-semibold tracking-tight">Elite Admin</div>
          <div className="text-xs opacity-70">Signed in as <b>admin</b></div>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-xl border border-black/10 dark:border-white/10 px-4 py-2 text-sm hover:bg-black/5 dark:hover:bg-white/10"
        >
          <Monitor className="h-4 w-4" /> View site
        </Link>
        <button
          onClick={logout}
          className="inline-flex items-center gap-2 rounded-xl bg-elite-ink text-elite-paper dark:bg-elite-paper dark:text-elite-ink px-4 py-2 text-sm shadow-glow-sm"
        >
          <LogOut className="h-4 w-4" /> Logout
        </button>
      </div>
    </div>
  );
}

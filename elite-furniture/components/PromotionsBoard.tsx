"use client";

import { useEffect, useMemo, useState } from "react";
import { supabase } from "@/lib/supabaseClient";
import type { Promotion } from "@/lib/types";
import { isPromotionActive } from "@/lib/pricing";
import { Flame, Lock, Percent, Sparkles } from "lucide-react";
import Link from "next/link";

export default function PromotionsBoard() {
  const [promotions, setPromotions] = useState<Promotion[]>([]);
  const [isMember, setIsMember] = useState(false);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      const { data: auth } = await supabase.auth.getUser();
      if (!cancelled) setIsMember(!!auth.user);

      const res = await supabase.from("promotions").select("*").eq("is_active", true);
      if (!cancelled && res.data) setPromotions(res.data as any);
    }

    load();
    return () => { cancelled = true; };
  }, []);

  const active = useMemo(() => promotions.filter((p) => isPromotionActive(p)), [promotions]);

  return (
    <div className="mt-8">
      <div className="grid gap-4 md:grid-cols-3">
        {active.map((p) => {
          const locked = p.visibility === "members" && !isMember;
          return (
            <div key={p.id} className="rounded-2xl border border-black/10 dark:border-white/10 p-5 bg-elite-paper/60 dark:bg-elite-paper/10 backdrop-blur">
              <div className="flex items-center justify-between">
                <div className="inline-flex items-center gap-2 text-sm opacity-85">
                  {p.is_weekly ? <Flame className="h-4 w-4 text-elite-auburn" /> : <Sparkles className="h-4 w-4" />}
                  {p.is_weekly ? "Weekly Special" : "Promotion"}
                </div>
                {locked && (
                  <div className="inline-flex items-center gap-2 text-xs rounded-full px-3 py-1 border border-black/10 dark:border-white/10">
                    <Lock className="h-3.5 w-3.5" />
                    Members
                  </div>
                )}
              </div>

              <div className="mt-3 font-semibold text-lg">{p.name}</div>
              <div className="mt-1 text-sm opacity-80">
                <span className="inline-flex items-center gap-2">
                  <Percent className="h-4 w-4" />
                  {p.percent_off}% off • {p.applies_to === "all" ? "All products" : `Category: ${p.category_slug}`}
                </span>
              </div>

              <div className="mt-4">
                {locked ? (
                  <Link href="/account" className="inline-flex rounded-xl bg-elite-ink text-elite-paper dark:bg-elite-paper dark:text-elite-ink px-4 py-2 text-sm shadow-glow-sm">
                    Sign in to unlock
                  </Link>
                ) : (
                  <Link href={p.applies_to === "category" ? `/rooms/${p.category_slug}` : "/"} className="inline-flex rounded-xl border border-black/10 dark:border-white/10 px-4 py-2 text-sm hover:bg-black/5 dark:hover:bg-white/10">
                    Shop this deal
                  </Link>
                )}
              </div>
            </div>
          );
        })}

        {!active.length && (
          <div className="rounded-2xl border border-black/10 dark:border-white/10 p-6 bg-elite-paper/60 dark:bg-elite-paper/10 backdrop-blur md:col-span-3">
            <div className="font-semibold">No active promotions.</div>
            <p className="mt-1 text-sm opacity-80">
              Add promotions in <a className="underline" href="/admin/dashboard">Admin</a>.
            </p>
          </div>
        )}
      </div>

      <div className="mt-10 rounded-2xl border border-black/10 dark:border-white/10 p-6 bg-elite-paper/60 dark:bg-elite-paper/10 backdrop-blur">
        <div className="font-semibold">Make promotions create real sales</div>
        <p className="mt-2 text-sm opacity-80">
          Best practice: highlight 3 deals max per week (scarcity + clarity). Add one “bundle” promotion and one
          category promotion. Keep it simple so customers act.
        </p>
      </div>
    </div>
  );
}

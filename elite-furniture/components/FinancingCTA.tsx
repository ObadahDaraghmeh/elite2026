"use client";

import { BadgePercent, CreditCard, Sparkles } from "lucide-react";

export default function FinancingCTA() {
  return (
    <div className="bg-elite-ink text-elite-paper dark:bg-elite-paper dark:text-elite-ink">
      <div className="mx-auto max-w-7xl px-4 py-4 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-start gap-3">
          <div className="h-10 w-10 rounded-2xl bg-white/10 dark:bg-black/10 flex items-center justify-center">
            <CreditCard className="h-5 w-5" />
          </div>
          <div>
            <div className="font-semibold flex items-center gap-2">
              Only <span className="text-elite-gold">$11 down</span>
              <span className="text-xs opacity-85">(financing)</span>
            </div>
            <div className="text-sm opacity-85">
              Take it home fast. 90 days no interest (same as cash) options available.
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <a
            href="/apply"
            className="inline-flex items-center gap-2 rounded-xl bg-white/10 dark:bg-black/10 px-4 py-2 text-sm hover:bg-white/15"
          >
            <BadgePercent className="h-4 w-4" />
            Apply for Financing
          </a>
          <a
            href="/promotions"
            className="inline-flex items-center gap-2 rounded-xl bg-elite-gold/20 px-4 py-2 text-sm hover:bg-elite-gold/30"
          >
            <Sparkles className="h-4 w-4" />
            See Weekly Specials
          </a>
        </div>
      </div>
    </div>
  );
}

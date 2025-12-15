"use client";

import { motion } from "framer-motion";

export default function WeeklyMarquee() {
  const items = [
    "Only $11 Down",
    "90 Days Same as Cash",
    "Weekly Specials",
    "Bundle & Save",
    "Member Deals",
    "Limited Drops"
  ];

  return (
    <div className="mt-10 rounded-2xl border border-black/10 dark:border-white/10 overflow-hidden bg-elite-paper/60 dark:bg-elite-paper/10 backdrop-blur">
      <div className="px-4 py-3 text-sm opacity-80 border-b border-black/10 dark:border-white/10">
        What’s moving this week
      </div>

      <div className="relative overflow-hidden">
        <motion.div
          className="flex gap-4 py-4"
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 18, ease: "linear", repeat: Infinity }}
        >
          {[...items, ...items].map((t, idx) => (
            <div
              key={idx}
              className="shrink-0 inline-flex items-center rounded-full border border-black/10 dark:border-white/10 px-4 py-2 text-sm bg-elite-paper/70 dark:bg-elite-paper/10"
            >
              {t}
            </div>
          ))}
        </motion.div>

        <div className="pointer-events-none absolute inset-y-0 left-0 w-14 bg-gradient-to-r from-elite-paper to-transparent dark:from-[rgb(var(--elite-paper))]" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-14 bg-gradient-to-l from-elite-paper to-transparent dark:from-[rgb(var(--elite-paper))]" />
      </div>
    </div>
  );
}

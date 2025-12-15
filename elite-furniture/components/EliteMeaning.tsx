"use client";

import Reveal from "@/components/Reveal";
import { motion } from "framer-motion";
import { BadgeDollarSign, Handshake, Palette, ShieldCheck, Sparkles } from "lucide-react";
import Link from "next/link";

const items = [
  {
    letter: "E",
    title: "Easy on your wallet",
    desc: "Real deals that keep money in your pocket.",
    icon: BadgeDollarSign
  },
  {
    letter: "L",
    title: "Looks high‑end",
    desc: "Clean sets that look expensive — without the markup.",
    icon: Sparkles
  },
  {
    letter: "I",
    title: "Instant options",
    desc: "Colors, layouts, chair counts — when available.",
    icon: Palette
  },
  {
    letter: "T",
    title: "Trusted support",
    desc: "Fast answers by call/text from a real team.",
    icon: Handshake
  },
  {
    letter: "E",
    title: "Easy delivery",
    desc: "Pickup or delivery options — ask for timing.",
    icon: ShieldCheck
  }
] as const;

export default function EliteMeaning() {
  return (
    <section className="mt-10">
      <Reveal className="rounded-[var(--radius-xl)] border border-black/10 dark:border-white/10 p-8 md:p-10 bg-elite-paper/60 dark:bg-elite-paper/10 backdrop-blur">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <div className="text-sm opacity-75">What “ELITE” means here</div>
            <h2 className="mt-2 text-2xl md:text-3xl font-semibold tracking-tight">
              Elevated style. Real savings. No nonsense.
            </h2>
            <p className="mt-2 opacity-80 max-w-2xl">
              We’re built for Cincinnati shoppers who want options and a deal that makes sense.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <Link
              href="/apply"
              className="inline-flex items-center justify-center rounded-xl bg-elite-gold text-elite-ink px-4 py-2 text-sm font-semibold shadow-glow-sm hover:shadow-glow transition"
            >
              Apply for $11 down
            </Link>
            <Link
              href="/promotions"
              className="inline-flex items-center justify-center rounded-xl border border-black/10 dark:border-white/10 px-4 py-2 text-sm hover:bg-black/5 dark:hover:bg-white/10 transition"
            >
              Weekly deals
            </Link>
          </div>
        </div>
      </Reveal>

      <div className="mt-6 flex gap-4 overflow-x-auto pb-2 snap-x snap-mandatory [-webkit-overflow-scrolling:touch] md:grid md:grid-cols-5 md:overflow-visible md:pb-0">
        {items.map((it, idx) => {
          const Icon = it.icon;
          return (
            <motion.div
              key={idx + it.title}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-120px" }}
              transition={{ delay: idx * 0.05, duration: 0.6, ease: [0.21, 0.9, 0.2, 1] }}
              whileHover={{ y: -4 }}
              className="snap-center shrink-0 w-[78vw] sm:w-[56vw] md:w-auto rounded-[24px] border border-black/10 dark:border-white/10 p-5 bg-elite-paper/60 dark:bg-elite-paper/10 backdrop-blur hover:shadow-glow-sm transition"
            >
              <div className="flex items-start justify-between">
                <div className="text-4xl font-semibold tracking-tight text-elite-gold">
                  {it.letter}
                </div>
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-elite-ink text-elite-paper dark:bg-elite-paper dark:text-elite-ink">
                  <Icon className="h-5 w-5" />
                </span>
              </div>

              <div className="mt-3 font-semibold tracking-tight">{it.title}</div>
              <div className="mt-1 text-sm opacity-80">{it.desc}</div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}

import ProductGrid from "@/components/ProductGrid";
import Reveal from "@/components/Reveal";
import Link from "next/link";

export default function Page() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10">
      <Reveal className="rounded-[var(--radius-xl)] border border-black/10 dark:border-white/10 p-8 bg-elite-paper/60 dark:bg-elite-paper/10 backdrop-blur">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <h1 className="text-3xl md:text-4xl font-semibold tracking-tight">Dining Room</h1>
            <p className="mt-2 opacity-80 max-w-2xl">Tables, chairs, counter sets, bar stools, and complete dining bundles — built to host, built to last.</p>
          </div>
          <div className="flex gap-2">
            <Link href="/promotions" className="inline-flex rounded-xl border border-black/10 dark:border-white/10 px-4 py-2 text-sm hover:bg-black/5 dark:hover:bg-white/10">
              Weekly Specials
            </Link>
            <a href="sms:+10000000000" className="inline-flex rounded-xl bg-elite-ink text-elite-paper dark:bg-elite-paper dark:text-elite-ink px-4 py-2 text-sm shadow-glow-sm">
              Text to Reserve
            </a>
          </div>
        </div>
      </Reveal>

      <ProductGrid category="dining" />

      <div className="mt-10 rounded-2xl border border-black/10 dark:border-white/10 p-6 bg-elite-paper/60 dark:bg-elite-paper/10 backdrop-blur">
        <div className="font-semibold">Pro tip for higher conversion</div>
        <p className="mt-1 text-sm opacity-80">
          Add at least 3 photos per item (wide, close-up fabric, lifestyle). Include dimensions and color options.
          This reduces uncertainty and increases “Reserve” clicks.
        </p>
      </div>
    </div>
  );
}

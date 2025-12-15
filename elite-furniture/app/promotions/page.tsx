import Reveal from "@/components/Reveal";
import PromotionsBoard from "@/components/PromotionsBoard";

export default function Page() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10">
      <Reveal className="rounded-[var(--radius-xl)] border border-black/10 dark:border-white/10 p-8 bg-elite-paper/60 dark:bg-elite-paper/10 backdrop-blur">
        <h1 className="text-3xl md:text-4xl font-semibold tracking-tight">Weekly Promotions</h1>
        <p className="mt-2 opacity-80 max-w-2xl">
          New drops every week. Some deals are public, and some are member-only.
          Create an account to unlock exclusive specials.
        </p>
      </Reveal>

      <PromotionsBoard />
    </div>
  );
}

import Reveal from "@/components/Reveal";
import { STORE } from "@/lib/store";

export default function Page() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10">
      <Reveal className="rounded-[var(--radius-xl)] border border-black/10 dark:border-white/10 p-8 bg-elite-paper/60 dark:bg-elite-paper/10 backdrop-blur">
        <h1 className="text-3xl md:text-4xl font-semibold tracking-tight">About Elite Furniture</h1>
        <p className="mt-2 opacity-80 max-w-3xl">
          Elite isn’t about expensive. It’s about smart buying — keeping more in your pocket while still getting sets
          that look clean, feel comfortable, and hold up in real homes. We’re built for quick answers, clear options
          (colors, chair counts, layouts), and a showroom experience that feels modern — not pushy.
        </p>

        {STORE.isAshleyAuthorizedDealer && (
          <div className="mt-4 text-sm opacity-85">
            <b>Ashley Furniture authorized dealer</b> — ask us what’s in stock and what can be ordered.
          </div>
        )}

        <div className="mt-8 grid gap-4 md:grid-cols-3">
          <div className="rounded-2xl border border-black/10 dark:border-white/10 p-5">
            <div className="font-semibold">Our Edge</div>
            <p className="mt-2 text-sm opacity-80">
              We think like a product team: modern selection, clean pricing, and promotions that make the decision easy.
            </p>
          </div>
          <div className="rounded-2xl border border-black/10 dark:border-white/10 p-5">
            <div className="font-semibold">Our Promise</div>
            <p className="mt-2 text-sm opacity-80">
              No guessing. We show what’s included, what options exist (colors, chair counts, layouts), and what the
              timeline looks like — before you commit.
            </p>
          </div>
          <div className="rounded-2xl border border-black/10 dark:border-white/10 p-5">
            <div className="font-semibold">Our Style</div>
            <p className="mt-2 text-sm opacity-80">
              Clean modern. Built for real life. Looks great in photos — and still feels right at home.
            </p>
          </div>
        </div>
      </Reveal>
    </div>
  );
}

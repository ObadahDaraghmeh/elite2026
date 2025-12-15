import Link from "next/link";
import Reveal from "@/components/Reveal";
import { STORE } from "@/lib/store";
import { ArrowRight, BadgePercent, CheckCircle2, CreditCard, ExternalLink, PhoneCall } from "lucide-react";

export default function Page() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10">
      <Reveal className="rounded-[var(--radius-xl)] border border-black/10 dark:border-white/10 p-8 md:p-10 bg-elite-paper/60 dark:bg-elite-paper/10 backdrop-blur">
        <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-8">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs bg-elite-gold/20 border border-black/10 dark:border-white/10">
              <BadgePercent className="h-4 w-4" />
              Biggest promo
            </div>

            <h1 className="mt-4 text-[clamp(2.2rem,4vw,3.6rem)] font-semibold tracking-tight leading-[1.02]">
              Only <span className="text-elite-gold">$11</span> down
              <br />
              to get started today.
            </h1>

            <p className="mt-3 text-base md:text-lg opacity-85">
              Apply online in minutes. Then call/text us to confirm availability, colors, and delivery options.
            </p>

            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              <div className="rounded-2xl border border-black/10 dark:border-white/10 p-4 bg-elite-paper/55 dark:bg-elite-paper/10">
                <div className="font-semibold flex items-center gap-2">
                  <CreditCard className="h-4 w-4" />
                  Flexible financing
                </div>
                <div className="mt-1 text-sm opacity-80">
                  Options may include cash financing and <b>90 days no interest</b> (same as cash) depending on approval.
                </div>
              </div>

              <div className="rounded-2xl border border-black/10 dark:border-white/10 p-4 bg-elite-paper/55 dark:bg-elite-paper/10">
                <div className="font-semibold flex items-center gap-2">
                  <PhoneCall className="h-4 w-4" />
                  Fast answers
                </div>
                <div className="mt-1 text-sm opacity-80">
                  Call <b>{STORE.phoneDisplay}</b> or text for availability and delivery timing.
                </div>
              </div>
            </div>

            <div className="mt-6">
              <div className="text-sm font-semibold">What you’ll need</div>
              <ul className="mt-2 space-y-2 text-sm opacity-85">
                <li className="flex items-start gap-2"><CheckCircle2 className="h-4 w-4 mt-0.5" /> Basic contact info</li>
                <li className="flex items-start gap-2"><CheckCircle2 className="h-4 w-4 mt-0.5" /> A few minutes to complete the form</li>
                <li className="flex items-start gap-2"><CheckCircle2 className="h-4 w-4 mt-0.5" /> Then call/text to lock in the set you want</li>
              </ul>
            </div>
          </div>

          <div className="w-full lg:w-[360px]">
            <div className="rounded-[28px] border border-black/10 dark:border-white/10 bg-elite-ink text-elite-paper dark:bg-elite-paper dark:text-elite-ink p-6 shadow-glow">
              <div className="text-xs uppercase tracking-[0.18em] opacity-85">Apply now</div>
              <div className="mt-2 text-2xl font-semibold tracking-tight">Start the application</div>
              <div className="mt-2 text-sm opacity-85">
                Full-screen application (recommended). If the provider page doesn’t load on a device, use “Open in new tab”.
              </div>

              <div className="mt-5 grid gap-3">
                <Link
                  href="/apply"
                  className="inline-flex items-center justify-center gap-2 rounded-2xl bg-elite-gold text-elite-ink px-5 py-3 text-base font-semibold shadow-glow-sm hover:shadow-glow transition"
                >
                  Apply for Financing <ArrowRight className="h-5 w-5" />
                </Link>

                <a
                  href={STORE.financingApplicationUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-2xl border border-white/10 dark:border-black/10 px-5 py-3 text-sm hover:bg-white/10 dark:hover:bg-black/5 transition"
                >
                  Open in New Tab <ExternalLink className="h-4 w-4" />
                </a>

                <a
                  href={`tel:${STORE.phoneTel}`}
                  className="inline-flex items-center justify-center gap-2 rounded-2xl border border-white/10 dark:border-black/10 px-5 py-3 text-sm hover:bg-white/10 dark:hover:bg-black/5 transition"
                >
                  Call Now ({STORE.phoneDisplay})
                </a>
              </div>
            </div>
          </div>
        </div>
      </Reveal>

      <div className="mt-8 text-xs opacity-70">
        Financing terms depend on approval. Promotions and offers may change without notice.
      </div>
    </div>
  );
}

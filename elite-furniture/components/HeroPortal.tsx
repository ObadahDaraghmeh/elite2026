"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, CreditCard, MapPin, Sparkles, TicketPercent } from "lucide-react";
import { cn } from "@/lib/cn";
import RotatingWords from "@/components/RotatingWords";
import { STORE } from "@/lib/store";

const portals = [
  {
    href: "/rooms/living",
    title: "Living Room",
    desc: "Sectionals, sofas, accent chairs, rugs — with real options (colors + layouts).",
    image: "/home/sectional.jpg"
  },
  {
    href: "/rooms/dining",
    title: "Dining Room",
    desc: "Dining sets and tables — chair-count options (4, 6, 8) when available.",
    image: "https://images.unsplash.com/photo-1449247709967-d4461a6a6103?auto=format&fit=crop&w=1800&q=80"
  },
  {
    href: "/rooms/bedrooms",
    title: "Bedrooms",
    desc: "Beds, dressers, nightstands — comfort-first sets without the markup.",
    image: "/home/bed.jpg"
  }
] as const;

const heroShots = [
  {
    src: "/home/sectional.jpg",
    alt: "Modern sectional set",
    className:
      "absolute inset-y-0 right-0 left-8 md:left-16 rounded-[36px] overflow-hidden border border-black/10 dark:border-white/10 shadow-glow",
    rotate: 6,
    delay: 0.12,
    priority: true
  },
  {
    src: "/home/bed.jpg",
    alt: "Bedroom set",
    className:
      "absolute -left-2 -bottom-8 h-[220px] w-[320px] sm:h-[260px] sm:w-[380px] lg:h-[280px] lg:w-[410px]",
    rotate: -10,
    delay: 0.18,
    priority: true
  },
  {
    src: "https://images.unsplash.com/photo-1449247709967-d4461a6a6103?auto=format&fit=crop&w=1800&q=80",
    alt: "Dining room set",
    className:
      "absolute -right-6 top-10 h-[200px] w-[300px] sm:h-[230px] sm:w-[340px] lg:h-[250px] lg:w-[370px]",
    rotate: 14,
    delay: 0.22,
    priority: false
  }
] as const;

function ShotCard({
  src,
  alt,
  className,
  rotate,
  delay,
  priority
}: {
  src: string;
  alt: string;
  className: string;
  rotate: number;
  delay: number;
  priority?: boolean;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18, rotate: rotate - 6, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, rotate, scale: 1 }}
      transition={{ delay, duration: 0.75, ease: [0.21, 0.9, 0.2, 1] }}
      className={cn(
        className,
        "relative overflow-hidden rounded-[32px] border border-black/10 dark:border-white/10 bg-elite-paper/40 dark:bg-elite-paper/5"
      )}
    >
      <Image
        src={src}
        alt={alt}
        fill
        priority={priority}
        sizes="(max-width: 768px) 86vw, (max-width: 1200px) 48vw, 620px"
        className="object-cover"
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/20 via-black/0 to-black/0" />
    </motion.div>
  );
}

export default function HeroPortal() {
  return (
    <section className="aurora relative w-full overflow-hidden">
      {/* soft vignette */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/0 via-black/0 to-black/15 dark:to-black/55" />

      <div className="relative z-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* HERO (full-screen) */}
          <div className="min-h-[calc(100vh-64px)] flex items-center py-10 md:py-14">
            <div className="grid gap-12 lg:grid-cols-[1.08fr_0.92fr] lg:items-center">
              {/* Left */}
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs bg-elite-paper/65 dark:bg-elite-paper/10 border border-black/10 dark:border-white/10 backdrop-blur">
                    <Sparkles className="h-3.5 w-3.5" />
                    Only $11 down • Flexible financing • Weekly deals
                  </span>

                  <a
                    href={STORE.googleMapsUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs bg-elite-paper/65 dark:bg-elite-paper/10 border border-black/10 dark:border-white/10 backdrop-blur hover:bg-elite-paper/80 dark:hover:bg-elite-paper/15 transition"
                  >
                    <MapPin className="h-3.5 w-3.5" />
                    {STORE.city}, {STORE.state}
                  </a>
                </div>

                <h1 className="mt-6 font-semibold tracking-tight leading-[0.98] text-[clamp(2.7rem,5.8vw,5.4rem)]">
                  Affordable furniture.
                  <br />
                  Finance it{" "}<span className="text-elite-gold">
                    <RotatingWords words={["fast", "simple", "flexible", "today"]} intervalMs={1400} />
                  </span>
                </h1>

                <p className="mt-4 max-w-xl text-base md:text-lg opacity-85">
                  Keep more money in your pocket — with sets that look great, real options (colors + layouts), and a team
                  that answers fast.
                </p>

                <div className="mt-7 flex flex-col sm:flex-row items-stretch gap-3">
                  <Link
                    href="/apply"
                    className="inline-flex items-center justify-center gap-2 rounded-2xl bg-elite-gold text-elite-ink px-6 py-4 text-base font-semibold shadow-glow hover:shadow-glow transition"
                  >
                    Apply for $11 Down <ArrowRight className="h-5 w-5" />
                  </Link>

                  <Link
                    href="/promotions"
                    className="inline-flex items-center justify-center gap-2 rounded-2xl border border-black/10 dark:border-white/10 bg-elite-paper/55 dark:bg-elite-paper/10 backdrop-blur px-6 py-4 text-base font-semibold hover:bg-elite-paper/75 dark:hover:bg-elite-paper/15 transition"
                  >
                    Weekly Promotions <TicketPercent className="h-5 w-5" />
                  </Link>
                </div>

                {/* Financing spotlight (bigger + clickable) */}
                <Link
                  href="/apply"
                  className="group mt-7 block rounded-[32px] border border-black/10 dark:border-white/10 bg-elite-ink text-elite-paper dark:bg-elite-paper dark:text-elite-ink p-7 md:p-9 shadow-glow"
                >
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                    <div>
                      <div className="text-xs uppercase tracking-[0.22em] opacity-85">Financing spotlight</div>
                      <div className="mt-2 text-[clamp(2.0rem,3.6vw,3.4rem)] font-semibold tracking-tight">
                        Only <span className="text-elite-gold">$11</span> down
                      </div>
                      <div className="mt-1 text-sm md:text-base opacity-90">
                        Cash financing • 90 days no interest (same as cash) • Next‑day savings when available
                      </div>
                      <div className="mt-3 flex items-center gap-2 text-xs opacity-80">
                        <CreditCard className="h-4 w-4" />
                        Tap to apply now — then call/text to lock in the set you want.
                      </div>
                    </div>

                    <div className="inline-flex items-center justify-center rounded-2xl bg-elite-gold text-elite-ink px-5 py-3 text-sm font-semibold shadow-glow-sm group-hover:shadow-glow transition">
                      Apply now <ArrowRight className="h-4 w-4" />
                    </div>
                  </div>
                </Link>

                <div className="mt-4 text-sm opacity-75 max-w-xl">
                  Customers mention: “Amazing prices, excellent customer service, and selection like the big stores.”
                </div>
              </div>

              {/* Right: imagery */}
              <div>
                {/* Desktop collage */}
                <div className="hidden md:block">
                  <div className="relative h-[520px] lg:h-[560px]">
                    {heroShots.map((s) => (
                      <ShotCard
                        key={s.alt}
                        src={s.src}
                        alt={s.alt}
                        className={s.className}
                        rotate={s.rotate}
                        delay={s.delay}
                        priority={s.priority}
                      />
                    ))}
                  </div>
                </div>

                {/* Mobile swipe gallery */}
                <div className="md:hidden">
                  <div className="flex gap-4 overflow-x-auto pb-2 snap-x snap-mandatory [-webkit-overflow-scrolling:touch]">
                    {heroShots.map((s) => (
                      <div
                        key={s.alt}
                        className="relative snap-center shrink-0 w-[82vw] h-[55vw] max-h-[360px] rounded-[28px] overflow-hidden border border-black/10 dark:border-white/10 shadow-glow-sm"
                      >
                        <Image src={s.src} alt={s.alt} fill priority={s.priority} sizes="82vw" className="object-cover" />
                        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/25 via-black/0 to-black/0" />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* SHOP BY ROOM */}
          <div className="pb-20" id="shop-by-room">
            <div className="flex items-end justify-between gap-4 flex-wrap">
              <div>
                <div className="text-sm opacity-75">Shop by room</div>
                <h2 className="text-xl md:text-2xl font-semibold tracking-tight">Pick a space. We’ll handle the rest.</h2>
              </div>

              <Link
                href="/promotions"
                className="text-sm inline-flex items-center gap-2 rounded-xl border border-black/10 dark:border-white/10 bg-elite-paper/55 dark:bg-elite-paper/10 backdrop-blur px-4 py-2 hover:bg-elite-paper/75 dark:hover:bg-elite-paper/15 transition"
              >
                See weekly deals <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="mt-6 grid gap-4 md:grid-cols-3">
              {portals.map((p, idx) => (
                <motion.div
                  key={p.href}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-120px" }}
                  transition={{ delay: idx * 0.04, duration: 0.7, ease: [0.21, 0.9, 0.2, 1] }}
                  className="group rounded-[28px] border border-black/10 dark:border-white/10 bg-elite-paper/55 dark:bg-elite-paper/10 backdrop-blur overflow-hidden hover:shadow-glow transition"
                >
                  <Link href={p.href} className="block">
                    <div className="relative h-44">
                      <Image src={p.image} alt={p.title} fill className="object-cover" sizes="(max-width: 768px) 100vw, 33vw" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-black/0 to-black/0" />
                    </div>
                    <div className="p-5">
                      <div className="flex items-center justify-between">
                        <div className="text-lg font-semibold tracking-tight">{p.title}</div>
                        <ArrowRight className="h-4 w-4 opacity-70 group-hover:translate-x-0.5 transition" />
                      </div>
                      <div className="mt-1 text-sm opacity-80">{p.desc}</div>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Mobile: sticky financing CTA */}
        <div className="md:hidden fixed bottom-4 left-0 right-0 z-50 px-4">
          <Link
            href="/apply"
            className="group flex items-center justify-between gap-4 rounded-2xl bg-elite-paper/80 dark:bg-elite-ink/70 backdrop-blur px-5 py-4 shadow-glow-sm border border-black/10 dark:border-white/10"
            aria-label="Apply for financing"
          >
            <div className="flex items-center gap-3">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-elite-gold text-elite-ink">
                <CreditCard className="h-5 w-5" />
              </span>
              <div>
                <div className="text-sm font-semibold">Apply for $11 down</div>
                <div className="text-xs opacity-80">Tap to start the application</div>
              </div>
            </div>
            <ArrowRight className="h-5 w-5 opacity-70 group-hover:translate-x-0.5 transition" />
          </Link>
        </div>
      </div>
    </section>
  );
}

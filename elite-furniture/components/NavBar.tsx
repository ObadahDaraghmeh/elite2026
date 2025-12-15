"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/cn";
import { useEffect, useState } from "react";
import { ArrowRight, CreditCard, Menu, Sparkles, TicketPercent, X } from "lucide-react";
import ThemeToggle from "@/components/ThemeToggle";

const nav = [
  { href: "/", label: "Home" },
  { href: "/rooms/living", label: "Living Room" },
  { href: "/rooms/dining", label: "Dining Room" },
  { href: "/rooms/bedrooms", label: "Bedrooms" },
  { href: "/promotions", label: "Weekly Promotions" },
  { href: "/locations", label: "Locations" },
  { href: "/about", label: "About" },
  { href: "/account", label: "Account" }
];

export default function NavBar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-50",
        scrolled
          ? "bg-elite-paper/75 backdrop-blur border-b border-black/10 dark:border-white/10"
          : "bg-transparent"
      )}
    >
      <div className="mx-auto max-w-7xl px-4">
        <div className="h-16 flex items-center justify-between">
          <Link href="/" className="group flex items-center gap-2">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-2xl bg-elite-ink text-elite-paper dark:bg-elite-paper dark:text-elite-ink shadow-glow-sm">
              <Sparkles className="h-4 w-4" />
            </span>
            <div className="leading-tight">
              <div className="font-semibold tracking-tight">Elite Furniture</div>
              <div className="text-xs opacity-70 -mt-0.5">Affordable style, made real</div>
            </div>
          </Link>

          {/* Desktop */}
          <nav className="hidden md:flex items-center gap-1">
            {nav.map((i) => {
              const active = pathname === i.href;
              const isPromos = i.href === "/promotions";
              return (
                <Link
                  key={i.href}
                  href={i.href}
                  className={cn(
                    "px-3 py-2 rounded-xl text-sm transition",
                    active
                      ? "bg-elite-ink text-elite-paper dark:bg-elite-paper dark:text-elite-ink shadow-glow-sm"
                      : isPromos
                        ? "bg-elite-gold/20 hover:bg-elite-gold/25 text-elite-ink dark:text-elite-paper dark:hover:bg-white/15 border border-black/10 dark:border-white/10"
                        : "hover:bg-black/5 dark:hover:bg-white/10"
                  )}
                >
                  <span className="inline-flex items-center gap-2">
                    {isPromos && <TicketPercent className="h-4 w-4" />}
                    {i.label}
                    {isPromos && <span className="h-2 w-2 rounded-full bg-elite-auburn animate-pulse" />}
                  </span>
                </Link>
              );
            })}

            {/* Primary CTA: Apply (financing) */}
            <Link
              href="/apply"
              className="ml-1 inline-flex items-center gap-2 rounded-xl bg-elite-gold text-elite-ink px-4 py-2 text-sm font-semibold shadow-glow-sm hover:shadow-glow transition"
              aria-label="Apply for financing"
            >
              <CreditCard className="h-4 w-4" />
              Apply
              <ArrowRight className="h-4 w-4" />
            </Link>

            <ThemeToggle />
          </nav>

          {/* Mobile */}
          <div className="md:hidden flex items-center gap-2">
            <ThemeToggle />
            <button
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((v) => !v)}
              className="h-10 w-10 inline-flex items-center justify-center rounded-xl border border-black/10 dark:border-white/10 hover:bg-black/5 dark:hover:bg-white/10"
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {open && (
          <div className="md:hidden pb-4">
            <div className="grid gap-2 p-2 rounded-2xl border border-black/10 dark:border-white/10 bg-elite-paper/80 dark:bg-elite-paper/10 backdrop-blur">
              <Link
                href="/apply"
                onClick={() => setOpen(false)}
                className="px-3 py-2 rounded-xl text-sm font-semibold bg-elite-gold text-elite-ink shadow-glow-sm"
              >
                <span className="inline-flex items-center gap-2">
                  <CreditCard className="h-4 w-4" />
                  Apply for Financing
                  <ArrowRight className="h-4 w-4" />
                </span>
              </Link>

              {nav.map((i) => {
                const active = pathname === i.href;
                return (
                  <Link
                    key={i.href}
                    href={i.href}
                    onClick={() => setOpen(false)}
                    className={cn(
                      "px-3 py-2 rounded-xl text-sm transition",
                      active
                        ? "bg-elite-ink text-elite-paper dark:bg-elite-paper dark:text-elite-ink shadow-glow-sm"
                        : "hover:bg-black/5 dark:hover:bg-white/10"
                    )}
                  >
                    {i.label}
                  </Link>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </header>
  );
}

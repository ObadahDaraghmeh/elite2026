import type { Promotion } from "@/lib/types";

export function money(cents: number, currency = "USD") {
  const value = cents / 100;
  return new Intl.NumberFormat("en-US", { style: "currency", currency }).format(value);
}

export function isPromotionActive(p: Promotion, now = new Date()) {
  if (!p.is_active) return false;
  const start = p.starts_at ? new Date(p.starts_at) : null;
  const end = p.ends_at ? new Date(p.ends_at) : null;
  if (start && now < start) return false;
  if (end && now > end) return false;
  return true;
}

export function applyBestPromotion(args: {
  basePriceCents: number;
  categorySlug?: string;
  productId?: string;
  promotions: Promotion[];
  now?: Date;
}) {
  const { basePriceCents, categorySlug, productId, promotions, now = new Date() } = args;

  const active = promotions.filter((p) => isPromotionActive(p, now));
  const applicable = active.filter((p) => {
    if (p.applies_to === "all") return true;
    if (p.applies_to === "category") return p.category_slug === categorySlug;
    if (p.applies_to === "product") return p.product_id === productId;
    return false;
  });

  // Choose the biggest discount in cents
  let bestOff = 0;
  let best: Promotion | null = null;

  for (const p of applicable) {
    const off = p.percent_off ? Math.round((basePriceCents * p.percent_off) / 100) : 0;
    if (off > bestOff) {
      bestOff = off;
      best = p;
    }
  }

  const final = Math.max(0, basePriceCents - bestOff);
  return { finalPriceCents: final, discountCents: bestOff, promotion: best };
}

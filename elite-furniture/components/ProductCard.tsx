"use client";

import Image from "next/image";
import { useMemo } from "react";
import { cn } from "@/lib/cn";
import type { Product, Promotion } from "@/lib/types";
import { applyBestPromotion, money } from "@/lib/pricing";
import { Heart, Ruler, ShoppingBag } from "lucide-react";

export default function ProductCard({
  product,
  imageUrl,
  promotions
}: {
  product: Product;
  imageUrl?: string | null;
  promotions: Promotion[];
}) {
  const pricing = useMemo(() => {
    const base = product.price_cents;
    return applyBestPromotion({
      basePriceCents: base,
      categorySlug: product.category_slug,
      productId: product.id,
      promotions
    });
  }, [product, promotions]);

  const final = pricing.finalPriceCents;
  const showSale = pricing.discountCents > 0;
  const badge = pricing.promotion?.is_weekly ? "Weekly Special" : showSale ? "On Sale" : null;

  return (
    <div className={cn(
      "group rounded-2xl border border-black/10 dark:border-white/10 overflow-hidden",
      "bg-elite-paper/65 dark:bg-elite-paper/10 backdrop-blur hover:shadow-glow-sm transition"
    )}>
      <div className="relative aspect-[4/3] bg-black/5 dark:bg-white/5">
        {imageUrl ? (
          <Image
            src={imageUrl}
            alt={product.title}
            fill
            className="object-cover transition duration-700 group-hover:scale-[1.03]"
            sizes="(max-width: 768px) 100vw, 33vw"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center text-sm opacity-70">
            Add image in Admin
          </div>
        )}

        {badge && (
          <div className="absolute left-3 top-3 rounded-full bg-elite-ink/90 text-elite-paper dark:bg-elite-paper/90 dark:text-elite-ink px-3 py-1 text-xs shadow-glow-sm">
            {badge}
          </div>
        )}

        <div className="absolute right-3 top-3 flex gap-2">
          <button className="h-9 w-9 inline-flex items-center justify-center rounded-xl bg-elite-paper/80 dark:bg-black/35 border border-black/10 dark:border-white/10 hover:scale-105 transition" title="Save to Moodboard">
            <Heart className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div className="p-4">
        <div className="flex items-start justify-between gap-3">
          <div>
            <div className="font-semibold leading-tight">{product.title}</div>
            {product.subtitle && <div className="text-sm opacity-75 mt-0.5">{product.subtitle}</div>}
          </div>

          <div className="text-right">
            <div className="font-semibold">{money(final, product.currency)}</div>
            {showSale && (
              <div className="text-xs opacity-70">
                <span className="price-strike">{money(product.price_cents, product.currency)}</span>{" "}
                <span className="ml-1 text-elite-auburn">Save {money(pricing.discountCents, product.currency)}</span>
              </div>
            )}
          </div>
        </div>

        <div className="mt-3 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-xs opacity-75">
            {(product.width_in && product.depth_in) ? (
              <>
                <Ruler className="h-3.5 w-3.5" />
                {Math.round(product.width_in)}" W · {Math.round(product.depth_in)}" D
              </>
            ) : (
              <>Custom options available</>
            )}
          </div>

          <div className="flex items-center gap-2">
            <button className="inline-flex items-center gap-2 rounded-xl border border-black/10 dark:border-white/10 px-3 py-2 text-xs hover:bg-black/5 dark:hover:bg-white/10">
              Details
            </button>
            <button className="inline-flex items-center gap-2 rounded-xl bg-elite-ink text-elite-paper dark:bg-elite-paper dark:text-elite-ink px-3 py-2 text-xs shadow-glow-sm">
              <ShoppingBag className="h-3.5 w-3.5" />
              Reserve
            </button>
          </div>
        </div>

        <div className="mt-3 text-xs opacity-70">
          Financing available • Ask about delivery/assembly
        </div>
      </div>
    </div>
  );
}

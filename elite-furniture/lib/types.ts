export type CategorySlug = "living" | "dining" | "bedrooms";

export type Product = {
  id: string;
  category_slug: CategorySlug;
  slug: string;
  title: string;
  subtitle: string | null;
  description: string | null;
  price_cents: number;
  compare_at_cents: number | null;
  currency: string;
  width_in: number | null;
  depth_in: number | null;
  height_in: number | null;
  is_active: boolean;
  is_featured: boolean;
  created_at: string;
};

export type ProductImage = {
  id: string;
  product_id: string;
  url: string;
  alt: string | null;
  sort_order: number;
};

export type Variant = {
  id: string;
  product_id: string;
  sku: string | null;
  color: string | null;
  configuration: string | null; // e.g., "Table + 6 Chairs"
  price_cents: number | null;
  inventory: number | null;
};

export type Promotion = {
  id: string;
  name: string;
  slug: string;
  visibility: "public" | "members";
  percent_off: number | null;
  applies_to: "all" | "category" | "product";
  category_slug: CategorySlug | null;
  product_id: string | null;
  starts_at: string | null;
  ends_at: string | null;
  is_weekly: boolean;
  is_active: boolean;
};

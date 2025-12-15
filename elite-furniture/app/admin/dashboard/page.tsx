import Reveal from "@/components/Reveal";
import AdminProductForm from "@/components/AdminProductForm";
import AdminImageManager from "@/components/AdminImageManager";
import AdminPromotionPanel from "@/components/AdminPromotionPanel";
import AdminInquiriesPanel from "@/components/AdminInquiriesPanel";
import AdminTopBar from "@/components/AdminTopBar";
import AdminStats from "@/components/AdminStats";

export default function Page() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10">
      <AdminTopBar />
      <AdminStats />
      <Reveal className="rounded-[var(--radius-xl)] border border-black/10 dark:border-white/10 p-8 bg-elite-paper/60 dark:bg-elite-paper/10 backdrop-blur">
        <h1 className="text-3xl md:text-4xl font-semibold tracking-tight">Admin Dashboard</h1>
        <p className="mt-2 opacity-80 max-w-3xl">
          Add products with variants (colors/configurations), upload images, and launch promotions.
          Everything publishes immediately.
        </p>
      </Reveal>

      <div className="mt-8 grid gap-6">
        <AdminProductForm />
        <AdminImageManager />
        <AdminPromotionPanel />
        <AdminInquiriesPanel />
      </div>
    </div>
  );
}

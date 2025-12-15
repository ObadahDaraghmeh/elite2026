import Reveal from "@/components/Reveal";
import AdminCredentialLogin from "@/components/AdminCredentialLogin";

export default function Page() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10">
      <Reveal className="rounded-[var(--radius-xl)] border border-black/10 dark:border-white/10 p-8 bg-elite-paper/60 dark:bg-elite-paper/10 backdrop-blur">
        <h1 className="text-3xl md:text-4xl font-semibold tracking-tight">Account</h1>
        <p className="mt-2 opacity-80 max-w-3xl">
          Use this page for owner access to the Elite Furniture dashboard.
        </p>
      </Reveal>

      <div className="mt-8 grid gap-6">
        <AdminCredentialLogin />
      </div>
    </div>
  );
}

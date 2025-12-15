"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabaseClient";

export default function AdminGuard({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<"loading" | "denied" | "ok">("loading");
  const [email, setEmail] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function check() {
      const { data } = await supabase.auth.getUser();
      const user = data.user;
      setEmail(user?.email ?? null);
      if (!user) return setState("denied");

      const roleRes = await supabase.from("profiles").select("role").eq("id", user.id).single();
      if (cancelled) return;

      const role = (roleRes.data as any)?.role;
      setState(role === "admin" ? "ok" : "denied");
    }

    check();
    const { data: sub } = supabase.auth.onAuthStateChange(() => check());
    return () => {
      cancelled = true;
      sub.subscription.unsubscribe();
    };
  }, []);

  if (state === "loading") {
    return (
      <div className="rounded-2xl border border-black/10 dark:border-white/10 p-6 bg-elite-paper/60 dark:bg-elite-paper/10">
        Checking admin access…
      </div>
    );
  }

  if (state === "denied") {
    return (
      <div className="rounded-2xl border border-black/10 dark:border-white/10 p-6 bg-elite-paper/60 dark:bg-elite-paper/10">
        <div className="font-semibold">Admin access required</div>
        <p className="mt-1 text-sm opacity-80">
          Signed in as: {email ?? "not signed in"}.
          <br />
          If you are the owner, set your role to <code>admin</code> in Supabase (see README).
        </p>
        <a className="mt-4 inline-flex rounded-xl bg-elite-ink text-elite-paper dark:bg-elite-paper dark:text-elite-ink px-4 py-2 text-sm shadow-glow-sm" href="/admin">
          Go to Admin Login
        </a>
      </div>
    );
  }

  return <>{children}</>;
}

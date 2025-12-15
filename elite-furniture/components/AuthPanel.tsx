"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabaseClient";
import { useForm } from "react-hook-form";
import { LogIn, LogOut, UserPlus } from "lucide-react";

type Form = { email: string; password: string; };

export default function AuthPanel({ purpose }: { purpose: "customer" | "admin" }) {
  const [sessionEmail, setSessionEmail] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState<string | null>(null);
  const { register, handleSubmit, reset } = useForm<Form>();

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => {
      setSessionEmail(data.user?.email ?? null);
    });

    const { data: sub } = supabase.auth.onAuthStateChange((_event, session) => {
      setSessionEmail(session?.user?.email ?? null);
    });

    return () => sub.subscription.unsubscribe();
  }, []);

  async function signIn(data: Form) {
    setLoading(true); setMsg(null);
    const res = await supabase.auth.signInWithPassword({ email: data.email, password: data.password });
    setLoading(false);

    if (res.error) return setMsg(res.error.message);
    setMsg("Signed in.");
    reset();
  }

  async function signUp(data: Form) {
    setLoading(true); setMsg(null);
    const res = await supabase.auth.signUp({ email: data.email, password: data.password });
    setLoading(false);

    if (res.error) return setMsg(res.error.message);
    setMsg("Account created. Check your email if confirmation is enabled.");
    reset();
  }

  async function signOut() {
    setLoading(true); setMsg(null);
    const res = await supabase.auth.signOut();
    setLoading(false);

    if (res.error) return setMsg(res.error.message);
    setMsg("Signed out.");
  }

  return (
    <div className="rounded-2xl border border-black/10 dark:border-white/10 p-6 bg-elite-paper/60 dark:bg-elite-paper/10 backdrop-blur">
      <div className="flex items-start justify-between gap-6">
        <div>
          <div className="font-semibold">{purpose === "admin" ? "Admin Access" : "Customer Account"}</div>
          <div className="mt-1 text-sm opacity-80">
            {purpose === "admin"
              ? "Log in to add products, variants, photos, and promotions — no backend dashboard required."
              : "Log in to see member specials, save items, and get personalized weekly deals."}
          </div>
        </div>

        {sessionEmail && (
          <button
            onClick={signOut}
            disabled={loading}
            className="inline-flex items-center gap-2 rounded-xl border border-black/10 dark:border-white/10 px-4 py-2 text-sm hover:bg-black/5 dark:hover:bg-white/10"
          >
            <LogOut className="h-4 w-4" />
            Sign out
          </button>
        )}
      </div>

      {sessionEmail ? (
        <div className="mt-4 text-sm">
          Signed in as <span className="font-semibold">{sessionEmail}</span>
        </div>
      ) : (
        <form className="mt-5 grid gap-3" onSubmit={handleSubmit(signIn)}>
          <div className="grid gap-2 md:grid-cols-2">
            <div className="grid gap-1">
              <label className="text-xs opacity-70">Email</label>
              <input
                className="h-11 rounded-xl border border-black/10 dark:border-white/10 bg-transparent px-3"
                placeholder="you@example.com"
                type="email"
                required
                {...register("email")}
              />
            </div>
            <div className="grid gap-1">
              <label className="text-xs opacity-70">Password</label>
              <input
                className="h-11 rounded-xl border border-black/10 dark:border-white/10 bg-transparent px-3"
                placeholder="••••••••"
                type="password"
                required
                {...register("password")}
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="submit"
              disabled={loading}
              className="inline-flex items-center gap-2 rounded-xl bg-elite-ink text-elite-paper dark:bg-elite-paper dark:text-elite-ink px-4 py-2 text-sm shadow-glow-sm"
            >
              <LogIn className="h-4 w-4" />
              Sign in
            </button>
            <button
              type="button"
              onClick={handleSubmit(signUp)}
              disabled={loading}
              className="inline-flex items-center gap-2 rounded-xl border border-black/10 dark:border-white/10 px-4 py-2 text-sm hover:bg-black/5 dark:hover:bg-white/10"
            >
              <UserPlus className="h-4 w-4" />
              Create account
            </button>

            <div className="text-xs opacity-70">
              Use a strong password. Supabase controls email verification settings.
            </div>
          </div>
        </form>
      )}

      {msg && <div className="mt-4 text-sm opacity-85">{msg}</div>}
    </div>
  );
}

"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { Loader2, Send } from "lucide-react";

type InquiryInput = {
  name?: string;
  email?: string;
  phone?: string;
  message: string;
  // Honeypot field (should stay empty)
  company?: string;
};

export default function InquiryForm() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors }
  } = useForm<InquiryInput>({
    defaultValues: { message: "" }
  });

  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [msg, setMsg] = useState<string>("");

  const onSubmit = async (data: InquiryInput) => {
    // If the honeypot is filled, act like success but drop the request.
    if (data.company && data.company.trim().length > 0) {
      setStatus("sent");
      setMsg("Thanks — we’ll get back to you shortly.");
      return;
    }

    setStatus("sending");
    setMsg("");

    try {
      const res = await fetch("/api/inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.name || "",
          email: data.email || "",
          phone: data.phone || "",
          message: data.message || ""
        })
      });

      if (!res.ok) {
        const j = await res.json().catch(() => ({}));
        throw new Error(j?.error || "Request failed");
      }

      setStatus("sent");
      setMsg("Sent. We’ll text/call/email you back as soon as possible.");
      reset();
    } catch (e: any) {
      setStatus("error");
      setMsg(e?.message || "Something went wrong. Please call or text us.");
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="grid gap-2">
      {/* Honeypot */}
      <input
        type="text"
        tabIndex={-1}
        autoComplete="off"
        className="hidden"
        {...register("company")}
      />

      <div className="grid grid-cols-2 gap-2">
        <input
          placeholder="Name"
          className="h-10 rounded-xl bg-elite-paper/70 dark:bg-elite-paper/10 border border-black/10 dark:border-white/10 px-3 text-sm outline-none"
          {...register("name")}
        />
        <input
          placeholder="Phone"
          className="h-10 rounded-xl bg-elite-paper/70 dark:bg-elite-paper/10 border border-black/10 dark:border-white/10 px-3 text-sm outline-none"
          {...register("phone")}
        />
      </div>

      <input
        placeholder="Email"
        className="h-10 rounded-xl bg-elite-paper/70 dark:bg-elite-paper/10 border border-black/10 dark:border-white/10 px-3 text-sm outline-none"
        {...register("email")}
      />

      <textarea
        placeholder="What are you looking for? (e.g., sectional in gray, dining set 6 chairs, financing question…)"
        className="min-h-[88px] resize-none rounded-xl bg-elite-paper/70 dark:bg-elite-paper/10 border border-black/10 dark:border-white/10 px-3 py-2 text-sm outline-none"
        {...register("message", { required: "Message is required" })}
      />
      {errors.message && (
        <div className="text-xs text-elite-auburn">{errors.message.message}</div>
      )}

      <button
        type="submit"
        disabled={status === "sending"}
        className="inline-flex items-center justify-center gap-2 rounded-xl bg-elite-ink text-elite-paper dark:bg-elite-paper dark:text-elite-ink px-4 py-2 text-sm shadow-glow-sm disabled:opacity-60"
      >
        {status === "sending" ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" /> Sending…
          </>
        ) : (
          <>
            <Send className="h-4 w-4" /> Send
          </>
        )}
      </button>

      {msg && (
        <div
          className={
            status === "error" ? "text-xs text-elite-auburn" : "text-xs opacity-80"
          }
        >
          {msg}
        </div>
      )}
    </form>
  );
}

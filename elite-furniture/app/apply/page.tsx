import { redirect } from "next/navigation";
import { STORE } from "@/lib/store";

export default function Page() {
  // Server-side redirect to the financing provider (full-screen experience).
  redirect(STORE.financingApplicationUrl);
}

import { createClient } from "@supabase/supabase-js";

/**
 * Server-only Supabase client (service role).
 *
 * REQUIRED ENV:
 * - NEXT_PUBLIC_SUPABASE_URL
 * - SUPABASE_SERVICE_ROLE_KEY
 *
 * IMPORTANT: Never expose `SUPABASE_SERVICE_ROLE_KEY` to the browser.
 */

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const service = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!url || !service) {
  // Throw a clear error so the owner can configure env vars quickly.
  throw new Error(
    "Missing SUPABASE env vars. Set NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY in .env.local"
  );
}

export const supabaseAdmin = createClient(url, service, {
  auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false }
});

import crypto from "crypto";

/**
 * Lightweight admin session for the Elite Furniture admin dashboard.
 *
 * Notes
 * - This is a simple username/password gate for the site owner.
 * - In production, you should replace this with a real auth provider (Supabase Auth, Auth.js, etc.)
 *   or at minimum:
 *   - change the password
 *   - set ADMIN_SESSION_SECRET
 *   - enable HTTPS and set cookies `secure: true`
 */

export const ADMIN_COOKIE_NAME = "ef_admin";

const USERNAME = process.env.ADMIN_USERNAME ?? "admin";
const PASSWORD = process.env.ADMIN_PASSWORD ?? "elite";
const SECRET = process.env.ADMIN_SESSION_SECRET ?? "dev-change-me-please";

// 7 days
const MAX_AGE_SECONDS = 60 * 60 * 24 * 7;

type Payload = {
  u: string;
  iat: number;
  exp: number;
  n: string; // nonce
};

function b64url(input: Buffer | string) {
  const buf = typeof input === "string" ? Buffer.from(input) : input;
  return buf
    .toString("base64")
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=+$/g, "");
}

function b64urlToBuf(input: string) {
  const pad = input.length % 4 === 0 ? "" : "=".repeat(4 - (input.length % 4));
  const b64 = input.replace(/-/g, "+").replace(/_/g, "/") + pad;
  return Buffer.from(b64, "base64");
}

function hmac(payloadB64: string) {
  return crypto.createHmac("sha256", SECRET).update(payloadB64).digest();
}

function safeEqual(a: Buffer, b: Buffer) {
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}

export function verifyAdminCredentials(username: string, password: string) {
  // Constant-time compare to reduce trivial timing leaks.
  const uOk = safeEqual(Buffer.from(username), Buffer.from(USERNAME));
  const pOk = safeEqual(Buffer.from(password), Buffer.from(PASSWORD));
  return uOk && pOk;
}

export function createAdminSessionToken() {
  const now = Math.floor(Date.now() / 1000);
  const payload: Payload = {
    u: USERNAME,
    iat: now,
    exp: now + MAX_AGE_SECONDS,
    n: crypto.randomBytes(16).toString("hex")
  };

  const payloadB64 = b64url(JSON.stringify(payload));
  const sigB64 = b64url(hmac(payloadB64));
  return `${payloadB64}.${sigB64}`;
}

export function verifyAdminSessionToken(token: string) {
  try {
    const [payloadB64, sigB64] = token.split(".");
    if (!payloadB64 || !sigB64) return false;

    const expected = hmac(payloadB64);
    const provided = b64urlToBuf(sigB64);
    if (!safeEqual(expected, provided)) return false;

    const payload = JSON.parse(b64urlToBuf(payloadB64).toString("utf8")) as Payload;
    if (payload.u !== USERNAME) return false;
    const now = Math.floor(Date.now() / 1000);
    if (payload.exp < now) return false;
    return true;
  } catch {
    return false;
  }
}

export function adminCookieOptions() {
  const isProd = process.env.NODE_ENV === "production";
  return {
    httpOnly: true,
    secure: isProd,
    sameSite: "lax" as const,
    path: "/",
    maxAge: MAX_AGE_SECONDS
  };
}

import { NextRequest, NextResponse } from "next/server";
import {
  adminCookieOptions,
  createAdminSessionToken,
  verifyAdminCredentials,
  ADMIN_COOKIE_NAME
} from "@/lib/adminSession";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const username = String(body.username ?? "");
    const password = String(body.password ?? "");

    if (!verifyAdminCredentials(username, password)) {
      return NextResponse.json({ ok: false, error: "Invalid credentials." }, { status: 401 });
    }

    const token = createAdminSessionToken();
    const res = NextResponse.json({ ok: true });
    res.cookies.set(ADMIN_COOKIE_NAME, token, adminCookieOptions());
    return res;
  } catch {
    return NextResponse.json({ ok: false, error: "Bad request." }, { status: 400 });
  }
}

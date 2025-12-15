import { NextRequest } from "next/server";
import { ADMIN_COOKIE_NAME, verifyAdminSessionToken } from "@/lib/adminSession";

/**
 * Throws an Error if the request is not authenticated as admin.
 * Use inside `/app/api/admin/*` route handlers.
 */
export function requireAdmin(req: NextRequest) {
  const cookie = req.cookies.get(ADMIN_COOKIE_NAME)?.value;
  if (!cookie || !verifyAdminSessionToken(cookie)) {
    const err = new Error("Admin authentication required.");
    (err as any).status = 401;
    throw err;
  }
}

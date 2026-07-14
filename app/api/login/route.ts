import { NextResponse, type NextRequest } from "next/server";
import { AUTH_COOKIE, passwordHash } from "@/lib/auth";

export async function POST(req: NextRequest) {
  const fd = await req.formData();
  const pw = fd.get("password");
  if (typeof pw !== "string" || pw !== process.env.DASHBOARD_PASSWORD) {
    return NextResponse.redirect(new URL("/login?error=1", req.url), 303);
  }
  const res = NextResponse.redirect(new URL("/", req.url), 303);
  res.cookies.set(AUTH_COOKIE, await passwordHash(), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 60 * 60 * 24 * 90,
    path: "/",
  });
  return res;
}

import { NextResponse, type NextRequest } from "next/server";
import { AUTH_COOKIE, passwordHash } from "./lib/auth";

export async function middleware(req: NextRequest) {
  if (!process.env.DASHBOARD_PASSWORD) return NextResponse.next();
  const cookie = req.cookies.get(AUTH_COOKIE)?.value;
  if (cookie && cookie === (await passwordHash())) return NextResponse.next();
  const login = new URL("/login", req.url);
  return NextResponse.redirect(login);
}

export const config = {
  matcher: ["/((?!login|api/login|_next/static|_next/image|favicon.ico).*)"],
};

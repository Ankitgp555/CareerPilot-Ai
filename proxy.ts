import { NextRequest, NextResponse } from "next/server";
import jwt from "jsonwebtoken";

export function proxy(request: NextRequest) {
  const token = request.cookies.get("token")?.value;

  const { pathname } = request.nextUrl;

  const isAuthPage =
    pathname === "/login" ||
    pathname === "/register";

  const isProtectedRoute =
    pathname.startsWith("/dashboard") ||
    pathname.startsWith("/admin");

  // User is already logged in
  if (token) {
    try {
      jwt.verify(token, process.env.JWT_SECRET!);

      // Prevent logged-in users from visiting login/register
      if (isAuthPage) {
        return NextResponse.redirect(
          new URL("/dashboard", request.url)
        );
      }

      return NextResponse.next();
    } catch {
      // Invalid or expired token
      const response = NextResponse.next();
      response.cookies.delete("token");

      if (isProtectedRoute) {
        return NextResponse.redirect(
          new URL("/login", request.url)
        );
      }

      return response;
    }
  }

  // User is not logged in
  if (isProtectedRoute) {
    return NextResponse.redirect(
      new URL("/login", request.url)
    );
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/login",
    "/register",
    "/dashboard/:path*",
    "/admin/:path*",
  ],
};
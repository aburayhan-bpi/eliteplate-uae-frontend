import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";

const authRoutes = [
  "/login",
  "/signup",
  "/register",
  "/forgot-password",
  "/reset-password",
  "/verify-email",
  "/reset-success",
  "/verify-otp",
];
const protectedRoutes = ["/my-lists", "/admin"];

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const token = request.cookies.get("accessToken")?.value;
  const isAuthenticated = Boolean(token);

  // Redirect authenticated users away from auth pages
  if (
    authRoutes.some((route) => pathname.startsWith(route)) &&
    isAuthenticated
  ) {
    return NextResponse.redirect(new URL("/", request.url));
  }

  // Protect dashboard routes
  if (
    protectedRoutes.some((route) => pathname.startsWith(route)) &&
    !isAuthenticated
  ) {
    return NextResponse.redirect(new URL("/auth/login", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico).*)"],
};

// ==========================
// ==========================
// ==========================
// ==========================

// import type { NextRequest } from "next/server";
// import { NextResponse } from "next/server";

// const authRoutes = [
//   "/login",
//   "/signup",
//   "/forgot-password",
//   "/reset-password",
//   "/verify-email",
//   "/verify-otp",
// ];

// const userProtected = [
//   "/my-lists",
//   "/number-plates/sell",
// ];

// const adminProtected = [
//   "/admin/search",
//   "/admin/my-lists",
//   "/admin/my-lists/add-new-plate",
//   "/admin/my-lists/update-plate",
// ];

// function decodeToken(token: string | undefined) {
//   if (!token) return null;
//   try {
//     const base64Payload = token.split(".")[1];
//     const payload = Buffer.from(base64Payload, "base64").toString();
//     return JSON.parse(payload);
//   } catch {
//     return null;
//   }
// }

// export function middleware(request: NextRequest) {
//   const { pathname } = request.nextUrl;

//   const token = request.cookies.get("accessToken")?.value || null;
//   const isAuthenticated = Boolean(token);

//   const decoded = decodeToken(token);
//   const role = decoded?.role; // <= admin or user

//   // Logged-in users should not access auth routes
//   if (
//     authRoutes.some((route) => pathname.startsWith(route)) &&
//     isAuthenticated
//   ) {
//     return NextResponse.redirect(new URL("/", request.url));
//   }

//   // USER routes
//   if (userProtected.some((p) => pathname.startsWith(p))) {
//     if (!isAuthenticated || role !== "user") {
//       return NextResponse.redirect(new URL("/login", request.url));
//     }
//   }

//   // ADMIN routes
//   if (adminProtected.some((p) => pathname.startsWith(p))) {
//     if (!isAuthenticated || role !== "admin") {
//       return NextResponse.redirect(new URL("/login", request.url));
//     }
//   }

//   return NextResponse.next();
// }

// export const config = {
//   matcher: [
//     "/login",
//     "/signup",
//     "/forgot-password",
//     "/reset-password",
//     "/verify-email",
//     "/verify-otp",

//     "/my-lists/:path*",
//     "/number-plates/sell/:path*",

//     "/admin/:path*",
//   ],
// };

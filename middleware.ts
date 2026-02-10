import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(request: NextRequest) {
    const authToken = request.cookies.get("auth_token");
    const { pathname } = request.nextUrl;

    // Paths that don't require authentication
    const publicPaths = ["/login", "/api/auth"];
    const isPublicPath = publicPaths.some((path) => pathname.startsWith(path));

    // 1. If user is logged in and tries to access login page, redirect to home
    if (authToken && isPublicPath) {
        return NextResponse.redirect(new URL("/", request.url));
    }

    // 2. If user is NOT logged in and tries to access a protected page, redirect to login
    if (!authToken && !isPublicPath) {
        return NextResponse.redirect(new URL("/login", request.url));
    }

    // Allow request to proceed
    return NextResponse.next();
}

// Configure which paths the middleware should run on
export const config = {
    matcher: [
        /*
         * Match all request paths except for the ones starting with:
         * - api (API routes)
         * - _next/static (static files)
         * - _next/image (image optimization files)
         * - favicon.ico (favicon file)
         */
        "/((?!api|_next/static|_next/image|favicon.ico).*)",
    ],
};

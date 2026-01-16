import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"

export function middleware(request: NextRequest) {
    const token = request.cookies.get("healthnet_token")?.value
    const { pathname } = request.nextUrl

    // 1. Redirect to login if accessing protected route without token
    if (!token) {
        if (
            pathname.startsWith("/admin") ||
            pathname.startsWith("/doctor") ||
            pathname.startsWith("/patient") ||
            pathname.startsWith("/lab")
        ) {
            const loginUrl = new URL("/login", request.url)
            // loginUrl.searchParams.set("from", pathname) // Optional: preserve return URL
            return NextResponse.redirect(loginUrl)
        }
    }

    // 2. Redirect to dashboard if logged in and trying to access login
    if (token && pathname === "/login") {
        // NOTE: We can't easily know the user's role here purely from a simple token existence check
        // unless we decode the JWT or store the role in a separate cookie.
        // For simplicity in this mock integration, we won't auto-redirect from login page
        // to avoid infinite loops if the user wants to switch accounts.
        // But in a real JWT setup, you'd decode the role here.
    }

    return NextResponse.next()
}

export const config = {
    matcher: [
        /*
         * Match all request paths except for the ones starting with:
         * - api (API routes)
         * - _next/static (static files)
         * - _next/image (image optimization files)
         * - favicon.ico (favicon file)
         * - public files (images, etc)
         */
        "/((?!api|_next/static|_next/image|favicon.ico).*)",
    ],
}

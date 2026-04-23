import { NextRequest, NextResponse } from "next/server";

export function middleware(request: NextRequest) {
    const publicRoutes = ["/login", "/sign-up"];
    const isPublicRoute = publicRoutes.includes(request.nextUrl.pathname);

    const token = request.cookies.get("session")?.value;

    if (isPublicRoute) {
        if (token) {
            return NextResponse.redirect(new URL("/welcome", request.url));
        }
    } else {
        if (!token) {
            return NextResponse.redirect(new URL("/login", request.url));
        }
    }

}

export const config = {
    matcher: ["/welcome", "/login", "/sign-up", "/"],
};
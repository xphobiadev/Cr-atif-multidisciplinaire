import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { createClient } from "@supabase/supabase-js";

export async function middleware(request: NextRequest) {
    // Only protect /admin routes
    if (!request.nextUrl.pathname.startsWith("/admin")) {
        return NextResponse.next();
    }

    // Allow login page access
    if (request.nextUrl.pathname === "/admin/login") {
        return NextResponse.next();
    }

    // Check for auth token in cookies
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

    if (!supabaseUrl || !supabaseAnonKey) {
        // If Supabase is not configured, allow access (dev mode)
        return NextResponse.next();
    }

    const token = request.cookies.get("sb-access-token")?.value;

    if (!token) {
        return NextResponse.redirect(new URL("/admin/login", request.url));
    }

    try {
        const supabase = createClient(supabaseUrl, supabaseAnonKey);
        const {
            data: { user },
            error,
        } = await supabase.auth.getUser(token);

        if (error || !user) {
            return NextResponse.redirect(new URL("/admin/login", request.url));
        }

        return NextResponse.next();
    } catch {
        return NextResponse.redirect(new URL("/admin/login", request.url));
    }
}

export const config = {
    matcher: ["/admin/:path*"],
};

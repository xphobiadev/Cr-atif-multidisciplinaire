import { NextResponse } from "next/server";
import { blogService } from "@/services/blogService";

export async function GET(request: Request) {
    try {
        const { searchParams } = new URL(request.url);
        const status = searchParams.get("status") || undefined;
        const limit = searchParams.get("limit");

        const posts = await blogService.getPosts({
            status,
            limit: limit ? parseInt(limit) : undefined,
        });

        return NextResponse.json(posts);
    } catch (error) {
        console.error("GET /api/blog error:", error);
        return NextResponse.json(
            { error: "Failed to fetch blog posts" },
            { status: 500 }
        );
    }
}

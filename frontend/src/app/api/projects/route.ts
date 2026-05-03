import { NextResponse } from "next/server";
import { projectsService } from "@/services/projectsService";

export async function GET(request: Request) {
    try {
        const { searchParams } = new URL(request.url);
        const category = searchParams.get("category") || undefined;
        const search = searchParams.get("search") || undefined;
        const sort = (searchParams.get("sort") as "latest" | "popular") || undefined;
        const featured = searchParams.get("featured");
        const limit = searchParams.get("limit");

        const projects = await projectsService.getProjects({
            category,
            search,
            sort,
            isFeatured: featured === "true" ? true : undefined,
            limit: limit ? parseInt(limit) : undefined,
        });

        return NextResponse.json(projects);
    } catch (error) {
        console.error("GET /api/projects error:", error);
        return NextResponse.json(
            { error: "Failed to fetch projects" },
            { status: 500 }
        );
    }
}

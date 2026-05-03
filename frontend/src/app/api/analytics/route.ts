import { NextResponse } from "next/server";
import { analyticsService } from "@/services/analyticsService";

export async function POST(request: Request) {
    try {
        const { path } = await request.json();
        if (!path || typeof path !== "string") {
            return NextResponse.json({ error: "Invalid path" }, { status: 400 });
        }
        await analyticsService.trackView(path);
        return NextResponse.json({ success: true });
    } catch (error) {
        console.error("POST /api/analytics error:", error);
        return NextResponse.json({ error: "Failed to track view" }, { status: 500 });
    }
}

export async function GET() {
    try {
        const analytics = await analyticsService.getAllAnalytics();
        return NextResponse.json(analytics);
    } catch (error) {
        console.error("GET /api/analytics error:", error);
        return NextResponse.json({ error: "Failed to fetch analytics" }, { status: 500 });
    }
}

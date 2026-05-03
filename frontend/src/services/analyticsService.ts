import prisma from "@/lib/prisma";

export const analyticsService = {
    async trackView(path: string) {
        return prisma.analytics.upsert({
            where: { id: path },
            update: { views: { increment: 1 } },
            create: { id: path, path, views: 1 },
        });
    },

    async getViewCount(path: string) {
        const record = await prisma.analytics.findFirst({
            where: { path },
        });
        return record?.views ?? 0;
    },

    async getPopularProjects(limit = 10) {
        return prisma.analytics.findMany({
            where: { path: { startsWith: "/project/" } },
            orderBy: { views: "desc" },
            take: limit,
        });
    },

    async getAllAnalytics() {
        return prisma.analytics.findMany({
            orderBy: { views: "desc" },
        });
    },
};

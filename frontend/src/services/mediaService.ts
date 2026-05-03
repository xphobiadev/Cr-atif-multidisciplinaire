import prisma from "@/lib/prisma";
import type { Prisma } from "@prisma/client";

export const mediaService = {
    async getAll() {
        return prisma.media.findMany({
            orderBy: { createdAt: "desc" },
        });
    },

    async create(data: Prisma.MediaCreateInput) {
        return prisma.media.create({ data });
    },

    async delete(id: string) {
        return prisma.media.delete({ where: { id } });
    },
};

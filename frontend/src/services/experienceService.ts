import prisma from "@/lib/prisma";
import type { Prisma } from "@prisma/client";

export const experienceService = {
    async getAll() {
        return prisma.experience.findMany({
            orderBy: { order: "asc" },
        });
    },

    async create(data: Prisma.ExperienceCreateInput) {
        return prisma.experience.create({ data });
    },

    async update(id: string, data: Prisma.ExperienceUpdateInput) {
        return prisma.experience.update({ where: { id }, data });
    },

    async delete(id: string) {
        return prisma.experience.delete({ where: { id } });
    },
};

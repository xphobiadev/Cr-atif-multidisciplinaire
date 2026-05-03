import prisma from "@/lib/prisma";
import type { Prisma } from "@prisma/client";

export const categoriesService = {
    async getCategories() {
        return prisma.category.findMany({
            orderBy: { order: "asc" },
            include: {
                _count: {
                    select: { projects: true },
                },
            },
        });
    },

    async getCategoryById(id: string) {
        return prisma.category.findUnique({
            where: { id },
        });
    },

    async createCategory(data: Prisma.CategoryCreateInput) {
        return prisma.category.create({
            data,
        });
    },

    async updateCategory(id: string, data: Prisma.CategoryUpdateInput) {
        return prisma.category.update({
            where: { id },
            data,
        });
    },

    async deleteCategory(id: string) {
        return prisma.category.delete({
            where: { id },
        });
    },
};

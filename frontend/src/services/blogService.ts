import prisma from "@/lib/prisma";
import type { Prisma } from "@prisma/client";

export const blogService = {
    async getPosts(params?: {
        status?: string;
        limit?: number;
    }) {
        const where: Prisma.BlogPostWhereInput = {};

        if (params?.status) {
            where.status = params.status;
        }

        return prisma.blogPost.findMany({
            where,
            orderBy: { createdAt: "desc" },
            take: params?.limit,
        });
    },

    async getPostBySlug(slug: string) {
        return prisma.blogPost.findUnique({
            where: { slug },
        });
    },

    async createPost(data: Prisma.BlogPostCreateInput) {
        return prisma.blogPost.create({
            data,
        });
    },

    async updatePost(id: string, data: Prisma.BlogPostUpdateInput) {
        return prisma.blogPost.update({
            where: { id },
            data,
        });
    },

    async deletePost(id: string) {
        return prisma.blogPost.delete({
            where: { id },
        });
    },
};

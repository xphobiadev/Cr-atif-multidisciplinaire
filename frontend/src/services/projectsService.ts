import prisma from "@/lib/prisma";
import type { Prisma } from "@prisma/client";

export const projectsService = {
  async getProjects(params?: {
    category?: string;
    isFeatured?: boolean;
    sort?: "latest" | "popular";
    limit?: number;
    search?: string;
  }) {
    const where: Prisma.ProjectWhereInput = {};

    if (params?.category) {
      where.category = {
        name: params.category,
      };
    }

    if (params?.isFeatured !== undefined) {
      where.is_featured = params.isFeatured;
    }

    if (params?.search) {
      where.OR = [
        { title: { contains: params.search, mode: "insensitive" } },
        { description: { contains: params.search, mode: "insensitive" } },
        { tags: { contains: params.search, mode: "insensitive" } },
      ];
    }

    const orderBy: Prisma.ProjectOrderByWithRelationInput =
      params?.sort === "popular"
        ? { order: "desc" } // placeholder if views are not directly on project
        : { createdAt: "desc" };

    return prisma.project.findMany({
      where,
      orderBy,
      take: params?.limit,
      include: {
        category: true,
        images: true,
      },
    });
  },

  async getProjectBySlug(slug: string) {
    return prisma.project.findUnique({
      where: { slug },
      include: {
        category: true,
        images: true,
      },
    });
  },

  async createProject(data: Prisma.ProjectCreateInput) {
    return prisma.project.create({
      data,
    });
  },

  async updateProject(id: string, data: Prisma.ProjectUpdateInput) {
    return prisma.project.update({
      where: { id },
      data,
    });
  },

  async deleteProject(id: string) {
    return prisma.project.delete({
      where: { id },
    });
  },
};

import { Suspense } from "react";
import { prisma } from "@/lib/prisma";
import { generateSEO } from "@/lib/seo";
import { SkeletonGrid } from "@/components/ui/Skeleton";
import type { Metadata } from "next";

export const metadata: Metadata = generateSEO({
    title: "Gallery",
    description: "Browse the creative gallery of Mohamed Bouliani — Branding, Web Design, Photography, and more.",
    path: "/gallery",
});

async function getCategories() {
    return prisma.category.findMany({
        orderBy: { order: "asc" },
        include: {
            _count: { select: { projects: true } },
        },
    });
}

export default async function GalleryPage() {
    const categories = await getCategories();

    return (
        <main className="min-h-screen bg-black pt-32 pb-20">
            <div className="max-w-7xl mx-auto px-6">
                {/* Header */}
                <div className="text-center mb-16">
                    <span className="text-xs uppercase tracking-[0.3em] text-cyan-400 font-medium">
                        Creative Showcase
                    </span>
                    <h1 className="text-5xl md:text-7xl font-bold mt-4 bg-gradient-to-r from-white to-white/60 bg-clip-text text-transparent">
                        Gallery
                    </h1>
                    <p className="text-white/50 text-lg mt-4 max-w-2xl mx-auto">
                        Explore projects across categories
                    </p>
                </div>

                {/* Category Grid */}
                <Suspense fallback={<SkeletonGrid count={4} />}>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {categories.map((cat: any) => (
                            <a
                                key={cat.id}
                                href={`/gallery/${cat.name.toLowerCase().replace(/\s+/g, "-")}`}
                                className="group relative overflow-hidden rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md transition-all duration-500 hover:border-white/20 hover:shadow-xl hover:shadow-cyan-500/5"
                            >
                                <div className="aspect-[4/3] bg-gradient-to-br from-white/10 to-white/5 flex items-center justify-center">
                                    <span className="text-6xl font-bold text-white/10 group-hover:text-white/20 transition-colors duration-500">
                                        {cat.name.charAt(0)}
                                    </span>
                                </div>
                                <div className="p-6">
                                    <h3 className="text-xl font-semibold text-white group-hover:text-cyan-400 transition-colors">
                                        {cat.name}
                                    </h3>
                                    <p className="text-white/50 text-sm mt-1">
                                        {cat._count.projects} project{cat._count.projects !== 1 ? "s" : ""}
                                    </p>
                                </div>
                                <div
                                    className="absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-500"
                                    style={{
                                        background: `radial-gradient(circle at center, var(--color-${cat.color || "cyan"}) 0%, transparent 70%)`,
                                    }}
                                />
                            </a>
                        ))}
                    </div>
                </Suspense>

                {categories.length === 0 && (
                    <div className="text-center py-20 text-white/40">
                        <p className="text-xl">No categories yet</p>
                        <p className="text-sm mt-2">Add categories from the admin panel.</p>
                    </div>
                )}
            </div>
        </main>
    );
}

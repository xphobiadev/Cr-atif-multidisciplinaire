import { prisma } from "@/lib/prisma";
import { generateSEO } from "@/lib/seo";
import type { Metadata } from "next";

export const metadata: Metadata = generateSEO({
    title: "Blog",
    description: "Thoughts, insights, and stories from Mohamed Bouliani.",
    path: "/blog",
});

async function getPosts() {
    return prisma.blogPost.findMany({
        where: { status: "published" },
        orderBy: { createdAt: "desc" },
    });
}

export default async function BlogPage() {
    const posts = await getPosts();

    return (
        <main className="min-h-screen bg-black pt-32 pb-20">
            <div className="max-w-7xl mx-auto px-6">
                {/* Header */}
                <div className="text-center mb-16">
                    <span className="text-xs uppercase tracking-[0.3em] text-cyan-400 font-medium">
                        Thoughts & Insights
                    </span>
                    <h1 className="text-5xl md:text-7xl font-bold mt-4 bg-gradient-to-r from-white to-white/60 bg-clip-text text-transparent">
                        Blog
                    </h1>
                </div>

                {/* Posts Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {posts.map((post: any) => (
                        <a
                            key={post.id}
                            href={`/blog/${post.slug}`}
                            className="group bg-white/5 border border-white/10 rounded-2xl overflow-hidden backdrop-blur-md hover:border-white/20 hover:shadow-xl hover:shadow-cyan-500/5 transition-all duration-300"
                        >
                            {post.image && (
                                <div className="aspect-[16/10] overflow-hidden">
                                    <img
                                        src={post.image}
                                        alt={post.title}
                                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                        loading="lazy"
                                    />
                                </div>
                            )}
                            <div className="p-6">
                                <time className="text-xs text-white/40">
                                    {new Date(post.createdAt).toLocaleDateString("en-US", {
                                        year: "numeric",
                                        month: "long",
                                        day: "numeric",
                                    })}
                                </time>
                                <h2 className="text-xl font-semibold text-white mt-2 group-hover:text-cyan-400 transition-colors">
                                    {post.title}
                                </h2>
                                {post.excerpt && (
                                    <p className="text-white/50 text-sm mt-3 line-clamp-3">
                                        {post.excerpt}
                                    </p>
                                )}
                                <span className="inline-block mt-4 text-cyan-400 text-sm font-medium group-hover:translate-x-1 transition-transform">
                                    Read More →
                                </span>
                            </div>
                        </a>
                    ))}
                </div>

                {posts.length === 0 && (
                    <div className="text-center py-20 text-white/40">
                        <p className="text-xl">No blog posts yet</p>
                        <p className="text-sm mt-2">Check back soon for new content.</p>
                    </div>
                )}
            </div>
        </main>
    );
}

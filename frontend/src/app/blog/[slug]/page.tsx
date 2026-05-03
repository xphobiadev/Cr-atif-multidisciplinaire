import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { generateSEO } from "@/lib/seo";
import type { Metadata } from "next";

interface Props {
    params: { slug: string };
}

async function getPost(slug: string) {
    return prisma.blogPost.findUnique({
        where: { slug },
    });
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const post = await getPost(params.slug);
    if (!post) return {};
    return generateSEO({
        title: post.title,
        description: post.excerpt || post.title,
        path: `/blog/${post.slug}`,
        image: post.image || undefined,
        type: "article",
    });
}

export default async function BlogPostPage({ params }: Props) {
    const post = await getPost(params.slug);
    if (!post) notFound();

    return (
        <main className="min-h-screen bg-black pt-32 pb-20">
            <div className="max-w-3xl mx-auto px-6">
                {/* Back */}
                <a
                    href="/blog"
                    className="text-cyan-400 text-sm hover:underline mb-8 inline-block"
                >
                    ← Back to Blog
                </a>

                {/* Header */}
                <article>
                    <time className="text-xs text-white/40 uppercase tracking-widest">
                        {new Date(post.createdAt).toLocaleDateString("en-US", {
                            year: "numeric",
                            month: "long",
                            day: "numeric",
                        })}
                    </time>
                    <h1 className="text-4xl md:text-5xl font-bold text-white mt-3 mb-6">
                        {post.title}
                    </h1>

                    {post.image && (
                        <div className="rounded-2xl overflow-hidden mb-8 aspect-[2/1]">
                            <img
                                src={post.image}
                                alt={post.title}
                                className="w-full h-full object-cover"
                            />
                        </div>
                    )}

                    {/* Content */}
                    <div className="prose prose-invert prose-lg max-w-none text-white/80 leading-relaxed whitespace-pre-wrap">
                        {post.content}
                    </div>
                </article>
            </div>
        </main>
    );
}

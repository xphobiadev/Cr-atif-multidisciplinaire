import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { generateSEO } from "@/lib/seo";
import type { Metadata } from "next";

interface Props {
    params: Promise<{ slug: string }>;
}

async function getProject(slug: string) {
    return prisma.project.findUnique({
        where: { slug },
        include: {
            category: true,
            images: { orderBy: { order: "asc" } },
        },
    });
}

async function getRelatedProjects(categoryId: string | null, currentId: string) {
    if (!categoryId) return [];
    return prisma.project.findMany({
        where: {
            categoryId,
            id: { not: currentId },
            status: "published",
        },
        take: 3,
        orderBy: { createdAt: "desc" },
    });
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const resolvedParams = await params;
    const project = await getProject(resolvedParams.slug);
    if (!project) return {};
    return generateSEO({
        title: project.title,
        description: project.description || project.subtitle,
        path: `/project/${project.slug}`,
        image: project.image,
    });
}

export default async function ProjectPage({ params }: Props) {
    const resolvedParams = await params;
    const project = await getProject(resolvedParams.slug);
    if (!project) notFound();

    const related = await getRelatedProjects(project.categoryId, project.id);

    // Track view via client-side fetch
    const trackViewScript = `
    fetch('/api/analytics', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ path: '/project/${project.slug}' })
    }).catch(() => {});
  `;

    return (
        <main className="min-h-screen bg-black pt-32 pb-20">
            <script dangerouslySetInnerHTML={{ __html: trackViewScript }} />

            <div className="max-w-6xl mx-auto px-6">
                {/* Back Link */}
                <a
                    href="/gallery"
                    className="text-cyan-400 text-sm hover:underline mb-8 inline-block"
                >
                    ← Back to Gallery
                </a>

                {/* Hero Image */}
                <div className="relative rounded-3xl overflow-hidden mb-12 aspect-[21/9]">
                    <img
                        src={project.image}
                        alt={project.title}
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
                    <div className="absolute bottom-0 left-0 right-0 p-8 md:p-12">
                        {project.category && (
                            <span className="text-xs uppercase tracking-[0.3em] text-cyan-400 font-medium">
                                {project.category.name}
                            </span>
                        )}
                        <h1 className="text-4xl md:text-6xl font-bold text-white mt-2">
                            {project.title}
                        </h1>
                        <p className="text-white/60 text-lg mt-2">{project.subtitle}</p>
                    </div>
                </div>

                {/* Description */}
                {project.description && (
                    <div className="max-w-3xl mx-auto mb-16">
                        <p className="text-white/70 text-lg leading-relaxed">
                            {project.description}
                        </p>
                    </div>
                )}

                {/* Problem / Solution / Result */}
                {(project.problem || project.solution || project.result) && (
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
                        {project.problem && (
                            <div className="bg-white/5 border border-white/10 rounded-2xl p-6 backdrop-blur-md">
                                <h3 className="text-xs uppercase tracking-[0.3em] text-red-400 font-medium mb-3">
                                    The Problem
                                </h3>
                                <p className="text-white/70 leading-relaxed">{project.problem}</p>
                            </div>
                        )}
                        {project.solution && (
                            <div className="bg-white/5 border border-white/10 rounded-2xl p-6 backdrop-blur-md">
                                <h3 className="text-xs uppercase tracking-[0.3em] text-cyan-400 font-medium mb-3">
                                    The Solution
                                </h3>
                                <p className="text-white/70 leading-relaxed">{project.solution}</p>
                            </div>
                        )}
                        {project.result && (
                            <div className="bg-white/5 border border-white/10 rounded-2xl p-6 backdrop-blur-md">
                                <h3 className="text-xs uppercase tracking-[0.3em] text-emerald-400 font-medium mb-3">
                                    The Result
                                </h3>
                                <p className="text-white/70 leading-relaxed">{project.result}</p>
                            </div>
                        )}
                    </div>
                )}

                {/* Image Gallery */}
                {project.images.length > 0 && (
                    <div className="mb-16">
                        <h2 className="text-2xl font-semibold text-white mb-6">Gallery</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {project.images.map((img: any) => (
                                <div
                                    key={img.id}
                                    className="rounded-2xl overflow-hidden aspect-[16/10]"
                                >
                                    <img
                                        src={img.url}
                                        alt={project.title}
                                        className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                                        loading="lazy"
                                    />
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {/* Tools */}
                {project.tools && (
                    <div className="mb-16">
                        <h2 className="text-2xl font-semibold text-white mb-4">Tools Used</h2>
                        <div className="flex flex-wrap gap-3">
                            {project.tools.split(",").map((tool: string) => (
                                <span
                                    key={tool}
                                    className="px-4 py-2 bg-white/5 border border-white/10 rounded-xl text-white/70 text-sm"
                                >
                                    {tool.trim()}
                                </span>
                            ))}
                        </div>
                    </div>
                )}

                {/* Related Projects */}
                {related.length > 0 && (
                    <div>
                        <h2 className="text-2xl font-semibold text-white mb-6">
                            Related Projects
                        </h2>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            {related.map((r: any) => (
                                <a
                                    key={r.id}
                                    href={`/project/${r.slug || r.id}`}
                                    className="group bg-white/5 border border-white/10 rounded-2xl overflow-hidden hover:border-white/20 transition-all duration-300"
                                >
                                    <div className="aspect-[16/10] overflow-hidden">
                                        <img
                                            src={r.image}
                                            alt={r.title}
                                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                            loading="lazy"
                                        />
                                    </div>
                                    <div className="p-4">
                                        <h3 className="text-white font-medium group-hover:text-cyan-400 transition-colors">
                                            {r.title}
                                        </h3>
                                        <p className="text-white/50 text-sm mt-1">{r.subtitle}</p>
                                    </div>
                                </a>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </main>
    );
}

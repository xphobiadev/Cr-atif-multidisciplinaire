"use client";

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useProjects, useCategories } from "@/hooks/useData";
import { SkeletonGrid } from "@/components/ui/Skeleton";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";

export default function GalleryCategoryPage({
    params,
}: {
    params: { category: string };
}) {
    const categorySlug = decodeURIComponent(params.category);
    const { data: projects, loading } = useProjects({ category: categorySlug });
    const { data: categories } = useCategories();

    const [search, setSearch] = useState("");
    const [toolFilter, setToolFilter] = useState("");
    const [yearFilter, setYearFilter] = useState("");
    const [sortBy, setSortBy] = useState<"latest" | "popular">("latest");

    // Extract unique tools and years from projects
    const allTools = useMemo(() => {
        const tools = new Set<string>();
        projects?.forEach((p: { tools?: string }) => {
            p.tools?.split(",").forEach((t: string) => {
                const trimmed = t.trim();
                if (trimmed) tools.add(trimmed);
            });
        });
        return Array.from(tools);
    }, [projects]);

    const allYears = useMemo(() => {
        const years = new Set<string>();
        projects?.forEach((p: { createdAt: string }) => {
            const year = new Date(p.createdAt).getFullYear().toString();
            years.add(year);
        });
        return Array.from(years).sort().reverse();
    }, [projects]);

    // Filter + Sort
    const filteredProjects = useMemo(() => {
        let result = [...(projects || [])];

        if (search) {
            const q = search.toLowerCase();
            result = result.filter(
                (p: { title: string; description?: string; tags?: string }) =>
                    p.title.toLowerCase().includes(q) ||
                    p.description?.toLowerCase().includes(q) ||
                    p.tags?.toLowerCase().includes(q)
            );
        }

        if (toolFilter) {
            result = result.filter((p: { tools?: string }) =>
                p.tools?.toLowerCase().includes(toolFilter.toLowerCase())
            );
        }

        if (yearFilter) {
            result = result.filter(
                (p: { createdAt: string }) =>
                    new Date(p.createdAt).getFullYear().toString() === yearFilter
            );
        }

        if (sortBy === "latest") {
            result.sort(
                (a: { createdAt: string }, b: { createdAt: string }) =>
                    new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
            );
        }

        return result;
    }, [projects, search, toolFilter, yearFilter, sortBy]);

    return (
        <main className="min-h-screen bg-black pt-32 pb-20">
            <div className="max-w-7xl mx-auto px-6">
                {/* Header */}
                <div className="mb-12">
                    <a
                        href="/gallery"
                        className="text-cyan-400 text-sm hover:underline mb-4 inline-block"
                    >
                        ← Back to Gallery
                    </a>
                    <h1 className="text-4xl md:text-6xl font-bold text-white capitalize">
                        {categorySlug.replace(/-/g, " ")}
                    </h1>
                </div>

                {/* Filters Bar */}
                <div className="flex flex-wrap gap-4 mb-10 p-4 bg-white/5 border border-white/10 rounded-2xl backdrop-blur-md">
                    {/* Search */}
                    <input
                        type="text"
                        placeholder="Search projects..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="flex-1 min-w-[200px] px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white placeholder:text-white/30 focus:outline-none focus:border-cyan-500/50 transition-colors"
                    />

                    {/* Tools filter */}
                    <select
                        value={toolFilter}
                        onChange={(e) => setToolFilter(e.target.value)}
                        className="px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-cyan-500/50 appearance-none cursor-pointer"
                    >
                        <option value="">All Tools</option>
                        {allTools.map((tool) => (
                            <option key={tool} value={tool}>
                                {tool}
                            </option>
                        ))}
                    </select>

                    {/* Year filter */}
                    <select
                        value={yearFilter}
                        onChange={(e) => setYearFilter(e.target.value)}
                        className="px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-cyan-500/50 appearance-none cursor-pointer"
                    >
                        <option value="">All Years</option>
                        {allYears.map((year) => (
                            <option key={year} value={year}>
                                {year}
                            </option>
                        ))}
                    </select>

                    {/* Sort */}
                    <div className="flex gap-2">
                        <Button
                            variant={sortBy === "latest" ? "primary" : "ghost"}
                            size="sm"
                            onClick={() => setSortBy("latest")}
                        >
                            Latest
                        </Button>
                        <Button
                            variant={sortBy === "popular" ? "primary" : "ghost"}
                            size="sm"
                            onClick={() => setSortBy("popular")}
                        >
                            Popular
                        </Button>
                    </div>
                </div>

                {/* Projects Grid */}
                {loading ? (
                    <SkeletonGrid count={6} />
                ) : filteredProjects.length === 0 ? (
                    <div className="text-center py-20 text-white/40">
                        <p className="text-xl">No projects found</p>
                        <p className="text-sm mt-2">Try adjusting your filters.</p>
                    </div>
                ) : (
                    <motion.div
                        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
                        layout
                    >
                        <AnimatePresence>
                            {filteredProjects.map(
                                (project: {
                                    id: string;
                                    slug?: string;
                                    title: string;
                                    subtitle: string;
                                    image: string;
                                    tags: string;
                                    tools?: string;
                                }) => (
                                    <motion.a
                                        key={project.id}
                                        href={`/project/${project.slug || project.id}`}
                                        layout
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, scale: 0.95 }}
                                        transition={{ duration: 0.3 }}
                                    >
                                        <Card variant="project" className="group cursor-pointer h-full">
                                            <div className="relative overflow-hidden aspect-[16/10]">
                                                <img
                                                    src={project.image}
                                                    alt={project.title}
                                                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                                                    loading="lazy"
                                                />
                                                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                                            </div>
                                            <div className="p-5">
                                                <p className="text-xs uppercase tracking-widest text-cyan-400 font-medium mb-1">
                                                    {project.subtitle}
                                                </p>
                                                <h3 className="text-lg font-semibold text-white group-hover:text-cyan-400 transition-colors">
                                                    {project.title}
                                                </h3>
                                                <div className="flex flex-wrap gap-2 mt-3">
                                                    {project.tags
                                                        ?.split(",")
                                                        .slice(0, 3)
                                                        .map((tag: string) => (
                                                            <span
                                                                key={tag}
                                                                className="px-2.5 py-1 text-xs bg-white/10 rounded-full text-white/60"
                                                            >
                                                                {tag.trim()}
                                                            </span>
                                                        ))}
                                                </div>
                                            </div>
                                        </Card>
                                    </motion.a>
                                )
                            )}
                        </AnimatePresence>
                    </motion.div>
                )}
            </div>
        </main>
    );
}

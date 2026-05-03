"use client";
import { useState } from "react";
import { addProject, updateProject, deleteProject } from "@/app/actions";
import { ImageUploader } from "@/components/admin/ImageUploader";
import { MultiImageUploader } from "@/components/admin/MultiImageUploader";
import { useRouter } from "next/navigation";

export default function ProjectsTab({ projectsData, categoriesData = [] }: { projectsData: any[], categoriesData?: any[] }) {
    const [projects, setProjects] = useState(projectsData);
    const [editingProject, setEditingProject] = useState<any>(null);
    const [imageUrl, setImageUrl] = useState("");
    const [galleryUrls, setGalleryUrls] = useState<string[]>([]);
    const router = useRouter();

    const handleSubmit = async (formData: FormData) => {
        if (editingProject) {
            formData.append("imageUrl", imageUrl || editingProject.image);
            formData.append("galleryUrls", JSON.stringify(galleryUrls));
            await updateProject(editingProject.id, formData);
            setEditingProject(null);
        } else {
            formData.append("imageUrl", imageUrl);
            formData.append("galleryUrls", JSON.stringify(galleryUrls));
            await addProject(formData);
        }
        router.refresh();
        setImageUrl("");
        setGalleryUrls([]);
    };

    return (
        <div className="space-y-8 animate-fade-in">
            <div className="admin-card">
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-xl font-semibold flex items-center gap-2">
                        <i className={`fa-solid ${editingProject ? 'fa-pen text-[var(--accent)]' : 'fa-plus text-[var(--accent)]'}`}></i>
                        {editingProject ? "Edit Project" : "Add Project"}
                    </h2>
                    {editingProject && (
                        <button onClick={() => { setEditingProject(null); setImageUrl(""); setGalleryUrls([]); }} className="text-sm text-gray-400 hover:text-white">Cancel</button>
                    )}
                </div>
                <form action={handleSubmit} className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                        <div className="input-group">
                            <label>Title</label>
                            <input name="title" required className="admin-input" defaultValue={editingProject?.title || ""} placeholder="Project name" />
                        </div>
                        <div className="input-group">
                            <label>Subtitle</label>
                            <input name="subtitle" required className="admin-input" defaultValue={editingProject?.subtitle || ""} placeholder="Ex: E-commerce Platform" />
                        </div>
                        <div className="input-group">
                            <label>Category</label>
                            <select name="categoryId" className="admin-input" defaultValue={editingProject?.categoryId || ""} required>
                                <option value="">Select a category</option>
                                {categoriesData.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                            </select>
                        </div>
                        <div className="input-group">
                            <label>Tags (comma separated)</label>
                            <input name="tags" required className="admin-input" defaultValue={editingProject?.tags || ""} placeholder="Ex: React, Next.js, UI/UX" />
                        </div>
                        <div className="input-group">
                            <label>Tools Used (comma separated)</label>
                            <input name="tools" className="admin-input" defaultValue={editingProject?.tools || ""} placeholder="Ex: Figma, Vercel, Supabase" />
                        </div>
                    </div>
                    <div className="space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                            <div className="input-group">
                                <label>Status</label>
                                <select name="status" className="admin-input" defaultValue={editingProject?.status || "draft"}>
                                    <option value="draft">Draft</option>
                                    <option value="published">Published</option>
                                </select>
                            </div>
                            <div className="input-group">
                                <label>Brand Color</label>
                                <select name="color" className="admin-input" defaultValue={editingProject?.color || "cyan"}>
                                    <option value="cyan">Cyan</option>
                                    <option value="violet">Violet</option>
                                    <option value="pink">Pink</option>
                                    <option value="amber">Amber</option>
                                    <option value="emerald">Emerald</option>
                                </select>
                            </div>
                        </div>
                        <div className="flex gap-4 mb-2">
                            <label className="flex items-center gap-2 text-sm text-gray-300">
                                <input type="checkbox" name="featured" value="true" defaultChecked={editingProject?.featured} className="rounded bg-white/10" />
                                Highlight in Hero?
                            </label>
                            <label className="flex items-center gap-2 text-sm text-gray-300">
                                <input type="checkbox" name="is_featured" value="true" defaultChecked={editingProject?.is_featured} className="rounded bg-white/10" />
                                Featured Project?
                            </label>
                        </div>
                        <div className="input-group">
                            <label>Description</label>
                            <textarea name="description" rows={3} className="admin-input resize-none" defaultValue={editingProject?.description || ""} />
                        </div>
                        <div className="input-group">
                            <label>The Problem</label>
                            <textarea name="problem" rows={2} className="admin-input resize-none" defaultValue={editingProject?.problem || ""} />
                        </div>
                        <div className="input-group">
                            <label>The Solution</label>
                            <textarea name="solution" rows={2} className="admin-input resize-none" defaultValue={editingProject?.solution || ""} />
                        </div>
                        <div className="input-group">
                            <label>The Result</label>
                            <textarea name="result" rows={2} className="admin-input resize-none" defaultValue={editingProject?.result || ""} />
                        </div>
                    </div>
                    <div className="md:col-span-2 space-y-4">
                        <div className="input-group">
                            <label>Cover Image</label>
                            <div className="border border-white/10 rounded-xl p-4 bg-white/5">
                                <ImageUploader onUpload={setImageUrl} currentValue={imageUrl || editingProject?.image || ""} />
                            </div>
                        </div>
                        <div className="input-group">
                            <label>Gallery Images (Optional)</label>
                            <div className="border border-white/10 rounded-xl p-4 bg-white/5">
                                <MultiImageUploader urls={galleryUrls} onChange={setGalleryUrls} />
                            </div>
                        </div>
                        <button type="submit" className="admin-btn-primary w-full mt-2">
                            {editingProject ? "Save Changes" : "Create Project"}
                        </button>
                    </div>
                </form>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {projects.map(proj => {
                    const statusClass = proj.status === 'published' ? 'text-emerald-400 bg-emerald-400/10' : 'text-amber-400 bg-amber-400/10';
                    return (
                        <div key={proj.id} className="admin-card !p-0 group relative overflow-hidden flex flex-col">
                            <div className="relative h-48 overflow-hidden bg-white/5">
                                <img src={proj.image} alt={proj.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
                                <span className={`absolute top-4 left-4 ${statusClass} text-[10px] font-bold px-2 py-1 rounded border border-current uppercase tracking-widest backdrop-blur-md`}>{proj.status}</span>
                            </div>
                            <div className="p-5 flex-1 flex flex-col">
                                <h3 className="text-lg font-bold truncate mb-1 text-white group-hover:text-[var(--accent)] transition-colors">{proj.title}</h3>
                                <p className="text-gray-400 text-sm truncate mb-4">{proj.subtitle}</p>
                            </div>
                            <div className="absolute top-4 right-4 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-2 group-hover:translate-x-0">
                                <button onClick={() => { setEditingProject(proj); setImageUrl(""); setGalleryUrls(proj.images?.map((img: any) => img.url) || []); document.getElementById("admin-scroll-container")?.scrollTo({ top: 0, behavior: "smooth" }); }} className="w-8 h-8 rounded-lg bg-[rgba(201,169,110,0.1)] text-[var(--accent)] hover:bg-[var(--accent)] hover:text-white flex items-center justify-center backdrop-blur-md transition-colors shadow-lg">
                                    <i className="fa-solid fa-pen text-sm"></i>
                                </button>
                                <button onClick={async () => { await deleteProject(proj.id); setProjects(prev => prev.filter(p => p.id !== proj.id)); }} className="w-8 h-8 rounded-lg bg-red-500/20 text-red-400 hover:bg-red-500 hover:text-white flex items-center justify-center backdrop-blur-md transition-colors shadow-lg">
                                    <i className="fa-solid fa-trash-alt text-sm"></i>
                                </button>
                            </div>
                        </div>
                    )
                })}
            </div>
        </div>
    );
}

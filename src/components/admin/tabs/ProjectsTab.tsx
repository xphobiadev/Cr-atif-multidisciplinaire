"use client";
import { useState } from "react";
import { addProject, updateProject, deleteProject } from "@/app/actions";
import { ImageUploader } from "@/components/admin/ImageUploader";
import { useRouter } from "next/navigation";

export default function ProjectsTab({ projectsData, categoriesData = [] }: { projectsData: any[], categoriesData?: any[] }) {
    const [projects, setProjects] = useState(projectsData);
    const [editingProject, setEditingProject] = useState<any>(null);
    const [imageUrl, setImageUrl] = useState("");
    const router = useRouter();

    const handleSubmit = async (formData: FormData) => {
        if (editingProject) {
            formData.append("imageUrl", imageUrl || editingProject.image);
            await updateProject(editingProject.id, formData);
            // Quick local state update for snappy UI
            setProjects(prev => prev.map(p => p.id === editingProject.id ? {
                ...p,
                title: formData.get("title"), category: formData.get("category"),
                subtitle: formData.get("subtitle"), tags: formData.get("tags"),
                description: formData.get("description"), color: formData.get("color"),
                image: imageUrl || editingProject.image
            } : p));
            setEditingProject(null);
        } else {
            formData.append("imageUrl", imageUrl);
            await addProject(formData);
            router.refresh();
        }
        setImageUrl("");
    };

    return (
        <div className="space-y-8 animate-fade-in">
            <div className="admin-card">
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-xl font-semibold flex items-center gap-2">
                        <i className={`fa-solid ${editingProject ? 'fa-pen text-[var(--accent)]' : 'fa-plus text-[var(--accent)]'}`}></i>
                        {editingProject ? "Modifier le Projet" : "Ajouter un Projet"}
                    </h2>
                    {editingProject && (
                        <button onClick={() => { setEditingProject(null); setImageUrl(""); }} className="text-sm text-gray-400 hover:text-white">Annuler</button>
                    )}
                </div>
                <form action={handleSubmit} className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                        <div className="input-group">
                            <label>Titre</label>
                            <input name="title" required className="admin-input" defaultValue={editingProject?.title || ""} placeholder="Nom du projet" />
                        </div>
                        <div className="input-group">
                            <label>Sous-titre</label>
                            <input name="subtitle" required className="admin-input" defaultValue={editingProject?.subtitle || ""} placeholder="Ex: Marque de Bijoux" />
                        </div>
                        <div className="input-group">
                            <label>Catégorie (Texte libre)</label>
                            <input list="project-categories" name="category" required className="admin-input" defaultValue={editingProject?.category || ""} placeholder="ex: Branding, Design, Motion..." />
                            <datalist id="project-categories">
                                {categoriesData.map(c => <option key={c.id} value={c.name} />)}
                            </datalist>
                        </div>
                        <div className="input-group">
                            <label>Tags (séparés par virgules)</label>
                            <input name="tags" required className="admin-input" defaultValue={editingProject?.tags || ""} placeholder="Ex: Logo, Figma, Web" />
                        </div>
                    </div>
                    <div className="space-y-4">
                        <div className="input-group">
                            <label>Description</label>
                            <textarea name="description" rows={4} className="admin-input resize-none" defaultValue={editingProject?.description || ""} placeholder="Description détaillée..." />
                        </div>
                        <div className="input-group">
                            <label>Couleur dominante</label>
                            <select name="color" className="admin-input" defaultValue={editingProject?.color || "cyan"} key={"c" + (editingProject?.color || "cyan")}>
                                <option value="cyan">Cyan</option>
                                <option value="violet">Violet</option>
                                <option value="pink">Pink</option>
                                <option value="amber">Amber</option>
                                <option value="emerald">Emerald</option>
                            </select>
                        </div>
                        <div className="input-group">
                            <label>Image du projet</label>
                            <div className="border border-white/10 rounded-xl p-2 bg-white/5">
                                <ImageUploader onUpload={setImageUrl} currentValue={imageUrl || editingProject?.image || ""} />
                            </div>
                        </div>
                    </div>
                    <button type="submit" className="admin-btn-primary md:col-span-2 mt-2">
                        {editingProject ? "Enregistrer les modifications" : "Ajouter le projet"}
                    </button>
                </form>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {projects.map(proj => {
                    const getColorClasses = (color: string) => {
                        const map: Record<string, string> = {
                            cyan: "bg-[#8A9BA8]/20 text-[#8A9BA8] border-[#8A9BA8]/30",
                            violet: "bg-[#D4AF37]/20 text-[#D4AF37] border-[#D4AF37]/30",
                            pink: "bg-[#E0BFB8]/20 text-[#E0BFB8] border-[#E0BFB8]/30",
                            amber: "bg-[#E2C39B]/20 text-[#E2C39B] border-[#E2C39B]/30",
                            emerald: "bg-[#7BA68C]/20 text-[#7BA68C] border-[#7BA68C]/30",
                        };
                        return map[color] || map.cyan;
                    };

                    return (
                        <div key={proj.id} className="admin-card !p-0 group relative overflow-hidden flex flex-col">
                            <div className="relative h-48 overflow-hidden bg-white/5">
                                <img src={proj.image} alt={proj.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
                                <span className={`absolute top-4 left-4 ${getColorClasses(proj.color)} text-[10px] font-bold px-2 py-1 rounded border uppercase tracking-widest backdrop-blur-md`}>{proj.category}</span>
                            </div>
                            <div className="p-5 flex-1 flex flex-col">
                                <h3 className="text-lg font-bold truncate mb-1 text-white group-hover:text-[var(--accent)] transition-colors">{proj.title}</h3>
                                <p className="text-gray-400 text-sm truncate mb-4">{proj.subtitle}</p>
                                <div className="flex flex-wrap gap-1.5 mt-auto">
                                    {proj.tags.split(',').slice(0, 3).map((tag: string, i: number) => <span key={i} className="text-xs bg-white/5 px-2 py-1 rounded text-gray-300">{tag.trim()}</span>)}
                                    {proj.tags.split(',').length > 3 && <span className="text-xs bg-white/5 px-2 py-1 rounded text-gray-500">+{proj.tags.split(',').length - 3}</span>}
                                </div>
                            </div>
                            <div className="absolute top-4 right-4 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-2 group-hover:translate-x-0">
                                <button onClick={() => { setEditingProject(proj); setImageUrl(""); document.getElementById("admin-scroll-container")?.scrollTo({ top: 0, behavior: "smooth" }); }} className="w-8 h-8 rounded-lg bg-[rgba(201,169,110,0.1)] text-[var(--accent)] hover:bg-[var(--accent)] hover:text-white flex items-center justify-center backdrop-blur-md transition-colors shadow-lg">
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


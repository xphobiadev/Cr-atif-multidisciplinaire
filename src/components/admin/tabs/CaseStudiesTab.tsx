"use client";
import { useState } from "react";
import { addCaseStudy, updateCaseStudy, deleteCaseStudy } from "@/app/actions";
import { ImageUploader } from "@/components/admin/ImageUploader";
import { useRouter } from "next/navigation";

interface CaseStudy { id: string; title: string; category: string; tags: string; image: string; color: string; problem: string; solution: string; result: string; order: number; active: boolean; createdAt: Date; }

export default function CaseStudiesTab({ caseStudiesData, categoriesData = [] }: { caseStudiesData: CaseStudy[], categoriesData?: any[] }) {
    const [cases, setCases] = useState(caseStudiesData);
    const [editingCase, setEditingCase] = useState<CaseStudy | null>(null);
    const [imageUrl, setImageUrl] = useState("");
    const router = useRouter();

    const handleSubmit = async (formData: FormData) => {
        const data = {
            title: formData.get("title") as string,
            category: formData.get("category") as string,
            tags: formData.get("tags") as string,
            image: imageUrl || (formData.get("image") as string) || (editingCase?.image || ""),
            color: formData.get("color") as string || "cyan",
            problem: formData.get("problem") as string,
            solution: formData.get("solution") as string,
            result: formData.get("result") as string,
        };

        if (editingCase) {
            await updateCaseStudy(editingCase.id, data);
            setCases(prev => prev.map(c => c.id === editingCase.id ? { ...c, ...data } : c));
            setEditingCase(null);
        } else {
            if (!data.image) return alert("Une image est requise !");
            await addCaseStudy(data);
            router.refresh();
        }
        setImageUrl("");
    };

    return (
        <div className="animate-fade-in">
            <div className="admin-card mb-8">
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-xl font-semibold flex items-center gap-2">
                        <i className={`fa-solid ${editingCase ? 'fa-pen text-[#00D4FF]' : 'fa-plus text-[var(--accent)]'}`}></i>
                        {editingCase ? "Modifier le Case Study" : "Ajouter un Case Study"}
                    </h2>
                    {editingCase && (
                        <button onClick={() => { setEditingCase(null); setImageUrl(""); }} className="text-sm text-gray-400 hover:text-white">Annuler</button>
                    )}
                </div>
                <form action={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-4">
                            <div className="input-group">
                                <label>Titre</label>
                                <input name="title" required className="admin-input" defaultValue={editingCase?.title || ""} placeholder="Titre du case study" />
                            </div>
                            <div className="input-group">
                                <label>Catégorie (Texte libre)</label>
                                <input list="case-categories" name="category" required className="admin-input" defaultValue={editingCase?.category || ""} placeholder="Catégorie (ex: branding design)" />
                                <datalist id="case-categories">
                                    {categoriesData.map(c => <option key={c.id} value={c.name} />)}
                                </datalist>
                            </div>
                            <div className="input-group">
                                <label>Tags</label>
                                <input name="tags" required className="admin-input" defaultValue={editingCase?.tags || ""} placeholder="Tags (séparés par virgules)" />
                            </div>
                            <div className="input-group">
                                <label>Couleur</label>
                                <select name="color" className="admin-input" defaultValue={editingCase?.color || "cyan"} key={"c" + (editingCase?.color || "cyan")}>
                                    <option value="cyan">Cyan</option><option value="violet">Violet</option>
                                    <option value="pink">Pink</option><option value="amber">Amber</option>
                                    <option value="emerald">Emerald</option>
                                </select>
                            </div>
                        </div>
                        <div className="space-y-4">
                            <div className="input-group">
                                <label>Problème</label>
                                <textarea name="problem" required className="admin-input resize-none" rows={2} defaultValue={editingCase?.problem || ""} placeholder="Problème..." />
                            </div>
                            <div className="input-group">
                                <label>Solution</label>
                                <textarea name="solution" required className="admin-input resize-none" rows={2} defaultValue={editingCase?.solution || ""} placeholder="Solution..." />
                            </div>
                            <div className="input-group">
                                <label>Résultat</label>
                                <textarea name="result" required className="admin-input resize-none" rows={2} defaultValue={editingCase?.result || ""} placeholder="Résultat..." />
                            </div>
                            <div className="input-group">
                                <label>Image Uploader</label>
                                <div className="border border-white/10 rounded-xl p-2 bg-white/5">
                                    <ImageUploader onUpload={setImageUrl} currentValue={imageUrl || editingCase?.image || ""} />
                                    <input type="hidden" name="image" value={imageUrl || editingCase?.image || ""} />
                                </div>
                            </div>
                        </div>
                    </div>
                    <button type="submit" className="admin-btn-primary">
                        {editingCase ? "Enregistrer les modifications" : "Ajouter le Case Study"}
                    </button>
                </form>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {cases.map(cs => {
                    const getColorClasses = (color: string) => {
                        const map: Record<string, string> = {
                            cyan: "bg-cyan-500/20 text-cyan-400 border-cyan-500/30",
                            violet: "bg-violet-500/20 text-violet-400 border-violet-500/30",
                            pink: "bg-pink-500/20 text-pink-400 border-pink-500/30",
                            amber: "bg-amber-500/20 text-amber-400 border-amber-500/30",
                            emerald: "bg-emerald-500/20 text-emerald-400 border-emerald-500/30",
                        };
                        return map[color] || map.cyan;
                    };

                    return (
                        <div key={cs.id} className="admin-card !p-0 relative group flex flex-col h-full overflow-hidden">
                            <div className="h-48 overflow-hidden bg-neutral-800 relative">
                                <img src={cs.image} alt={cs.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
                                <span className={`absolute top-4 left-4 ${getColorClasses(cs.color)} text-[10px] font-bold px-2 py-1 rounded border uppercase tracking-widest backdrop-blur-md`}>{cs.category}</span>
                            </div>
                            <div className="p-5 flex flex-col flex-1">
                                <h3 className="text-lg font-bold mb-3">{cs.title}</h3>
                                <div className="space-y-2 mb-4 grow">
                                    <p className="text-xs text-gray-400 line-clamp-2"><strong className="text-white">Prob:</strong> {cs.problem}</p>
                                    <p className="text-xs text-gray-400 line-clamp-2"><strong className="text-white">Sol:</strong> {cs.solution}</p>
                                    <p className="text-xs text-gray-400 line-clamp-2"><strong className="text-white">Rés:</strong> {cs.result}</p>
                                </div>
                                <div className="pt-4 border-t border-white/5 flex flex-wrap gap-1 mt-auto">
                                    {cs.tags.split(',').map((t, i) => <span key={i} className="text-[10px] bg-white/5 px-2 py-1 rounded text-gray-400">{t.trim()}</span>)}
                                </div>
                            </div>

                            <div className="absolute top-4 right-4 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-2 group-hover:translate-x-0">
                                <button onClick={() => { setEditingCase(cs); setImageUrl(""); document.getElementById("admin-scroll-container")?.scrollTo({ top: 0, behavior: "smooth" }); }} className="w-8 h-8 rounded-lg bg-[rgba(201,169,110,0.1)] text-[#00D4FF] hover:bg-[var(--accent)] hover:text-white flex items-center justify-center backdrop-blur-md transition-colors shadow-lg">
                                    <i className="fa-solid fa-pen text-sm"></i>
                                </button>
                                <button onClick={async () => { await deleteCaseStudy(cs.id); setCases(prev => prev.filter(c => c.id !== cs.id)); }} className="w-8 h-8 rounded-lg bg-red-500/20 text-red-400 hover:bg-red-500 hover:text-white flex items-center justify-center backdrop-blur-md transition-colors shadow-lg">
                                    <i className="fa-solid fa-trash-alt text-sm"></i>
                                </button>
                            </div>
                        </div>
                    );
                })}
                {cases.length === 0 && <div className="col-span-full text-center py-16 text-gray-500 border-2 border-dashed border-white/10 rounded-2xl">Aucun case study</div>}
            </div>
        </div>
    );
}


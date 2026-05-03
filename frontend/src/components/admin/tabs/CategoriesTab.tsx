"use client";
import { useState, useEffect } from "react";
import { addCategory, updateCategory, deleteCategory } from "@/app/actions";
import { useRouter } from "next/navigation";

export default function CategoriesTab({ categoriesData }: { categoriesData: any[] }) {
    const [categories, setCategories] = useState<any[]>(categoriesData || []);
    const [editingCategory, setEditingCategory] = useState<any>(null);
    const router = useRouter();

    // Sync state when categoriesData prop changes
    useEffect(() => {
        if (categoriesData) {
            setCategories(categoriesData);
        }
    }, [categoriesData]);

    const handleSubmit = async (formData: FormData) => {
        if (editingCategory) {
            await updateCategory(editingCategory.id, {
                name: formData.get("name") as string,
                color: formData.get("color") as string,
            });
            router.refresh();
        } else {
            await addCategory({
                name: formData.get("name") as string,
                color: formData.get("color") as string,
            });
            router.refresh();
        }
    };

    const getColorClasses = (color: string) => {
        const map: Record<string, string> = {
            cyan: "bg-[#8A9BA8]/20 text-[#8A9BA8] border-[#8A9BA8]/30",
            violet: "bg-[#D4AF37]/20 text-[#D4AF37] border-[#D4AF37]/30",
            pink: "bg-[#E0BFB8]/20 text-[#E0BFB8] border-[#E0BFB8]/30",
            amber: "bg-[#E2C39B]/20 text-[#E2C39B] border-[#E2C39B]/30",
            emerald: "bg-[#7BA68C]/20 text-[#7BA68C] border-[#7BA68C]/30",
            rose: "bg-[#B58C84]/20 text-[#B58C84] border-[#B58C84]/30",
        };
        return map[color] || map.cyan;
    };

    return (
        <div className="space-y-8 animate-fade-in">
            <div className="admin-card">
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-xl font-semibold flex items-center gap-2">
                        <i className={`fa-solid ${editingCategory ? 'fa-pen text-[var(--accent)]' : 'fa-plus text-[var(--accent)]'}`}></i>
                        {editingCategory ? "Modifier la Catégorie" : "Ajouter une Catégorie"}
                    </h2>
                    {editingCategory && (
                        <button onClick={() => setEditingCategory(null)} className="text-sm text-gray-400 hover:text-white">Annuler</button>
                    )}
                </div>
                <form action={handleSubmit} className="grid md:grid-cols-2 gap-6">
                    <div className="input-group">
                        <label>Nom de la Catégorie</label>
                        <input name="name" required className="admin-input" defaultValue={editingCategory?.name || ""} placeholder="Ex: Branding, Motion Design" />
                    </div>
                    <div className="input-group">
                        <label>Couleur d'affichage</label>
                        <select name="color" className="admin-input" defaultValue={editingCategory?.color || "cyan"} key={"c" + (editingCategory?.color || "cyan")}>
                            <option value="cyan">Cyan</option>
                            <option value="violet">Violet</option>
                            <option value="pink">Pink</option>
                            <option value="amber">Amber</option>
                            <option value="emerald">Emerald</option>
                            <option value="rose">Rose</option>
                        </select>
                    </div>
                    <button type="submit" className="admin-btn-primary md:col-span-2 mt-2 py-3 border-none flex justify-center text-center">
                        {editingCategory ? "Enregistrer les modifications" : "Ajouter la catégorie"}
                    </button>
                </form>
            </div>

            {/* Debug info - remove after fixing */}
            <div className="text-sm text-gray-500 mb-2">
                Total catégories: {categories.length} | Données reçues: {categoriesData?.length || 0}
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                {categories.map(cat => (
                    <div key={cat.id} className="admin-card p-6 flex flex-col gap-4 group hover:border-[var(--accent)] transition-all">
                        <div className="flex items-center justify-between">
                            <span className={`px-4 py-2 font-bold text-xs rounded-lg border uppercase tracking-widest ${getColorClasses(cat.color)}`}>
                                {cat.name}
                            </span>
                            <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                <button onClick={() => setEditingCategory(cat)} className="w-8 h-8 rounded-lg bg-[rgba(201,169,110,0.1)] text-[var(--accent)] hover:bg-[var(--accent)] hover:text-white flex items-center justify-center transition-colors">
                                    <i className="fa-solid fa-pen text-sm"></i>
                                </button>
                                <button onClick={async () => { await deleteCategory(cat.id); setCategories(prev => prev.filter(c => c.id !== cat.id)); }} className="w-8 h-8 rounded-lg bg-red-500/20 text-red-400 hover:bg-red-500 hover:text-white flex items-center justify-center transition-colors">
                                    <i className="fa-solid fa-trash-alt text-sm"></i>
                                </button>
                            </div>
                        </div>
                        {cat.subcategories && cat.subcategories.length > 0 && (
                            <div className="flex flex-wrap gap-2 mt-2">
                                {cat.subcategories.map((sub: any) => (
                                    <span key={sub.id} className="text-[11px] px-2 py-1 bg-white/5 border border-white/10 rounded-md text-gray-400">
                                        {sub.name}
                                    </span>
                                ))}
                            </div>
                        )}
                    </div>
                ))}
                {categories.length === 0 && <div className="col-span-full py-12 text-center text-gray-500 border-2 border-dashed border-white/10 rounded-2xl bg-white/5">Aucune catégorie existante.</div>}
            </div>
        </div>
    );
}


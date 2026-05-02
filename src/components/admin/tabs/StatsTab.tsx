"use client";
import { useState } from "react";
import { addStat, updateStat, deleteStat } from "@/app/actions";
import { useRouter } from "next/navigation";

export default function StatsTab({ statsData }: { statsData: any[] }) {
    const [stats, setStats] = useState(statsData);
    const [editingStat, setEditingStat] = useState<any>(null);
    const router = useRouter();

    const handleSubmit = async (formData: FormData) => {
        const data = {
            label: formData.get("label") as string,
            value: formData.get("value") as string,
            suffix: formData.get("suffix") as string,
            icon: formData.get("icon") as string
        };
        if (editingStat) {
            await updateStat(editingStat.id, data);
            setStats(prev => prev.map(s => s.id === editingStat.id ? { ...s, ...data } : s));
            setEditingStat(null);
        } else {
            await addStat(data);
            router.refresh();
        }
    };

    return (
        <div className="animate-fade-in">
            <div className="admin-card mb-8">
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-xl font-semibold flex items-center gap-2">
                        <i className={`fa-solid ${editingStat ? 'fa-pen text-[#00D4FF]' : 'fa-plus text-[var(--accent)]'}`}></i>
                        {editingStat ? "Modifier la Statistique" : "Nouvelle Statistique"}
                    </h2>
                    {editingStat && (
                        <button onClick={() => setEditingStat(null)} className="text-sm text-gray-400 hover:text-white">Annuler</button>
                    )}
                </div>
                <form action={handleSubmit} className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <div className="input-group">
                        <label>Label</label>
                        <input name="label" required className="admin-input" defaultValue={editingStat?.label || ""} placeholder="Projets" />
                    </div>
                    <div className="input-group">
                        <label>Valeur</label>
                        <input name="value" required className="admin-input" defaultValue={editingStat?.value || ""} placeholder="150" />
                    </div>
                    <div className="input-group">
                        <label>Suffixe</label>
                        <input name="suffix" className="admin-input" defaultValue={editingStat?.suffix || ""} placeholder="+" />
                    </div>
                    <button type="submit" className="admin-btn-primary self-end">
                        {editingStat ? "Enregistrer" : "Ajouter"}
                    </button>
                </form>
            </div>

            <div className="grid md:grid-cols-4 gap-6">
                {stats.map(s => (
                    <div key={s.id} className="admin-card group flex flex-col items-center justify-center text-center py-8 relative">
                        <h3 className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-br from-white to-gray-500">
                            {s.value}<span className="text-[var(--accent)]">{s.suffix}</span>
                        </h3>
                        <p className="text-sm text-gray-500 uppercase tracking-widest mt-2">{s.label}</p>

                        <div className="absolute top-2 right-2 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-all duration-300">
                            <button onClick={() => { setEditingStat(s); document.getElementById("admin-scroll-container")?.scrollTo({ top: 0, behavior: "smooth" }); }} className="w-8 h-8 rounded-full bg-[rgba(201,169,110,0.1)] text-[#00D4FF] hover:bg-[var(--accent)] hover:text-white flex items-center justify-center transition-colors">
                                <i className="fa-solid fa-pen text-xs"></i>
                            </button>
                            <button onClick={async () => { await deleteStat(s.id); setStats(prev => prev.filter(i => i.id !== s.id)); }} className="w-8 h-8 rounded-full bg-red-500/20 text-red-400 hover:bg-red-500 hover:text-white flex items-center justify-center transition-colors">
                                <i className="fa-solid fa-trash-alt text-xs"></i>
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}


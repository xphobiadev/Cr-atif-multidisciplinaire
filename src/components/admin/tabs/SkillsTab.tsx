"use client";
import { useState } from "react";
import { addSkill, updateSkill, deleteSkill, toggleSkillActive } from "@/app/actions";
import { useRouter } from "next/navigation";

interface Skill { id: string; name: string; level: number; order: number; active: boolean; createdAt: Date; }

export default function SkillsTab({ skillsData }: { skillsData: Skill[] }) {
    const [skills, setSkills] = useState(skillsData);
    const [editingSkill, setEditingSkill] = useState<Skill | null>(null);
    const router = useRouter();

    const handleSubmit = async (formData: FormData) => {
        const data = {
            name: formData.get("name") as string,
            level: parseInt(formData.get("level") as string) || 50
        };
        if (editingSkill) {
            await updateSkill(editingSkill.id, data);
            setSkills(prev => prev.map(s => s.id === editingSkill.id ? { ...s, ...data } : s));
            setEditingSkill(null);
        } else {
            await addSkill(data);
            router.refresh();
        }
    };

    return (
        <div className="animate-fade-in">
            <div className="admin-card mb-8">
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-xl font-semibold flex items-center gap-2">
                        <i className={`fa-solid ${editingSkill ? 'fa-pen text-[#00D4FF]' : 'fa-plus text-[var(--accent)]'}`}></i>
                        {editingSkill ? "Modifier la Compétence" : "Ajouter une Compétence"}
                    </h2>
                    {editingSkill && (
                        <button onClick={() => setEditingSkill(null)} className="text-sm text-gray-400 hover:text-white">Annuler</button>
                    )}
                </div>
                <form action={handleSubmit} className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <div className="input-group md:col-span-2">
                        <label>Nom de la compétence</label>
                        <input name="name" required className="admin-input" defaultValue={editingSkill?.name || ""} placeholder="Ex: Adobe Premiere, React, etc." />
                    </div>
                    <div className="input-group">
                        <label>Niveau (0-100)</label>
                        <input name="level" type="number" min="0" max="100" className="admin-input" defaultValue={editingSkill?.level || 50} placeholder="75" />
                    </div>
                    <button type="submit" className="admin-btn-primary self-end">
                        {editingSkill ? "Enregistrer" : "Ajouter"}
                    </button>
                </form>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
                {skills.map(skill => (
                    <div key={skill.id} className={`admin-card !p-4 flex items-center gap-4 group transition-all ${!skill.active ? 'opacity-50 grayscale' : ''}`}>
                        <div className="flex-1">
                            <div className="flex justify-between mb-2">
                                <span className="font-semibold text-white">{skill.name}</span>
                                <span className="text-[var(--accent)] mono text-sm font-bold">{skill.level}%</span>
                            </div>
                            <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                                <div className="h-full bg-gradient-to-r from-[var(--accent)] to-[#00D4FF] rounded-full" style={{ width: `${skill.level}%` }} />
                            </div>
                        </div>

                        <div className="flex items-center gap-2">
                            <button onClick={async () => { await toggleSkillActive(skill.id); setSkills(prev => prev.map(s => s.id === skill.id ? { ...s, active: !s.active } : s)); }} className={`text-[10px] uppercase font-bold tracking-wider px-2 py-1 rounded transition-colors ${skill.active ? 'bg-green-500/10 text-green-400 hover:bg-green-500/20' : 'bg-gray-500/10 text-gray-400 hover:bg-gray-500/20'}`}>
                                {skill.active ? 'Actif' : 'Caché'}
                            </button>

                            <div className="opacity-0 group-hover:opacity-100 transition-opacity flex gap-1">
                                <button onClick={() => { setEditingSkill(skill); document.getElementById("admin-scroll-container")?.scrollTo({ top: 0, behavior: "smooth" }); }} className="w-7 h-7 rounded-lg bg-[rgba(201,169,110,0.1)] text-[#00D4FF] hover:bg-[var(--accent)] hover:text-white flex items-center justify-center transition-colors">
                                    <i className="fa-solid fa-pen text-[10px]"></i>
                                </button>
                                <button onClick={async () => { await deleteSkill(skill.id); setSkills(prev => prev.filter(s => s.id !== skill.id)); }} className="w-7 h-7 rounded-lg bg-red-500/20 text-red-400 hover:bg-red-500 hover:text-white flex items-center justify-center transition-colors">
                                    <i className="fa-solid fa-trash-alt text-[10px]"></i>
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
                {skills.length === 0 && <div className="col-span-full text-center py-16 text-gray-500 border-2 border-dashed border-white/10 rounded-2xl bg-white/5">Aucune compétence configurée</div>}
            </div>
        </div>
    );
}


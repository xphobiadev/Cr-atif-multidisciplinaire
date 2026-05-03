"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { addExperience, updateExperience, deleteExperience } from "@/app/actions";

export default function ExperienceTab({ experienceData }: { experienceData: any[] }) {
    const [experiences, setExperiences] = useState(experienceData || []);
    const [editingExp, setEditingExp] = useState<any>(null);
    const router = useRouter();

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const fd = new FormData(e.currentTarget);
        const data = {
            company: fd.get("company") as string,
            role: fd.get("role") as string,
            location: fd.get("location") as string,
            startDate: new Date(fd.get("startDate") as string),
            endDate: fd.get("endDate") ? new Date(fd.get("endDate") as string) : null,
            current: fd.get("current") === "on",
            description: fd.get("description") as string,
        };

        if (editingExp) {
            await updateExperience(editingExp.id, data);
            setEditingExp(null);
        } else {
            await addExperience(data);
        }
        router.refresh();
        (e.target as HTMLFormElement).reset();
    };

    return (
        <div className="space-y-8 animate-fade-in">
            <div className="admin-card">
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-xl font-semibold flex items-center gap-2">
                        <i className={`fa-solid ${editingExp ? 'fa-pen text-[var(--accent)]' : 'fa-plus text-[var(--accent)]'}`}></i>
                        {editingExp ? "Edit Experience" : "Add Experience"}
                    </h2>
                    {editingExp && (
                        <button onClick={() => setEditingExp(null)} className="text-sm text-gray-400 hover:text-white">Cancel</button>
                    )}
                </div>
                <form onSubmit={handleSubmit} className="grid md:grid-cols-2 gap-6">
                    <div className="input-group">
                        <label>Company</label>
                        <input name="company" required className="admin-input" defaultValue={editingExp?.company || ""} placeholder="Company name" />
                    </div>
                    <div className="input-group">
                        <label>Role</label>
                        <input name="role" required className="admin-input" defaultValue={editingExp?.role || ""} placeholder="Job title" />
                    </div>
                    <div className="input-group">
                        <label>Location</label>
                        <input name="location" className="admin-input" defaultValue={editingExp?.location || ""} placeholder="City, Country" />
                    </div>
                    <div className="input-group">
                        <label>Start Date</label>
                        <input type="date" name="startDate" required className="admin-input" defaultValue={editingExp?.startDate ? new Date(editingExp.startDate).toISOString().split('T')[0] : ""} />
                    </div>
                    <div className="input-group">
                        <label>End Date</label>
                        <input type="date" name="endDate" className="admin-input" defaultValue={editingExp?.endDate ? new Date(editingExp.endDate).toISOString().split('T')[0] : ""} />
                    </div>
                    <div className="input-group justify-center">
                        <label className="flex items-center gap-2 text-sm text-gray-300">
                            <input type="checkbox" name="current" defaultChecked={editingExp?.current} className="rounded bg-white/10" />
                            Currently working here
                        </label>
                    </div>
                    <div className="input-group md:col-span-2">
                        <label>Description</label>
                        <textarea name="description" rows={3} className="admin-input resize-none" defaultValue={editingExp?.description || ""} placeholder="What did you do?" />
                    </div>
                    <button type="submit" className="admin-btn-primary md:col-span-2 mt-2">
                        {editingExp ? "Save Changes" : "Add Experience"}
                    </button>
                </form>
            </div>

            <div className="grid gap-4">
                {experiences.map(exp => (
                    <div key={exp.id} className="admin-card flex justify-between items-center group">
                        <div>
                            <h3 className="text-lg font-bold text-white mb-1">{exp.role} <span className="text-cyan-400">@ {exp.company}</span></h3>
                            <p className="text-sm text-white/50">{exp.location} • {new Date(exp.startDate).getFullYear()} - {exp.current ? "Present" : exp.endDate ? new Date(exp.endDate).getFullYear() : ""}</p>
                            {exp.description && <p className="text-sm text-white/70 mt-2">{exp.description}</p>}
                        </div>
                        <div className="flex gap-2">
                            <button onClick={() => setEditingExp(exp)} className="w-8 h-8 rounded-lg bg-[rgba(201,169,110,0.1)] text-[var(--accent)] hover:bg-[var(--accent)] hover:text-white flex items-center justify-center backdrop-blur-md transition-colors">
                                <i className="fa-solid fa-pen text-sm"></i>
                            </button>
                            <button onClick={async () => { await deleteExperience(exp.id); setExperiences(prev => prev.filter(p => p.id !== exp.id)); }} className="w-8 h-8 rounded-lg bg-red-500/20 text-red-400 hover:bg-red-500 hover:text-white flex items-center justify-center backdrop-blur-md transition-colors">
                                <i className="fa-solid fa-trash-alt text-sm"></i>
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

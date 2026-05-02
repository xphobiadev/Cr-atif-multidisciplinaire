"use client";
import { useState } from "react";
import { addTestimonial, updateTestimonial, deleteTestimonial } from "@/app/actions";
import { useRouter } from "next/navigation";

export default function TestimonialsTab({ testimonialsData }: { testimonialsData: any[] }) {
    const [testimonials, setTestimonials] = useState(testimonialsData);
    const [editingTestimonial, setEditingTestimonial] = useState<any>(null);
    const router = useRouter();

    const handleSubmit = async (formData: FormData) => {
        const data = {
            name: formData.get("name") as string,
            role: formData.get("role") as string,
            company: formData.get("company") as string,
            content: formData.get("content") as string,
            rating: parseInt(formData.get("rating") as string) || 5
        };

        if (editingTestimonial) {
            await updateTestimonial(editingTestimonial.id, data);
            setTestimonials(prev => prev.map(t => t.id === editingTestimonial.id ? { ...t, ...data } : t));
            setEditingTestimonial(null);
        } else {
            await addTestimonial(data);
            router.refresh();
        }
    };

    return (
        <div className="animate-fade-in">
            <div className="admin-card mb-8">
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-xl font-semibold flex items-center gap-2">
                        <i className={`fa-solid ${editingTestimonial ? 'fa-pen text-[#00D4FF]' : 'fa-plus text-[var(--accent)]'}`}></i>
                        {editingTestimonial ? "Modifier le Témoignage" : "Nouveau Témoignage"}
                    </h2>
                    {editingTestimonial && (
                        <button onClick={() => setEditingTestimonial(null)} className="text-sm text-gray-400 hover:text-white">Annuler</button>
                    )}
                </div>
                <form action={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                        <div className="input-group">
                            <label>Nom</label>
                            <input name="name" required className="admin-input" defaultValue={editingTestimonial?.name || ""} />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div className="input-group">
                                <label>Rôle</label>
                                <input name="role" required className="admin-input" defaultValue={editingTestimonial?.role || ""} />
                            </div>
                            <div className="input-group">
                                <label>Entreprise</label>
                                <input name="company" className="admin-input" defaultValue={editingTestimonial?.company || ""} />
                            </div>
                        </div>
                        <div className="input-group">
                            <label>Note (1-5)</label>
                            <input name="rating" type="number" min="1" max="5" className="admin-input" defaultValue={editingTestimonial?.rating || 5} />
                        </div>
                    </div>
                    <div className="flex flex-col">
                        <div className="input-group flex-1 flex flex-col">
                            <label>Message</label>
                            <textarea name="content" required className="admin-input flex-1 resize-none" defaultValue={editingTestimonial?.content || ""} />
                        </div>
                        <button type="submit" className="admin-btn-primary mt-4">
                            {editingTestimonial ? "Enregistrer" : "Ajouter le témoignage"}
                        </button>
                    </div>
                </form>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
                {testimonials.map(t => (
                    <div key={t.id} className="admin-card relative group">
                        <div className="flex items-center gap-4 mb-4">
                            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-white/10 to-white/5 border border-white/10 flex items-center justify-center text-lg font-bold">
                                {t.name.charAt(0)}
                            </div>
                            <div>
                                <h3 className="font-semibold">{t.name}</h3>
                                <span className="text-xs text-[var(--accent)]">{t.role} {t.company && `@ ${t.company}`}</span>
                            </div>
                            <div className="ml-auto flex text-yellow-500 text-xs">
                                {"★".repeat(t.rating)}
                            </div>
                        </div>
                        <p className="text-sm text-gray-400 italic mb-6">"{t.content}"</p>

                        <div className="absolute top-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-all duration-300">
                            <button onClick={() => { setEditingTestimonial(t); document.getElementById("admin-scroll-container")?.scrollTo({ top: 0, behavior: "smooth" }); }} className="w-8 h-8 rounded-lg bg-[rgba(201,169,110,0.1)] text-[#00D4FF] hover:bg-[var(--accent)] hover:text-white flex items-center justify-center transition-colors shadow-lg">
                                <i className="fa-solid fa-pen text-sm"></i>
                            </button>
                            <button onClick={async () => { await deleteTestimonial(t.id); setTestimonials(prev => prev.filter(i => i.id !== t.id)); }} className="w-8 h-8 rounded-lg bg-red-500/20 text-red-400 hover:bg-red-500 hover:text-white flex items-center justify-center transition-colors shadow-lg">
                                <i className="fa-solid fa-trash-alt text-sm"></i>
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}


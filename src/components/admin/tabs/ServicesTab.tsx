"use client";
import { useState } from "react";
import { addService, updateService, deleteService, toggleServiceActive } from "@/app/actions";
import { useRouter } from "next/navigation";

export default function ServicesTab({ servicesData }: { servicesData: any[] }) {
    const [services, setServices] = useState(servicesData);
    const [editingService, setEditingService] = useState<any>(null);
    const router = useRouter();

    const handleSubmit = async (formData: FormData) => {
        const data = {
            title: formData.get("title") as string,
            description: formData.get("description") as string,
            icon: formData.get("icon") as string,
            price: formData.get("price") as string,
            features: formData.get("features") as string,
            color: formData.get("color") as string,
            number: formData.get("number") as string,
            featured: formData.get("featured") === "true"
        };
        if (editingService) {
            await updateService(editingService.id, data);
            setServices(prev => prev.map(s => s.id === editingService.id ? { ...s, ...data } : s));
            setEditingService(null);
        } else {
            await addService(data);
            router.refresh();
        }
    };

    return (
        <div className="animate-fade-in">
            <div className="admin-card mb-8">
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-xl font-semibold flex items-center gap-2">
                        <i className={`fa-solid ${editingService ? 'fa-pen text-[#00D4FF]' : 'fa-plus text-[var(--accent)]'}`}></i>
                        {editingService ? "Modifier le Service" : "Ajouter un Service"}
                    </h2>
                    {editingService && (
                        <button onClick={() => setEditingService(null)} className="text-sm text-gray-400 hover:text-white">Annuler</button>
                    )}
                </div>
                <form action={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div className="input-group">
                            <label>Titre</label>
                            <input name="title" required className="admin-input" defaultValue={editingService?.title || ""} placeholder="Titre du service" />
                        </div>
                        <div className="input-group">
                            <label>Icon FA</label>
                            <input name="icon" className="admin-input" defaultValue={editingService?.icon || ""} placeholder="ex: fa-pen-ruler" />
                        </div>
                        <div className="input-group">
                            <label>Prix</label>
                            <input name="price" className="admin-input" defaultValue={editingService?.price || ""} placeholder="à partir de 5 000 DHS" />
                        </div>
                        <div className="input-group">
                            <label>Numéro</label>
                            <input name="number" className="admin-input" defaultValue={editingService?.number || ""} placeholder="01" />
                        </div>
                        <div className="input-group">
                            <label>Couleur</label>
                            <select name="color" className="admin-input" defaultValue={editingService?.color || "cyan"} key={"sc" + (editingService?.color || "cyan")}>
                                <option value="cyan">Cyan</option>
                                <option value="violet">Violet</option>
                                <option value="pink">Pink</option>
                                <option value="emerald">Emerald</option>
                            </select>
                        </div>
                        <div className="input-group">
                            <label>Featured</label>
                            <select name="featured" className="admin-input" defaultValue={editingService?.featured ? "true" : "false"} key={"sf" + (editingService?.featured ? "true" : "false")}>
                                <option value="false">Standard</option>
                                <option value="true">★ Populaire</option>
                            </select>
                        </div>
                    </div>
                    <div className="input-group">
                        <label>Description</label>
                        <input name="description" required className="admin-input" defaultValue={editingService?.description || ""} placeholder="Description du service..." />
                    </div>
                    <div className="input-group">
                        <label>Features</label>
                        <input name="features" className="admin-input" defaultValue={editingService?.features || ""} placeholder="Séparées par virgules" />
                    </div>
                    <button type="submit" className="admin-btn-primary">
                        {editingService ? "Enregistrer les modifications" : "Ajouter le service"}
                    </button>
                </form>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
                {services.map(s => (
                    <div key={s.id} className={`admin-card flex flex-col group ${!s.active ? 'opacity-50 grayscale' : ''}`}>
                        {s.featured && <div className="text-[10px] font-bold bg-gradient-to-r from-[var(--accent)] to-[#00D4FF] text-black px-2 py-1 rounded inline-flex mb-4 w-max">★ POPULAIRE</div>}
                        <div className="flex items-center gap-4 mb-4">
                            <div className={`w-12 h-12 rounded-xl bg-${s.color}-500/10 flex items-center justify-center text-${s.color}-400 text-xl`}>
                                <i className={`fa-solid ${s.icon}`}></i>
                            </div>
                            <div>
                                <h3 className="font-bold text-lg leading-tight">{s.title}</h3>
                                <div className="text-xs text-gray-500 mono">{s.price}</div>
                            </div>
                        </div>
                        <p className="text-sm text-gray-400 flex-1">{s.description}</p>

                        <div className="absolute top-4 right-4 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-2 group-hover:translate-x-0">
                            <button onClick={() => { setEditingService(s); document.getElementById("admin-scroll-container")?.scrollTo({ top: 0, behavior: "smooth" }); }} className="w-8 h-8 rounded-lg bg-[rgba(201,169,110,0.1)] text-[#00D4FF] hover:bg-[var(--accent)] hover:text-white flex items-center justify-center backdrop-blur-md transition-colors shadow-lg">
                                <i className="fa-solid fa-pen text-sm"></i>
                            </button>
                            <button onClick={async () => { await deleteService(s.id); setServices(prev => prev.filter(i => i.id !== s.id)); }} className="w-8 h-8 rounded-lg bg-red-500/20 text-red-400 hover:bg-red-500 hover:text-white flex items-center justify-center backdrop-blur-md transition-colors shadow-lg">
                                <i className="fa-solid fa-trash-alt text-sm"></i>
                            </button>
                        </div>

                        <div className="flex justify-between items-center mt-6 pt-4 border-t border-white/5">
                            <button onClick={async () => { await toggleServiceActive(s.id); setServices(prev => prev.map(item => item.id === s.id ? { ...item, active: !item.active } : item)); }} className={`text-xs font-semibold px-3 py-1.5 rounded-lg transition-colors ${s.active ? 'bg-green-500/10 text-green-400 hover:bg-green-500/20' : 'bg-gray-500/10 text-gray-400 hover:bg-gray-500/20'}`}>
                                {s.active ? 'En ligne' : 'Brouillon'}
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}


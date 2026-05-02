"use client";
import { useState } from "react";
import { addDJGenre, updateDJGenre, deleteDJGenre, addDJEquipment, updateDJEquipment, deleteDJEquipment, addDJPackage, updateDJPackage, deleteDJPackage } from "@/app/actions";
import { useRouter } from "next/navigation";

interface DJGenre { id: string; name: string; icon: string; color: string; order: number; active: boolean; createdAt: Date; }
interface DJEquipment { id: string; name: string; icon: string; order: number; active: boolean; createdAt: Date; }
interface DJPackage { id: string; name: string; duration: string; includes: string; price: string; order: number; active: boolean; createdAt: Date; }

export default function DJTab({ djGenresData, djEquipmentData, djPackagesData }: { djGenresData: DJGenre[]; djEquipmentData: DJEquipment[]; djPackagesData: DJPackage[] }) {
    const [genres, setGenres] = useState(djGenresData);
    const [equipment, setEquipment] = useState(djEquipmentData);
    const [packages, setPackages] = useState(djPackagesData);
    const [subTab, setSubTab] = useState("genres");
    const router = useRouter();

    // Edit states
    const [editingGenre, setEditingGenre] = useState<DJGenre | null>(null);
    const [editingEquipment, setEditingEquipment] = useState<DJEquipment | null>(null);
    const [editingPackage, setEditingPackage] = useState<DJPackage | null>(null);

    const handleGenreSubmit = async (formData: FormData) => {
        const data = {
            name: formData.get("name") as string,
            icon: formData.get("icon") as string,
            color: formData.get("color") as string
        };
        if (editingGenre) {
            await updateDJGenre(editingGenre.id, data);
            setGenres(prev => prev.map(g => g.id === editingGenre.id ? { ...g, ...data } : g));
            setEditingGenre(null);
        } else {
            await addDJGenre(data);
            router.refresh();
        }
    };

    const handleEqSubmit = async (formData: FormData) => {
        const data = {
            name: formData.get("name") as string,
            icon: formData.get("icon") as string
        };
        if (editingEquipment) {
            await updateDJEquipment(editingEquipment.id, data);
            setEquipment(prev => prev.map(e => e.id === editingEquipment.id ? { ...e, ...data } : e));
            setEditingEquipment(null);
        } else {
            await addDJEquipment(data);
            router.refresh();
        }
    };

    const handlePackageSubmit = async (formData: FormData) => {
        const data = {
            name: formData.get("name") as string,
            duration: formData.get("duration") as string,
            includes: formData.get("includes") as string,
            price: formData.get("price") as string
        };
        if (editingPackage) {
            await updateDJPackage(editingPackage.id, data);
            setPackages(prev => prev.map(p => p.id === editingPackage.id ? { ...p, ...data } : p));
            setEditingPackage(null);
        } else {
            await addDJPackage(data);
            router.refresh();
        }
    };

    return (
        <div className="animate-fade-in">
            <div className="flex gap-2 mb-8 bg-white/5 p-1 rounded-xl w-fit">
                {["genres", "equipment", "packages"].map(t => (
                    <button key={t} onClick={() => {
                        setSubTab(t);
                        setEditingGenre(null); setEditingEquipment(null); setEditingPackage(null);
                    }} className={`px-4 py-2 rounded-lg text-sm font-medium transition ${subTab === t ? 'bg-[rgba(201,169,110,0.2)] text-[var(--accent)]' : 'text-gray-400 hover:text-white'}`}>
                        {t === "genres" ? "Genres" : t === "equipment" ? "Équipement" : "Packages"}
                    </button>
                ))}
            </div>

            {subTab === "genres" && (
                <div className="animate-fade-in">
                    <div className="admin-card mb-8">
                        <div className="flex justify-between items-center mb-6">
                            <h2 className="text-xl font-semibold flex items-center gap-2">
                                <i className={`fa-solid ${editingGenre ? 'fa-pen text-[#00D4FF]' : 'fa-plus text-[var(--accent)]'}`}></i>
                                {editingGenre ? "Modifier le Genre" : "Ajouter un Genre"}
                            </h2>
                            {editingGenre && (
                                <button onClick={() => setEditingGenre(null)} className="text-sm text-gray-400 hover:text-white">Annuler</button>
                            )}
                        </div>
                        <form action={handleGenreSubmit} className="grid grid-cols-1 md:grid-cols-4 gap-4">
                            <div className="input-group">
                                <label>Nom</label>
                                <input name="name" required className="admin-input" defaultValue={editingGenre?.name || ""} placeholder="Nom du genre" />
                            </div>
                            <div className="input-group">
                                <label>Emoji</label>
                                <input name="icon" required className="admin-input" defaultValue={editingGenre?.icon || ""} placeholder="Emoji (ex: ⚡)" />
                            </div>
                            <div className="input-group">
                                <label>Couleur</label>
                                <select name="color" className="admin-input" defaultValue={editingGenre?.color || "cyan"} key={"g" + (editingGenre?.color || "cyan")}>
                                    <option value="cyan">Cyan</option><option value="violet">Violet</option>
                                    <option value="pink">Pink</option><option value="amber">Amber</option>
                                    <option value="emerald">Emerald</option><option value="blue">Blue</option>
                                </select>
                            </div>
                            <button type="submit" className="admin-btn-primary self-end">
                                {editingGenre ? "Enregistrer" : "Ajouter"}
                            </button>
                        </form>
                    </div>
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4">
                        {genres.map(g => (
                            <div key={g.id} className="admin-card text-center relative group p-6">
                                <div className="text-3xl mb-3">{g.icon}</div>
                                <div className="font-semibold text-sm">{g.name}</div>
                                <div className={`text-[10px] mt-2 font-bold uppercase tracking-wider text-${g.color}-400`}>{g.color}</div>

                                <div className="absolute top-2 right-2 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                    <button onClick={() => { setEditingGenre(g); document.getElementById("admin-scroll-container")?.scrollTo({ top: 0, behavior: "smooth" }); }} className="w-6 h-6 rounded bg-[rgba(201,169,110,0.1)] text-[#00D4FF] hover:bg-[var(--accent)] hover:text-white flex items-center justify-center transition">
                                        <i className="fa-solid fa-pen text-[10px]"></i>
                                    </button>
                                    <button onClick={async () => { await deleteDJGenre(g.id); setGenres(prev => prev.filter(x => x.id !== g.id)); }} className="w-6 h-6 rounded bg-red-500/20 text-red-400 hover:bg-red-500 hover:text-white flex items-center justify-center transition">
                                        <i className="fa-solid fa-trash-alt text-[10px]"></i>
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {subTab === "equipment" && (
                <div className="animate-fade-in">
                    <div className="admin-card mb-8">
                        <div className="flex justify-between items-center mb-6">
                            <h2 className="text-xl font-semibold flex items-center gap-2">
                                <i className={`fa-solid ${editingEquipment ? 'fa-pen text-[#00D4FF]' : 'fa-plus text-[var(--accent)]'}`}></i>
                                {editingEquipment ? "Modifier l'Équipement" : "Ajouter un Équipement"}
                            </h2>
                            {editingEquipment && (
                                <button onClick={() => setEditingEquipment(null)} className="text-sm text-gray-400 hover:text-white">Annuler</button>
                            )}
                        </div>
                        <form action={handleEqSubmit} className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            <div className="input-group">
                                <label>Nom</label>
                                <input name="name" required className="admin-input" defaultValue={editingEquipment?.name || ""} placeholder="Nom de l'équipement" />
                            </div>
                            <div className="input-group">
                                <label>Icon (FontAwesome)</label>
                                <input name="icon" required className="admin-input" defaultValue={editingEquipment?.icon || ""} placeholder="Icon FA (ex: fa-record-vinyl)" />
                            </div>
                            <button type="submit" className="admin-btn-primary self-end">
                                {editingEquipment ? "Enregistrer" : "Ajouter"}
                            </button>
                        </form>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {equipment.map(eq => (
                            <div key={eq.id} className="admin-card flex items-center gap-4 group">
                                <div className="w-10 h-10 rounded-xl bg-[rgba(201,169,110,0.1)] flex items-center justify-center">
                                    <i className={`fa-solid ${eq.icon} text-[var(--accent)]`}></i>
                                </div>
                                <span className="text-sm flex-1 font-medium">{eq.name}</span>

                                <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                    <button onClick={() => { setEditingEquipment(eq); document.getElementById("admin-scroll-container")?.scrollTo({ top: 0, behavior: "smooth" }); }} className="text-gray-400 hover:text-[#00D4FF] transition p-2">
                                        <i className="fa-solid fa-pen"></i>
                                    </button>
                                    <button onClick={async () => { await deleteDJEquipment(eq.id); setEquipment(prev => prev.filter(x => x.id !== eq.id)); }} className="text-gray-400 hover:text-red-400 transition p-2">
                                        <i className="fa-solid fa-trash-alt"></i>
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {subTab === "packages" && (
                <div className="animate-fade-in">
                    <div className="admin-card mb-8">
                        <div className="flex justify-between items-center mb-6">
                            <h2 className="text-xl font-semibold flex items-center gap-2">
                                <i className={`fa-solid ${editingPackage ? 'fa-pen text-[#00D4FF]' : 'fa-plus text-[var(--accent)]'}`}></i>
                                {editingPackage ? "Modifier le Package" : "Ajouter un Package DJ"}
                            </h2>
                            {editingPackage && (
                                <button onClick={() => setEditingPackage(null)} className="text-sm text-gray-400 hover:text-white">Annuler</button>
                            )}
                        </div>
                        <form action={handlePackageSubmit} className="space-y-4">
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                <div className="input-group">
                                    <label>Nom</label>
                                    <input name="name" required className="admin-input" defaultValue={editingPackage?.name || ""} placeholder="Nom du package" />
                                </div>
                                <div className="input-group">
                                    <label>Durée</label>
                                    <input name="duration" required className="admin-input" defaultValue={editingPackage?.duration || ""} placeholder="Durée (ex: 3h)" />
                                </div>
                                <div className="input-group">
                                    <label>Prix</label>
                                    <input name="price" required className="admin-input" defaultValue={editingPackage?.price || ""} placeholder="Prix (ex: 3 000 DHS)" />
                                </div>
                            </div>
                            <div className="input-group">
                                <label>Ce qui est inclus</label>
                                <input name="includes" required className="admin-input" defaultValue={editingPackage?.includes || ""} placeholder="Inclus (séparés par virgules)" />
                            </div>
                            <button type="submit" className="admin-btn-primary">
                                {editingPackage ? "Enregistrer les modifications" : "Ajouter le Package"}
                            </button>
                        </form>
                    </div>
                    <div className="space-y-4">
                        {packages.map(pkg => (
                            <div key={pkg.id} className="admin-card group relative overflow-hidden">
                                <div className="flex items-center justify-between mb-4 relative z-10">
                                    <div>
                                        <h3 className="font-bold text-lg text-white">{pkg.name}</h3>
                                        <span className="text-xs mono text-rose-300 bg-[rgba(201,169,110,0.1)] px-2 py-1 rounded inline-block mt-1">{pkg.duration} de set</span>
                                    </div>
                                    <div className="flex items-center gap-4">
                                        <span className="text-xl font-black gradient-text">{pkg.price}</span>
                                        <div className="flex gap-2">
                                            <button onClick={() => { setEditingPackage(pkg); document.getElementById("admin-scroll-container")?.scrollTo({ top: 0, behavior: "smooth" }); }} className="w-8 h-8 rounded-lg bg-[rgba(201,169,110,0.1)] text-[#00D4FF] hover:bg-[var(--accent)] hover:text-white flex items-center justify-center transition shadow-lg opacity-0 group-hover:opacity-100">
                                                <i className="fa-solid fa-pen text-sm"></i>
                                            </button>
                                            <button onClick={async () => { await deleteDJPackage(pkg.id); setPackages(prev => prev.filter(x => x.id !== pkg.id)); }} className="w-8 h-8 rounded-lg bg-red-500/20 text-red-400 hover:bg-red-500 hover:text-white flex items-center justify-center transition shadow-lg opacity-0 group-hover:opacity-100">
                                                <i className="fa-solid fa-trash-alt text-sm"></i>
                                            </button>
                                        </div>
                                    </div>
                                </div>
                                <div className="flex flex-wrap gap-2 relative z-10 pt-4 border-t border-white/5">
                                    {pkg.includes.split(',').map((item, i) => (
                                        <span key={i} className="text-xs bg-white/5 border border-white/10 px-2 py-1 rounded-md text-gray-300">
                                            {item.trim()}
                                        </span>
                                    ))}
                                </div>
                                <div className="absolute top-0 right-0 w-64 h-64 bg-[rgba(201,169,110,0.05)] rounded-full blur-3xl -translate-y-1/2 translate-x-1/4 pointer-events-none group-hover:bg-[rgba(201,169,110,0.1)] transition-colors"></div>
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
}


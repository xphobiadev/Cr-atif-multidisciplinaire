"use client";
import { useState } from "react";
import { addGalleryItem, updateGalleryItem, deleteGalleryItem } from "@/app/actions";
import { ImageUploader } from "@/components/admin/ImageUploader";
import { useRouter } from "next/navigation";

interface GalleryItem { id: string; title: string; category: string; image: string; order: number; active: boolean; createdAt: Date; }

export default function GalleryTab({ galleryData, categoriesData = [] }: { galleryData: GalleryItem[], categoriesData?: any[] }) {
    const [items, setItems] = useState(galleryData);
    const [editingItem, setEditingItem] = useState<GalleryItem | null>(null);
    const [imageUrl, setImageUrl] = useState("");
    const router = useRouter();

    const handleSubmit = async (formData: FormData) => {
        if (editingItem) {
            formData.append("imageUrl", imageUrl || editingItem.image);
            await updateGalleryItem(editingItem.id, {
                title: formData.get("title") as string,
                category: formData.get("category") as string,
                image: imageUrl || editingItem.image
            });
            router.refresh();
        } else {
            formData.append("imageUrl", imageUrl);
            await addGalleryItem({
                title: formData.get("title") as string,
                category: formData.get("category") as string,
                image: imageUrl
            });
            router.refresh();
        }
        setImageUrl("");
    };

    return (
        <div className="space-y-8 animate-fade-in">
            <div className="admin-card">
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-xl font-semibold flex items-center gap-2">
                        <i className={`fa-solid ${editingItem ? 'fa-pen text-[#00D4FF]' : 'fa-plus text-[var(--accent)]'}`}></i>
                        {editingItem ? "Modifier un Élément" : "Ajouter à la Galerie"}
                    </h2>
                    {editingItem && (
                        <button onClick={() => { setEditingItem(null); setImageUrl(""); }} className="text-sm text-gray-400 hover:text-white">Annuler</button>
                    )}
                </div>
                <form action={handleSubmit} className="flex flex-col gap-6">
                    <div className="grid md:grid-cols-2 gap-6">
                        <div className="flex flex-col gap-4">
                            <label className="text-sm font-semibold text-gray-400 uppercase tracking-widest">Titre de l'élément</label>
                            <input name="title" required className="admin-input flex-1" defaultValue={editingItem?.title || ""} placeholder="Nom de l'image/vidéo" />
                        </div>
                        <div className="flex flex-col gap-4">
                            <label className="text-sm font-semibold text-gray-400 uppercase tracking-widest">Catégorie</label>
                            <input list="gallery-categories" name="category" required className="admin-input flex-1" defaultValue={editingItem?.category || ""} placeholder="ex: Vidéo, Design, Photographie..." />
                            <datalist id="gallery-categories">
                                {categoriesData.map(c => <option key={c.id} value={c.name} />)}
                            </datalist>
                        </div>
                        <div className="md:col-span-2">
                            <label className="text-sm font-semibold text-gray-400 uppercase tracking-widest mb-2 block">Upload Média</label>
                            <div className="border border-white/10 rounded-xl p-2 bg-white/5 h-full">
                                <ImageUploader onUpload={setImageUrl} currentValue={imageUrl || editingItem?.image || ""} />
                                <input type="hidden" name="image" value={imageUrl || editingItem?.image || ""} />
                            </div>
                        </div>
                    </div>
                    <button type="submit" className="admin-btn-primary">
                        {editingItem ? "Enregistrer les modifications" : "Ajouter à la galerie"}
                    </button>
                </form>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {items.map(item => {
                    const isVideo = item.image.match(/\.(mp4|webm|ogg)$/i);
                    const isAudio = item.image.match(/\.(mp3|wav|ogg)$/i);

                    return (
                        <div key={item.id} className="relative group rounded-2xl overflow-hidden aspect-square border border-white/5 hover:border-white/20 transition-all flex items-center justify-center bg-black/40">
                            {isVideo ? (
                                <video src={item.image} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" muted />
                            ) : isAudio ? (
                                <div className="text-4xl group-hover:scale-110 transition-transform duration-700">🎵</div>
                            ) : (
                                <img src={item.image} alt={item.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                            )}
                            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center gap-2">
                                <span className="text-sm font-bold text-white text-center px-2">{item.title}</span>
                                <span className="text-xs font-semibold text-rose-300 uppercase tracking-wider">{item.category}</span>
                                <div className="absolute top-2 right-2 flex gap-2">
                                    <button onClick={() => { setEditingItem(item); setImageUrl(""); document.getElementById("admin-scroll-container")?.scrollTo({ top: 0, behavior: "smooth" }); }} className="w-8 h-8 rounded-lg bg-[rgba(201,169,110,0.1)] text-[#00D4FF] hover:bg-[var(--accent)] hover:text-white flex items-center justify-center backdrop-blur-md transition-colors shadow-lg">
                                        <i className="fa-solid fa-pen text-sm"></i>
                                    </button>
                                    <button onClick={async () => { await deleteGalleryItem(item.id); setItems(prev => prev.filter(i => i.id !== item.id)); }} className="w-8 h-8 rounded-lg bg-red-500/20 text-red-400 hover:bg-red-500 hover:text-white flex items-center justify-center backdrop-blur-md transition-colors shadow-lg">
                                        <i className="fa-solid fa-trash-alt text-sm"></i>
                                    </button>
                                </div>
                            </div>
                        </div>
                    );
                })}
                {items.length === 0 && <div className="col-span-full text-center py-16 text-gray-500 border-2 border-dashed border-white/10 rounded-2xl bg-white/5">Aucun élément dans la galerie</div>}
            </div>
        </div>
    );
}


"use client";
import { useState } from "react";
import { ImageUploader } from "@/components/admin/ImageUploader";
import { useRouter } from "next/navigation";
import { addMedia, deleteMedia } from "@/app/actions";

export default function MediaTab({ mediaData }: { mediaData: any[] }) {
    const [mediaList, setMediaList] = useState(mediaData || []);
    const [imageUrl, setImageUrl] = useState("");
    const [filename, setFilename] = useState("");
    const router = useRouter();

    const handleUpload = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!imageUrl || !filename) return;

        await addMedia({
            filename,
            url: imageUrl,
            mimeType: "image",
        });

        setImageUrl("");
        setFilename("");
        router.refresh();
    };

    return (
        <div className="space-y-8 animate-fade-in">
            <div className="admin-card">
                <h2 className="text-xl font-semibold flex items-center gap-2 mb-6">
                    <i className="fa-solid fa-cloud-arrow-up text-[var(--accent)]"></i>
                    Upload Media
                </h2>
                <form onSubmit={handleUpload} className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                        <div className="input-group">
                            <label>Title / Description</label>
                            <input value={filename} onChange={(e) => setFilename(e.target.value)} required className="admin-input" placeholder="Media title" />
                        </div>
                    </div>
                    <div className="space-y-4">
                        <div className="input-group">
                            <label>File Upload</label>
                            <div className="border border-white/10 rounded-xl p-4 bg-white/5">
                                <ImageUploader onUpload={setImageUrl} currentValue={imageUrl} />
                            </div>
                        </div>
                    </div>
                    <button type="submit" disabled={!imageUrl || !filename} className="admin-btn-primary md:col-span-2 disabled:opacity-50 disabled:cursor-not-allowed">
                        Save to Media Library
                    </button>
                </form>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
                {mediaList.map(media => (
                    <div key={media.id} className="relative group rounded-xl overflow-hidden aspect-square bg-white/5 border border-white/10">
                        <img src={media.url} alt={media.filename} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                        <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-3">
                            <p className="text-xs text-white truncate mb-2">{media.filename}</p>
                            <div className="flex gap-2">
                                <button
                                    onClick={() => {
                                        navigator.clipboard.writeText(media.url);
                                        alert("URL Copied!");
                                    }}
                                    className="flex-1 bg-white/20 hover:bg-white/30 text-white rounded py-1 text-xs transition-colors"
                                    title="Copy URL"
                                >
                                    Copy
                                </button>
                                <button
                                    onClick={async () => {
                                        if (confirm("Delete this media?")) {
                                            await deleteMedia(media.id);
                                            setMediaList(prev => prev.filter(m => m.id !== media.id));
                                        }
                                    }}
                                    className="bg-red-500/20 hover:bg-red-500 text-red-100 hover:text-white rounded px-3 py-1 text-xs transition-colors"
                                >
                                    <i className="fa-solid fa-trash"></i>
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

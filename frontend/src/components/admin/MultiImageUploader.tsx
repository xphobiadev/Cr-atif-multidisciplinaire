"use client";

import { useState, useRef } from "react";

interface MultiImageUploaderProps {
    urls: string[];
    onChange: (urls: string[]) => void;
}

export function MultiImageUploader({ urls, onChange }: MultiImageUploaderProps) {
    const [uploading, setUploading] = useState(false);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const files = e.target.files;
        if (!files || files.length === 0) return;

        setUploading(true);
        const newUrls = [...urls];

        try {
            const { getSignedUploadUrl } = await import("@/app/actions");
            const { createClient } = await import("@supabase/supabase-js");

            const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || "https://bjgkfwephahgryrikbnk.supabase.co";
            const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

            if (!supabaseAnonKey) throw new Error("Missing Supabase Anon Key");

            const supabase = createClient(supabaseUrl, supabaseAnonKey);

            for (let i = 0; i < files.length; i++) {
                const file = files[i];
                if (!file.type.startsWith("image/") && !file.type.startsWith("video/")) {
                    continue;
                }

                const { path, token, publicUrl } = await getSignedUploadUrl(file.name, file.type);

                const { error } = await supabase.storage
                    .from("portfolio")
                    .uploadToSignedUrl(path, token, file);

                if (error) throw error;
                newUrls.push(publicUrl);
            }
            onChange(newUrls);
        } catch (error) {
            console.error("Upload failed:", error);
            alert("Échec de l'upload des images de la galerie.");
        } finally {
            setUploading(false);
            if (fileInputRef.current) fileInputRef.current.value = "";
        }
    };

    const removeUrl = (index: number) => {
        const newUrls = [...urls];
        newUrls.splice(index, 1);
        onChange(newUrls);
    };

    return (
        <div className="space-y-4">
            {urls.length > 0 && (
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {urls.map((url, i) => (
                        <div key={i} className="relative group rounded-xl overflow-hidden aspect-square bg-white/5 border border-white/10">
                            {url.match(/\.(mp4|webm|ogg)$/i) ? (
                                <video src={url} className="w-full h-full object-cover" muted />
                            ) : (
                                <img src={url} alt={`Gallery ${i}`} className="w-full h-full object-cover" />
                            )}
                            <button
                                type="button"
                                onClick={() => removeUrl(i)}
                                className="absolute top-2 right-2 w-8 h-8 rounded-full bg-red-500 hover:bg-red-600 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                            >
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                </svg>
                            </button>
                        </div>
                    ))}
                </div>
            )}

            <div
                onClick={() => !uploading && fileInputRef.current?.click()}
                className={`
                    border-2 border-dashed border-white/20 rounded-xl p-6 text-center cursor-pointer transition-all
                    hover:border-cyan-400/50 hover:bg-white/5
                    ${uploading ? "opacity-50 pointer-events-none" : ""}
                `}
            >
                <input
                    ref={fileInputRef}
                    type="file"
                    multiple
                    accept="image/*,video/*"
                    onChange={handleFileSelect}
                    className="hidden"
                />
                <div className="flex flex-col items-center gap-2">
                    {uploading ? (
                        <>
                            <div className="w-8 h-8 border-2 border-cyan-400/30 border-t-cyan-400 rounded-full animate-spin"></div>
                            <p className="text-sm font-medium">Upload en cours...</p>
                        </>
                    ) : (
                        <>
                            <div className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center">
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                                </svg>
                            </div>
                            <p className="text-sm font-medium">Ajouter des images</p>
                        </>
                    )}
                </div>
            </div>

            <input type="hidden" name="galleryUrls" value={JSON.stringify(urls)} />
        </div>
    );
}

"use client";

import { useState, useRef } from "react";

interface VideoUploaderProps {
    onUpload: (url: string) => void;
    currentValue?: string;
}

export function VideoUploader({ onUpload, currentValue }: VideoUploaderProps) {
    const [isDragging, setIsDragging] = useState(false);
    const [uploading, setUploading] = useState(false);
    const [preview, setPreview] = useState(currentValue || "");
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleFile = async (file: File) => {
        if (!file.type.startsWith("video/")) {
            alert("Veuillez sélectionner un fichier vidéo (mp4, webm)");
            return;
        }
        setUploading(true);
        try {
            // Reusing getSignedUploadUrl from our existing actions architecture
            const { getSignedUploadUrl } = await import("@/app/actions");
            const { path, token, publicUrl } = await getSignedUploadUrl(file.name, file.type);

            const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
            const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
            if (!supabaseUrl || !supabaseAnonKey) throw new Error("Missing Supabase credentials");

            const { createClient } = await import("@supabase/supabase-js");
            const supabase = createClient(supabaseUrl, supabaseAnonKey);

            const { error } = await supabase.storage.from("portfolio").uploadToSignedUrl(path, token, file);
            if (error) throw error;

            setPreview(publicUrl);
            onUpload(publicUrl);
        } catch (error) {
            console.error("Upload failed", error);
            alert("Échec de l'upload de la vidéo.");
        } finally {
            setUploading(false);
        }
    };

    return (
        <div
            onClick={() => fileInputRef.current?.click()}
            onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
            onDragLeave={() => setIsDragging(false)}
            onDrop={(e) => { e.preventDefault(); setIsDragging(false); const f = e.dataTransfer.files[0]; if (f) handleFile(f); }}
            className={`
                relative w-full aspect-video border-2 border-dashed rounded-xl flex items-center justify-center cursor-pointer transition-all overflow-hidden
                ${isDragging ? "border-white bg-white/5" : "border-white/10 hover:border-white/30"}
                ${uploading ? "opacity-50 pointer-events-none" : ""}
            `}
        >
            <input ref={fileInputRef} type="file" accept="video/mp4,video/webm" className="hidden" onChange={(e) => { const f = e.target.files?.[0]; if (f) handleFile(f); }} />

            {uploading ? (
                <div className="flex flex-col items-center gap-2">
                    <div className="w-8 h-8 border-2 border-white/20 border-t-white rounded-full animate-spin" />
                    <p className="text-xs text-white/50 tracking-widest uppercase">Téléchargement...</p>
                </div>
            ) : preview ? (
                <>
                    <video src={preview} autoPlay muted loop className="absolute inset-0 w-full h-full object-cover opacity-60" />
                    <div className="z-10 bg-black/60 px-4 py-2 rounded-full backdrop-blur-md border border-white/10 text-xs font-mono text-white/80">Vidéo Active - Remplacer</div>
                </>
            ) : (
                <div className="text-center">
                    <div className="text-3xl mb-2">🎥</div>
                    <p className="text-sm text-white/70">Cliquez ou glissez une vidéo MP4</p>
                    <p className="text-xs text-white/40 mt-1 uppercase tracking-widest font-mono">Format Cinematic (16:9)</p>
                </div>
            )}
            <input type="hidden" name="heroVideoUrl" value={preview} />
        </div>
    );
}

"use client";

import { useState, useRef } from "react";


interface ImageUploaderProps {
    onUpload: (url: string) => void;
    currentValue?: string;
}

export function ImageUploader({ onUpload, currentValue }: ImageUploaderProps) {
    const [isDragging, setIsDragging] = useState(false);
    const [uploading, setUploading] = useState(false);
    const [preview, setPreview] = useState(currentValue || "");
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleDragOver = (e: React.DragEvent) => {
        e.preventDefault();
        setIsDragging(true);
    };

    const handleDragLeave = (e: React.DragEvent) => {
        e.preventDefault();
        setIsDragging(false);
    };

    const handleDrop = async (e: React.DragEvent) => {
        e.preventDefault();
        setIsDragging(false);

        const files = e.dataTransfer.files;
        if (files.length > 0) {
            await handleFile(files[0]);
        }
    };

    const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const files = e.target.files;
        if (files && files.length > 0) {
            await handleFile(files[0]);
        }
    };

    const handleFile = async (file: File) => {
        if (!file.type.startsWith("image/") && !file.type.startsWith("video/") && !file.type.startsWith("audio/")) {
            alert("Veuillez sélectionner une image, une vidéo ou un fichier audio");
            return;
        }

        setUploading(true);

        try {
            // 1. Get secure upload token from Server (bypasses 4.5MB Vercel limit)
            const { getSignedUploadUrl } = await import("@/app/actions");
            const { path, token, publicUrl } = await getSignedUploadUrl(file.name, file.type);

            // 2. Upload file directly from Browser to Supabase
            const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || "https://bjgkfwephahgryrikbnk.supabase.co";
            const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
            if (!supabaseAnonKey) {
                throw new Error("NEXT_PUBLIC_SUPABASE_ANON_KEY is not set. Add it to your Vercel environment variables.");
            }

            const { createClient } = await import("@supabase/supabase-js");
            const supabase = createClient(supabaseUrl, supabaseAnonKey);

            const { error } = await supabase.storage
                .from("portfolio")
                .uploadToSignedUrl(path, token, file);

            if (error) throw error;

            setPreview(publicUrl);
            onUpload(publicUrl);
        } catch (error) {
            console.error("Upload failed:", error);
            alert("Échec de l'upload. L'image est-elle trop lourde ou avez-vous oublié les variables Vercel ?");
        } finally {
            setUploading(false);
        }
    };

    const handleClick = () => {
        fileInputRef.current?.click();
    };

    const isVideo = preview && preview.match(/\.(mp4|webm|ogg)$/i);
    const isAudio = preview && preview.match(/\.(mp3|wav|ogg)$/i);

    return (
        <div className="space-y-4">
            {/* Drop Zone */}
            <div
                onClick={handleClick}
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
                className={`
                    relative border-2 border-dashed rounded-2xl p-8 text-center cursor-pointer transition-all
                    ${isDragging
                        ? "border-cyan-400 bg-cyan-500/10"
                        : "border-white/20 hover:border-cyan-400/50 hover:bg-white/5"
                    }
                    ${uploading ? "opacity-50 pointer-events-none" : ""}
                `}
            >
                <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*,video/*,audio/*"
                    onChange={handleFileSelect}
                    className="hidden"
                />

                {uploading ? (
                    <div className="flex flex-col items-center gap-3">
                        <div className="w-12 h-12 border-4 border-cyan-400/30 border-t-cyan-400 rounded-full animate-spin"></div>
                        <p className="text-gray-400">Upload en cours...</p>
                    </div>
                ) : preview ? (
                    <div className="flex flex-col items-center gap-4">
                        {isVideo ? (
                            <video src={preview} className="w-32 h-32 object-cover rounded-xl" muted />
                        ) : isAudio ? (
                            <div className="w-32 h-32 flex items-center justify-center bg-white/5 rounded-xl text-3xl">🎵</div>
                        ) : (
                            <img src={preview} alt="Preview" className="w-32 h-32 object-cover rounded-xl" />
                        )}
                        <p className="text-gray-400 text-sm">Cliquez ou glissez pour remplacer</p>
                    </div>
                ) : (
                    <div className="flex flex-col items-center gap-3">
                        <div className="w-16 h-16 bg-cyan-500/10 rounded-full flex items-center justify-center">
                            <svg className="w-8 h-8 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                            </svg>
                        </div>
                        <div>
                            <p className="text-lg font-medium">Glissez un fichier ici</p>
                            <p className="text-gray-400 text-sm">ou cliquez pour sélectionner</p>
                        </div>
                        <p className="text-xs text-gray-500">Image, Video, Audio - Max 10MB</p>
                    </div>
                )}
            </div>

            {/* Hidden input to store the URL for form submission */}
            <input
                type="hidden"
                name="imageUrl"
                value={preview}
            />
        </div>
    );
}


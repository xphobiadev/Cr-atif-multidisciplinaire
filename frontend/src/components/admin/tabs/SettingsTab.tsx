"use client";
import { useState } from "react";
import { updateSiteSetting } from "@/app/actions";
import { ImageUploader } from "@/components/admin/ImageUploader";
import { VideoUploader } from "@/components/admin/VideoUploader";
import { useRouter } from "next/navigation";

export default function SettingsTab({ siteSettings }: { siteSettings: Record<string, string> }) {
    const [settings, setSettings] = useState(siteSettings);
    const [saving, setSaving] = useState<string | null>(null);
    const router = useRouter();

    const save = async (key: string, value: string) => {
        setSaving(key);
        try {
            await updateSiteSetting(key, value);
            setSettings(prev => ({ ...prev, [key]: value }));
            // Force a refresh after saving to ensure changes reflect
            setTimeout(() => {
                router.refresh();
            }, 500);
        } catch (error) {
            console.error("Failed to save setting:", error);
            alert("Erreur lors de la sauvegarde");
        } finally {
            setSaving(null);
        }
    };

    const ImageField = ({ label, settingKey }: { label: string; settingKey: string; }) => (
        <div className="flex flex-col gap-2">
            <label className="text-sm text-gray-400">{label}</label>
            <div className="border border-white/10 rounded-xl p-2 bg-white/5">
                <ImageUploader
                    currentValue={settings[settingKey] || ""}
                    onUpload={(url) => save(settingKey, url)}
                />
            </div>
            {saving === settingKey && <span className="text-[var(--accent)] text-sm self-end mt-1">✓ Sauvegardé</span>}
        </div>
    );

    const Field = ({ label, settingKey, type = "input", rows = 2 }: { label: string; settingKey: string; type?: string; rows?: number }) => (
        <div className="flex flex-col gap-2">
            <label className="text-sm text-gray-400">{label}</label>
            <div className="flex gap-2">
                {type === "textarea" ? (
                    <textarea className="input-field flex-1" rows={rows} defaultValue={settings[settingKey] || ""} onBlur={(e) => save(settingKey, e.target.value)} />
                ) : (
                    <input className="input-field flex-1" defaultValue={settings[settingKey] || ""} onBlur={(e) => save(settingKey, e.target.value)} />
                )}
                {saving === settingKey && <span className="text-[var(--accent)] text-sm self-center">✓</span>}
            </div>
        </div>
    );

    return (
        <div className="space-y-8">
            <div className="flex justify-between items-center mb-4">
                <h1 className="text-2xl font-bold">Paramètres du Site</h1>
                <button
                    onClick={() => router.refresh()}
                    className="admin-btn-primary"
                    style={{ padding: "10px 24px" }}
                >
                    🔄 Rafraîchir le site
                </button>
            </div>
            <div style={{ background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: "var(--radius)", padding: "32px", position: "relative", overflow: "hidden" }}>
                <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: "3px", background: "linear-gradient(90deg, var(--accent), #00D4FF, var(--rose))" }} />
                <h2 className="text-xl font-bold mb-6 flex items-center gap-3">
                    <span style={{ width: "36px", height: "36px", borderRadius: "10px", background: "linear-gradient(135deg, var(--accent), #00D4FF)", display: "inline-flex", alignItems: "center", justifyContent: "center", fontSize: "18px" }}>🏠</span>
                    Section Hero
                </h2>
                <div className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <Field label="Titre ligne 1" settingKey="hero_title_1" />
                        <Field label="Titre ligne 2" settingKey="hero_title_2" />
                        <Field label="Titre ligne 3" settingKey="hero_title_3" />
                    </div>
                    <Field label="Sous-titre / Bio" settingKey="hero_subtitle" type="textarea" />
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <Field label="Statut de disponibilité" settingKey="hero_status" />
                        <Field label="Statut de recherche" settingKey="hero_search_status" />
                        <Field label="Localisation" settingKey="hero_location" />
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <div className="flex flex-col gap-4 bg-white/5 p-4 rounded-xl border border-white/5">
                            <Field label="Stat 1 - Valeur" settingKey="hero_stat_1_value" />
                            <Field label="Stat 1 - Label" settingKey="hero_stat_1_label" />
                        </div>
                        <div className="flex flex-col gap-4 bg-white/5 p-4 rounded-xl border border-white/5">
                            <Field label="Stat 2 - Valeur" settingKey="hero_stat_2_value" />
                            <Field label="Stat 2 - Label" settingKey="hero_stat_2_label" />
                        </div>
                        <div className="flex flex-col gap-4 bg-white/5 p-4 rounded-xl border border-white/5">
                            <Field label="Stat 3 - Valeur" settingKey="hero_stat_3_value" />
                            <Field label="Stat 3 - Label" settingKey="hero_stat_3_label" />
                        </div>
                    </div>

                    {/* CINEMATIC VIDEO HUB */}
                    <div className="mt-8 p-6 bg-black/40 border border-white/10 rounded-2xl">
                        <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                            🎬 Identité Visuelle Cinématique (Hero)
                        </h3>
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                            <div className="flex flex-col gap-2">
                                <label className="text-sm text-gray-400">Vidéo Principale (MP4, WebM)</label>
                                <VideoUploader
                                    currentValue={settings["hero_video"] || ""}
                                    onUpload={(url) => save("hero_video", url)}
                                />
                                <p className="text-xs text-white/40 font-mono mt-2">La vidéo remplacera l'image si elle est fournie. Recommandé : 1920x1080 sans son.</p>
                            </div>
                            <div>
                                <ImageField label="Image de Secours (Fallback)" settingKey="hero_image" />
                            </div>
                        </div>
                    </div>

                    <Field label="Marquee (séparés par virgules)" settingKey="marquee_items" type="textarea" />
                </div>
            </div>

            <div style={{ background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: "var(--radius)", padding: "32px", position: "relative", overflow: "hidden" }}>
                <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: "3px", background: "linear-gradient(90deg, #E2E8F0, var(--accent))" }} />
                <h2 className="text-xl font-bold mb-6 flex items-center gap-3">
                    <span style={{ width: "36px", height: "36px", borderRadius: "10px", background: "linear-gradient(135deg, #E2E8F0, var(--accent))", display: "inline-flex", alignItems: "center", justifyContent: "center", fontSize: "18px" }}>💠</span>
                    Univers Polymath (Images)
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <ImageField label="Art & Design" settingKey="polymath_image_art" />
                    <ImageField label="Festivals & Events" settingKey="polymath_image_event" />
                    <ImageField label="Audio Engineering" settingKey="polymath_image_sound" />
                    <ImageField label="Cyber & Tech" settingKey="polymath_image_tech" />
                </div>
            </div>

            <div style={{ background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: "var(--radius)", padding: "32px", position: "relative", overflow: "hidden" }}>
                <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: "3px", background: "linear-gradient(90deg, var(--gold), var(--accent))" }} />
                <h2 className="text-xl font-bold mb-6 flex items-center gap-3">
                    <span style={{ width: "36px", height: "36px", borderRadius: "10px", background: "linear-gradient(135deg, var(--gold), var(--accent))", display: "inline-flex", alignItems: "center", justifyContent: "center", fontSize: "18px" }}>👤</span>
                    Section À propos
                </h2>
                <div className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <Field label="Titre" settingKey="about_title" />
                        <Field label="Sous-titre" settingKey="about_subtitle" />
                    </div>
                    <Field label="Paragraphe 1" settingKey="about_bio_1" type="textarea" />
                    <Field label="Paragraphe 2" settingKey="about_bio_2" type="textarea" />
                    <Field label="Paragraphe 3" settingKey="about_bio_3" type="textarea" />
                    <ImageField label="Image À propos" settingKey="about_image" />
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="flex flex-col gap-4 bg-white/5 p-4 rounded-xl border border-white/5">
                            <Field label="Stat 1 - Valeur" settingKey="about_stat_1_value" />
                            <Field label="Stat 1 - Label" settingKey="about_stat_1_label" />
                        </div>
                        <div className="flex flex-col gap-4 bg-white/5 p-4 rounded-xl border border-white/5">
                            <Field label="Stat 2 - Valeur" settingKey="about_stat_2_value" />
                            <Field label="Stat 2 - Label" settingKey="about_stat_2_label" />
                        </div>
                    </div>
                </div>
            </div>

            <div style={{ background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: "var(--radius)", padding: "32px", position: "relative", overflow: "hidden" }}>
                <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: "3px", background: "linear-gradient(90deg, var(--emerald), var(--accent))" }} />
                <h2 className="text-xl font-bold mb-6 flex items-center gap-3">
                    <span style={{ width: "36px", height: "36px", borderRadius: "10px", background: "linear-gradient(135deg, var(--emerald), var(--accent))", display: "inline-flex", alignItems: "center", justifyContent: "center", fontSize: "18px" }}>📞</span>
                    Contact & Réseaux
                </h2>
                <div className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <Field label="Email" settingKey="contact_email" />
                        <Field label="Téléphone" settingKey="contact_phone" />
                    </div>
                    <Field label="Localisation" settingKey="contact_location" />
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                        <Field label="LinkedIn URL" settingKey="social_linkedin" />
                        <Field label="GitHub URL" settingKey="social_github" />
                        <Field label="Instagram URL" settingKey="social_instagram" />
                        <Field label="Twitter/X URL" settingKey="social_twitter" />
                        <Field label="Spotify URL" settingKey="social_spotify" />
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <Field label="Nom dans le footer" settingKey="footer_name" />
                        <Field label="Tagline footer" settingKey="footer_tagline" />
                    </div>
                </div>
            </div>
        </div>
    );
}


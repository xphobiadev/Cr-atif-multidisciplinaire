"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function AdminLoginPage() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const router = useRouter();

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError("");

        try {
            const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
            const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

            if (!supabaseUrl || !supabaseAnonKey) {
                // Dev mode - skip auth
                document.cookie = `sb-access-token=dev-mode; path=/; max-age=86400`;
                router.push("/admin");
                return;
            }

            const { createClient } = await import("@supabase/supabase-js");
            const supabase = createClient(supabaseUrl, supabaseAnonKey);

            const { data, error: authError } = await supabase.auth.signInWithPassword({
                email,
                password,
            });

            if (authError || !data.session) {
                setError("Email ou mot de passe incorrect.");
                return;
            }

            // Store token in cookie for middleware to read
            document.cookie = `sb-access-token=${data.session.access_token}; path=/; max-age=${60 * 60 * 24}; SameSite=Lax`;
            router.push("/admin");
            router.refresh();
        } catch {
            setError("Erreur de connexion. Réessayez.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={{
            minHeight: "100vh",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            background: "#0A0A0A",
            fontFamily: "var(--font-inter), system-ui, sans-serif",
        }}>
            <div style={{
                width: "100%",
                maxWidth: "420px",
                padding: "48px",
                background: "rgba(255,255,255,0.02)",
                border: "1px solid rgba(255,255,255,0.06)",
            }}>
                {/* Header */}
                <div style={{ textAlign: "center", marginBottom: "48px" }}>
                    <h1 style={{
                        fontFamily: "'Orange Avenue', system-ui, sans-serif",
                        fontSize: "36px",
                        fontWeight: 300,
                        color: "#F3F4F6",
                        marginBottom: "8px",
                        letterSpacing: "-0.02em",
                    }}>
                        Admin
                    </h1>
                    <p style={{
                        fontSize: "11px",
                        textTransform: "uppercase",
                        letterSpacing: "0.3em",
                        color: "rgba(255,255,255,0.35)",
                    }}>
                        Espace Privé
                    </p>
                </div>

                {/* Error */}
                {error && (
                    <div style={{
                        padding: "12px 16px",
                        marginBottom: "24px",
                        background: "rgba(220,38,38,0.1)",
                        border: "1px solid rgba(220,38,38,0.2)",
                        color: "#FCA5A5",
                        fontSize: "13px",
                        textAlign: "center",
                    }}>
                        {error}
                    </div>
                )}

                {/* Form */}
                <form onSubmit={handleLogin} style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
                    <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                        <label style={{
                            fontSize: "11px",
                            textTransform: "uppercase",
                            letterSpacing: "0.2em",
                            color: "rgba(255,255,255,0.4)",
                        }}>
                            Email
                        </label>
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                            placeholder="admin@example.com"
                            style={{
                                padding: "14px 16px",
                                background: "rgba(255,255,255,0.03)",
                                border: "1px solid rgba(255,255,255,0.08)",
                                color: "#F3F4F6",
                                fontSize: "14px",
                                outline: "none",
                                transition: "border-color 0.3s",
                            }}
                            onFocus={(e) => e.target.style.borderColor = "rgba(255,255,255,0.2)"}
                            onBlur={(e) => e.target.style.borderColor = "rgba(255,255,255,0.08)"}
                        />
                    </div>

                    <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                        <label style={{
                            fontSize: "11px",
                            textTransform: "uppercase",
                            letterSpacing: "0.2em",
                            color: "rgba(255,255,255,0.4)",
                        }}>
                            Mot de passe
                        </label>
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                            placeholder="••••••••"
                            style={{
                                padding: "14px 16px",
                                background: "rgba(255,255,255,0.03)",
                                border: "1px solid rgba(255,255,255,0.08)",
                                color: "#F3F4F6",
                                fontSize: "14px",
                                outline: "none",
                                transition: "border-color 0.3s",
                            }}
                            onFocus={(e) => e.target.style.borderColor = "rgba(255,255,255,0.2)"}
                            onBlur={(e) => e.target.style.borderColor = "rgba(255,255,255,0.08)"}
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        style={{
                            marginTop: "12px",
                            padding: "16px",
                            background: loading ? "rgba(255,255,255,0.05)" : "rgba(255,255,255,0.95)",
                            color: loading ? "rgba(255,255,255,0.3)" : "#030303",
                            border: "none",
                            fontSize: "13px",
                            fontWeight: 600,
                            textTransform: "uppercase",
                            letterSpacing: "0.15em",
                            cursor: loading ? "wait" : "pointer",
                            transition: "all 0.4s cubic-bezier(0.16, 1, 0.3, 1)",
                        }}
                    >
                        {loading ? "Connexion..." : "Se connecter"}
                    </button>
                </form>

                {/* Footer */}
                <p style={{
                    textAlign: "center",
                    marginTop: "32px",
                    fontSize: "11px",
                    color: "rgba(255,255,255,0.2)",
                    letterSpacing: "0.1em",
                }}>
                    Mohamed Bouliani © 2026
                </p>
            </div>
        </div>
    );
}

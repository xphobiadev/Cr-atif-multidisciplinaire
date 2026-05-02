"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";

function useInView(threshold = 0.2) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => { const el = ref.current; if (!el) return; const obs = new IntersectionObserver(([e]) => e.isIntersecting && setInView(true), { threshold }); obs.observe(el); return () => obs.disconnect(); }, [threshold]);
  return { ref, inView };
}

export default function About({ settings }: { settings: Record<string, string> }) {
  const { ref, inView } = useInView();

  return (
    <section id="about" className="section" style={{ position: "relative" }}>
      <div className="ambient-glow" style={{ top: "10%", left: "-10%", width: "600px", height: "600px", background: "rgba(201,169,110,0.08)" }} />

      <div className="container">
        <div ref={ref} className="about-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1.1fr", gap: "48px", alignItems: "center", opacity: inView ? 1 : 0, transform: inView ? "translateY(0)" : "translateY(30px)", transition: "all 0.8s cubic-bezier(0.16, 1, 0.3, 1)" }}>

          {/* Photo side */}
          <div style={{ position: "relative" }}>
            <div style={{ padding: "4px", borderRadius: "var(--radius)", background: "linear-gradient(135deg, var(--gold), var(--rose))" }}>
              <div style={{ width: "100%", aspectRatio: "4/5", borderRadius: "calc(var(--radius) - 4px)", overflow: "hidden", background: "var(--bg-elevated)" }}>
                <img
                  src={settings.about_image || "/images/hero_portrait.png"}
                  alt="Mohamed Bouliani"
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
              </div>
            </div>

            {/* Badge 1 */}
            <div style={{ position: "absolute", top: "-16px", right: "-16px", width: "96px", height: "96px", borderRadius: "50%", background: "linear-gradient(135deg, var(--gold), var(--accent))", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", boxShadow: "0 8px 30px rgba(212,175,55,0.2)" }}>
              <span style={{ fontSize: "30px", fontWeight: 800, color: "#fff", lineHeight: 1 }}>{settings.about_stat_1_value || "5+"}</span>
              <span style={{ fontSize: "11px", fontWeight: 600, color: "rgba(255,255,255,0.8)", textTransform: "uppercase", textAlign: "center", padding: "0 4px" }}>{settings.about_stat_1_label || "ans"}</span>
            </div>

            {/* Badge 2 */}
            {(settings.about_stat_2_value) && (
              <div style={{ position: "absolute", bottom: "-16px", left: "-16px", width: "110px", height: "110px", borderRadius: "50%", background: "var(--bg-elevated)", border: "2px solid var(--border)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", boxShadow: "0 16px 40px rgba(0,0,0,0.5)" }}>
                <span style={{ fontSize: "26px", fontWeight: 800, color: "var(--text)", lineHeight: 1 }}>{settings.about_stat_2_value}</span>
                <span style={{ fontSize: "10px", fontWeight: 600, color: "var(--text-muted)", textTransform: "uppercase", textAlign: "center", padding: "0 4px", marginTop: "4px" }}>{settings.about_stat_2_label}</span>
              </div>
            )}
          </div>

          {/* Text side */}
          <div>
            <div className="label" style={{ marginBottom: "12px" }}>À propos</div>
            <h2 style={{ marginBottom: "12px", whiteSpace: "pre-line" }}>
              {settings.about_title || "Un esprit créatif,\ncinq disciplines."}
            </h2>
            {settings.about_subtitle && (
              <h3 style={{ fontSize: "20px", fontWeight: "600", color: "var(--accent)", marginBottom: "24px" }}>
                {settings.about_subtitle}
              </h3>
            )}

            <p style={{ fontSize: "18px", color: "var(--text-secondary)", lineHeight: 1.8, marginBottom: "24px", whiteSpace: "pre-line" }}>
              {settings.about_bio_1 || "Je suis Mohamed Bouliani, directeur créatif multidisciplinaire basé au Maroc. Je combine design graphique, production vidéo, motion graphics, ingénierie sonore et direction artistique d'événements pour créer des expériences complètes."}
            </p>

            <p style={{ fontSize: "16px", color: "var(--text-muted)", lineHeight: 1.8, marginBottom: "24px", whiteSpace: "pre-line" }}>
              {settings.about_bio_2 || "Chaque projet est une opportunité de repousser les limites. Du branding corporatif aux festivals, je transforme chaque brief en une expérience qui marque les esprits."}
            </p>

            {(settings.about_bio_3) && (
              <p style={{ fontSize: "16px", color: "var(--text-muted)", lineHeight: 1.8, marginBottom: "44px", whiteSpace: "pre-line" }}>
                {settings.about_bio_3}
              </p>
            )}

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px", marginBottom: "40px" }}>
              {[
                { icon: "🎨", title: "Design Graphique", desc: "Identité visuelle complète" },
                { icon: "🎬", title: "Vidéo & Motion", desc: "Montage, effets, animation" },
                { icon: "🎧", title: "DJ & Sound", desc: "Ingénierie sonore live" },
                { icon: "🎪", title: "Événementiel", desc: "Festivals & concerts" },
              ].map(item => (
                <div key={item.title} className="card" style={{ padding: "20px", display: "flex", gap: "14px", alignItems: "center" }}>
                  <span style={{ fontSize: "28px" }}>{item.icon}</span>
                  <div>
                    <div style={{ fontSize: "14px", fontWeight: 700, marginBottom: "2px" }}>{item.title}</div>
                    <div style={{ fontSize: "12px", color: "var(--text-muted)" }}>{item.desc}</div>
                  </div>
                </div>
              ))}
            </div>

            <Link href="#contact" className="btn-primary">
              Travaillons ensemble →
            </Link>
          </div>
        </div>
      </div>
      <style>{`@media (max-width: 960px) { .about-grid { grid-template-columns: 1fr !important; gap: 48px !important; } }`}</style>
    </section>
  );
}


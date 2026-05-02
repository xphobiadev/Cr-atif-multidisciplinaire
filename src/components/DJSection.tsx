"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";

interface GenreData { id: string; name: string; icon: string; color: string; }
interface EquipmentData { id: string; name: string; icon: string; }
interface PackageData { id: string; name: string; duration: string; includes: string; price: string; }

function useInView(threshold = 0.1) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => { const el = ref.current; if (!el) return; const obs = new IntersectionObserver(([e]) => e.isIntersecting && setInView(true), { threshold }); obs.observe(el); return () => obs.disconnect(); }, [threshold]);
  return { ref, inView };
}

export default function DJSection({ genres, equipment, packages }: { genres: GenreData[]; equipment: EquipmentData[]; packages: PackageData[] }) {
  const { ref, inView } = useInView();

  return (
    <section id="dj" className="section" style={{ background: "var(--bg-elevated)", position: "relative" }}>
      <div className="ambient-glow" style={{ top: "30%", left: "40%", width: "600px", height: "600px", background: "rgba(201,169,110,0.08)" }} />

      <div className="container" style={{ position: "relative", zIndex: 1 }}>

        <div style={{ textAlign: "center", marginBottom: "72px" }}>
          <div className="label" style={{ marginBottom: "20px" }}>Événementiel & DJ</div>
          <h2 style={{ fontSize: "clamp(36px, 4.5vw, 56px)", marginBottom: "20px" }}>
            L&apos;architecture <span style={{ background: "linear-gradient(135deg, var(--gold), var(--rose))", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>Sonore</span>.
          </h2>
          <p style={{ fontSize: "18px", color: "var(--text-secondary)", maxWidth: "560px", margin: "0 auto", lineHeight: 1.7 }}>
            Créer la bonne atmosphère exige la même précision que le design.
          </p>
        </div>

        <div ref={ref} className="dj-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1.5fr", gap: "32px", opacity: inView ? 1 : 0, transform: inView ? "translateY(0)" : "translateY(30px)", transition: "all 0.8s cubic-bezier(0.16, 1, 0.3, 1)" }}>

          {/* Left Column */}
          <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>

            {/* Genres */}
            {genres.length > 0 && (
              <div className="card">
                <h3 style={{ fontSize: "20px", fontWeight: 700, marginBottom: "24px", display: "flex", alignItems: "center", gap: "10px" }}>
                  <span style={{ fontSize: "24px" }}>🎵</span> Spectre Sonore
                </h3>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
                  {genres.map(genre => (
                    <span key={genre.id} style={{ background: "var(--accent-soft)", border: "1px solid var(--border-hover)", borderRadius: "100px", padding: "8px 16px", fontSize: "14px", color: "var(--accent-hover)", fontWeight: 500 }}>
                      {genre.name}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Equipment */}
            {equipment.length > 0 && (
              <div className="card">
                <h3 style={{ fontSize: "20px", fontWeight: 700, marginBottom: "24px", display: "flex", alignItems: "center", gap: "10px" }}>
                  <span style={{ fontSize: "24px" }}>🎛️</span> Rider Technique
                </h3>
                <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "14px" }}>
                  {equipment.map(eq => (
                    <li key={eq.id} style={{ display: "flex", alignItems: "center", gap: "14px", color: "var(--text-secondary)", fontSize: "15px" }}>
                      <div style={{ background: "var(--accent)", width: "8px", height: "8px", borderRadius: "50%", boxShadow: "0 0 10px var(--accent-glow)", flexShrink: 0 }} />
                      {eq.name}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* Right Column — Packages */}
          <div className="card">
            <h3 style={{ fontSize: "24px", fontWeight: 700, marginBottom: "32px", display: "flex", alignItems: "center", gap: "12px" }}>
              <span style={{ fontSize: "28px" }}>💎</span> Forfaits & Prestations
            </h3>

            <div style={{ display: "flex", flexDirection: "column", gap: "28px" }}>
              {packages.map((pkg, i) => (
                <div key={pkg.id} style={{ borderBottom: i === packages.length - 1 ? "none" : "1px solid var(--border)", paddingBottom: i === packages.length - 1 ? "0" : "28px" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: "16px", marginBottom: "14px" }}>
                    <div>
                      <h4 style={{ fontSize: "20px", fontWeight: 700, marginBottom: "6px" }}>{pkg.name}</h4>
                      <div style={{ color: "var(--accent)", fontSize: "13px", fontWeight: 600, letterSpacing: "1px", textTransform: "uppercase" }}>{pkg.duration}</div>
                    </div>
                    <div style={{
                      background: "linear-gradient(135deg, var(--accent-soft), rgba(224,191,184,0.1))",
                      border: "1px solid var(--border-hover)",
                      padding: "10px 24px",
                      borderRadius: "100px",
                      color: "var(--text)",
                      fontWeight: 700,
                      fontSize: "18px",
                    }}>
                      {pkg.price}
                    </div>
                  </div>
                  <p style={{ color: "var(--text-secondary)", fontSize: "15px", lineHeight: 1.7 }}>{pkg.includes}</p>
                </div>
              ))}
            </div>

            <div style={{ marginTop: "32px" }}>
              <Link href="#contact" className="btn-primary" style={{ width: "100%", justifyContent: "center" }}>
                Réserver une date →
              </Link>
            </div>
          </div>

        </div>
      </div>

      <style>{`@media (max-width: 768px) { .dj-grid { grid-template-columns: 1fr !important; } }`}</style>
    </section>
  );
}


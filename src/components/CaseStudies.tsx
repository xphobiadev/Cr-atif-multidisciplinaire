"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";

interface ProjectData { id: string; title: string; category: string; tags: string; image: string; problem: string; solution: string; result: string; }

function useInView(threshold = 0.1) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => { const el = ref.current; if (!el) return; const obs = new IntersectionObserver(([e]) => e.isIntersecting && setInView(true), { threshold }); obs.observe(el); return () => obs.disconnect(); }, [threshold]);
  return { ref, inView };
}

export default function CaseStudies({ projects }: { projects: ProjectData[] }) {
  const { ref, inView } = useInView();

  if (!projects.length) return null;

  return (
    <section className="section" style={{ background: "var(--bg-elevated)", position: "relative" }}>

      <div className="container" style={{ position: "relative", zIndex: 1 }}>

        <div style={{ textAlign: "center", marginBottom: "40px" }}>
          <div className="label" style={{ marginBottom: "12px" }}>Études de cas</div>
          <h2 style={{ marginBottom: "12px" }}>
            Impact <span style={{ background: "linear-gradient(135deg, var(--gold), var(--rose))", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>Global</span>
          </h2>
          <p style={{ fontSize: "15px", color: "var(--text-secondary)", maxWidth: "520px", margin: "0 auto", lineHeight: 1.7 }}>
            Des projets concrets avec des résultats mesurables.
          </p>
        </div>

        <div ref={ref} style={{ display: "flex", flexDirection: "column", gap: "48px" }}>
          {projects.map((p, i) => (
            <div key={p.id} className="card case-study-card" style={{
              padding: 0,
              overflow: "hidden",
              opacity: inView ? 1 : 0,
              transform: inView ? "translateY(0)" : "translateY(30px)",
              transition: `all 0.7s cubic-bezier(0.16, 1, 0.3, 1) ${i * 0.15}s`,
            }}>
              <div className="case-study-inner" style={{ display: "grid", gridTemplateColumns: "1fr 1.2fr", minHeight: "400px" }}>

                {/* Image */}
                <div style={{ position: "relative", overflow: "hidden" }}>
                  <img
                    src={p.image}
                    alt={p.title}
                    loading="lazy"
                    style={{ width: "100%", height: "100%", objectFit: "cover", transition: "transform 0.7s ease" }}
                    onMouseEnter={e => e.currentTarget.style.transform = "scale(1.06)"}
                    onMouseLeave={e => e.currentTarget.style.transform = "scale(1)"}
                  />
                  <div style={{ position: "absolute", top: "16px", left: "16px", background: "rgba(0,0,0,0.6)", backdropFilter: "blur(12px)", padding: "6px 14px", borderRadius: "100px", fontSize: "12px", fontWeight: 600, color: "var(--gold)", border: "1px solid rgba(255,255,255,0.08)" }}>
                    {p.category}
                  </div>
                </div>

                {/* Content */}
                <div style={{ padding: "40px", display: "flex", flexDirection: "column", justifyContent: "center" }}>
                  <h3 style={{ fontSize: "28px", fontWeight: 700, marginBottom: "8px", letterSpacing: "-0.02em" }}>{p.title}</h3>

                  <div style={{ display: "flex", gap: "8px", flexWrap: "wrap", marginBottom: "28px" }}>
                    {p.tags.split(",").slice(0, 4).map(tag => (
                      <span key={tag.trim()} style={{ fontSize: "12px", padding: "4px 12px", borderRadius: "100px", background: "var(--accent-soft)", color: "var(--accent-hover)", fontWeight: 500 }}>
                        {tag.trim()}
                      </span>
                    ))}
                  </div>

                  <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                    {[
                      { icon: "🎯", label: "Problème", text: p.problem },
                      { icon: "💡", label: "Solution", text: p.solution },
                      { icon: "📈", label: "Résultat", text: p.result },
                    ].map(item => (
                      <div key={item.label} style={{ display: "flex", gap: "12px", alignItems: "flex-start" }}>
                        <span style={{ fontSize: "18px", flexShrink: 0, marginTop: "2px" }}>{item.icon}</span>
                        <div>
                          <span style={{ fontSize: "12px", fontWeight: 700, color: "var(--accent)", textTransform: "uppercase", letterSpacing: "1px" }}>{item.label}</span>
                          <p style={{ fontSize: "14px", color: "var(--text-secondary)", lineHeight: 1.6, marginTop: "4px" }}>{item.text}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

              </div>
            </div>
          ))}
        </div>

      </div>

      <style>{`
        @media (max-width: 768px) {
          .case-study-inner { grid-template-columns: 1fr !important; }
          .case-study-inner > div:first-child { min-height: 250px; }
        }
      `}</style>
    </section>
  );
}


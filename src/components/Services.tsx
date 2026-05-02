"use client";
import { useEffect, useRef, useState } from "react";

interface ServiceData { id: string; title: string; description: string; icon: string; features: string | null; }

function useInView(threshold = 0.1) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => { const el = ref.current; if (!el) return; const obs = new IntersectionObserver(([e]) => e.isIntersecting && setInView(true), { threshold }); obs.observe(el); return () => obs.disconnect(); }, [threshold]);
  return { ref, inView };
}

const emojiMap: Record<string, string> = {
  design: "🎨", video: "🎬", motion: "✨", brand: "💎", event: "🎪", dj: "🎧", sound: "🔊", photo: "📸", code: "💻", web: "🌐",
  "fa-pen-ruler": "📐", "fa-trademark": "💎", "fa-hashtag": "📱", "fa-video": "🎬", "fa-camera": "📸", "fa-bullhorn": "📢", "fa-code": "💻", "fa-calendar": "🎪", "fa-headphones": "🎧"
};

export default function Services({ services }: { services: ServiceData[] }) {
  const { ref, inView } = useInView();

  return (
    <section id="services" className="section" style={{ background: "var(--bg-elevated)", position: "relative" }}>
      <div className="ambient-glow" style={{ top: "50%", right: "-20%", width: "600px", height: "600px", background: "rgba(201,169,110,0.06)" }} />

      <div className="container" style={{ position: "relative", zIndex: 1 }}>

        <div className="reveal" style={{ textAlign: "center", marginBottom: "40px" }}>
          <div className="label" style={{ marginBottom: "12px" }}>Expertise</div>
          <h2 style={{ marginBottom: "12px" }}>
            Mes <span style={{ background: "linear-gradient(135deg, var(--gold), var(--rose))", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>Compétences</span>
          </h2>
          <p style={{ fontSize: "15px", color: "var(--text-secondary)", maxWidth: "520px", margin: "0 auto", lineHeight: 1.7 }}>
            Un ensemble complet de compétences créatives et techniques pour donner vie à vos projets les plus ambitieux.
          </p>
        </div>

        <div ref={ref} style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(340px, 1fr))", gap: "24px" }}>
          {services.map((service, i) => (
            <div key={service.id} className="card reveal-scale" style={{
              display: "flex",
              flexDirection: "column",
            }}>

              <div style={{ width: "60px", height: "60px", borderRadius: "16px", background: "linear-gradient(135deg, var(--accent-soft), rgba(224,191,184,0.1))", border: "1px solid var(--border-hover)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "30px", marginBottom: "28px", flexShrink: 0 }}>
                {emojiMap[service.icon?.toLowerCase()] || (service.icon?.includes("fa-") ? "✦" : service.icon) || "✦"}
              </div>

              <h3 style={{ fontSize: "22px", fontWeight: 700, marginBottom: "14px" }}>{service.title}</h3>
              <p style={{ fontSize: "15px", color: "var(--text-secondary)", lineHeight: 1.7, flex: 1 }}>{service.description}</p>

              {service.features && service.features.trim().length > 0 && (
                <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "12px", marginTop: "28px", borderTop: "1px solid var(--border)", paddingTop: "24px" }}>
                  {service.features.split(",")
                    .map(f => f.trim())
                    .filter(f => f.length > 0)
                    .slice(0, 4)
                    .map((f, fi) => (
                      <li key={fi} style={{ display: "flex", alignItems: "flex-start", gap: "12px", fontSize: "14px", color: "var(--text-muted)" }}>
                        <span style={{ color: "var(--emerald)", fontSize: "14px", fontWeight: 700, marginTop: "2px" }}>✓</span>
                        <span style={{ flex: 1 }}>{f}</span>
                      </li>
                    ))}
                </ul>
              )}
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}


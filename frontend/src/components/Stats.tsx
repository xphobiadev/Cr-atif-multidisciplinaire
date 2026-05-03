"use client";
import { useEffect, useRef, useState } from "react";
import CountUp from "react-countup";

interface StatData { id: string; label: string; value: string; suffix: string | null; }

function useInView(threshold = 0.2) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => { const el = ref.current; if (!el) return; const obs = new IntersectionObserver(([e]) => e.isIntersecting && setInView(true), { threshold }); obs.observe(el); return () => obs.disconnect(); }, [threshold]);
  return { ref, inView };
}

export default function Stats({ stats }: { stats: StatData[] }) {
  const { ref, inView } = useInView();

  if (!stats.length) return null;

  return (
    <section className="section" style={{ position: "relative", overflow: "hidden" }}>
      {/* Background */}
      <div style={{ position: "absolute", inset: 0, zIndex: 0 }}>
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, var(--bg) 0%, rgba(201,169,110,0.04) 50%, var(--bg) 100%)" }} />
      </div>

      <div className="container" style={{ position: "relative", zIndex: 1 }}>

        <div style={{ textAlign: "center", marginBottom: "36px" }}>
          <div className="label" style={{ marginBottom: "12px" }}>Chiffres clés</div>
          <h2 style={{ marginBottom: "12px" }}>
            Des résultats <span style={{ background: "linear-gradient(135deg, var(--accent), var(--gold))", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>mesurables</span>
          </h2>
        </div>

        <div ref={ref} style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: "24px" }}>
          {stats.map((stat, i) => (
            <div key={stat.id} className="card" style={{
              textAlign: "center",
              opacity: inView ? 1 : 0,
              transform: inView ? "translateY(0)" : "translateY(30px)",
              transition: `all 0.6s cubic-bezier(0.16, 1, 0.3, 1) ${i * 0.1}s`,
            }}>
              <div style={{
                fontSize: "clamp(40px, 5vw, 56px)",
                fontWeight: 800,
                background: "linear-gradient(135deg, var(--text), var(--accent))",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                marginBottom: "8px",
                letterSpacing: "-0.03em",
              }}>
                {inView ? <CountUp end={parseInt(stat.value.replace(/\D/g, '') || "0")} duration={2.5} /> : "0"}
                {stat.suffix || ""}
              </div>
              <div style={{ fontSize: "14px", color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "1px", fontWeight: 600 }}>
                {stat.label}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}


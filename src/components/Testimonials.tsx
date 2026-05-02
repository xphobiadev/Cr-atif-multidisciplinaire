"use client";
import { useEffect, useRef, useState } from "react";

interface TestimonialData { id: string; name: string; role: string; company: string | null; content: string; rating: number; }

function useInView(threshold = 0.1) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => { const el = ref.current; if (!el) return; const obs = new IntersectionObserver(([e]) => e.isIntersecting && setInView(true), { threshold }); obs.observe(el); return () => obs.disconnect(); }, [threshold]);
  return { ref, inView };
}

export default function Testimonials({ testimonials }: { testimonials: TestimonialData[] }) {
  const { ref, inView } = useInView();

  if (!testimonials.length) return null;

  return (
    <section className="section" style={{ background: "var(--bg-elevated)" }}>
      <div className="container">

        <div style={{ textAlign: "center", marginBottom: "36px" }}>
          <div className="label" style={{ marginBottom: "12px" }}>Témoignages</div>
          <h2 style={{ marginBottom: "12px" }}>Ce qu'ils disent</h2>
        </div>

        <div ref={ref} style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(340px, 1fr))", gap: "24px" }}>
          {testimonials.map((t, i) => (
            <div key={t.id} className="card" style={{
              opacity: inView ? 1 : 0,
              transform: inView ? "translateY(0)" : "translateY(30px)",
              transition: `all 0.6s cubic-bezier(0.16, 1, 0.3, 1) ${i * 0.1}s`,
              display: "flex",
              flexDirection: "column",
            }}>
              <div style={{ display: "flex", gap: "2px", marginBottom: "20px" }}>
                {[...Array(5)].map((_, idx) => (
                  <span key={idx} style={{ color: idx < t.rating ? "var(--gold)" : "var(--text-muted)", fontSize: "16px" }}>★</span>
                ))}
              </div>

              <p style={{ fontSize: "16px", color: "var(--text-secondary)", lineHeight: 1.7, flex: 1, fontStyle: "italic", marginBottom: "24px" }}>
                &ldquo;{t.content}&rdquo;
              </p>

              <div style={{ borderTop: "1px solid var(--border)", paddingTop: "16px", display: "flex", alignItems: "center", gap: "12px" }}>
                <div style={{ width: "40px", height: "40px", borderRadius: "50%", background: "var(--accent-soft)", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "var(--font-instrument), serif", fontWeight: 700, fontSize: "16px", color: "var(--accent)" }}>
                  {t.name.charAt(0)}
                </div>
                <div>
                  <div style={{ fontFamily: "var(--font-inter), sans-serif", fontSize: "15px", fontWeight: 600 }}>{t.name}</div>
                  <div style={{ fontSize: "13px", color: "var(--text-muted)" }}>{t.role}{t.company ? ` — ${t.company}` : ""}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}


"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";

interface ProjectData { id: string; title: string; subtitle: string; image: string; category: string; tags: string; }

function useInView(threshold = 0.1) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => { const el = ref.current; if (!el) return; const obs = new IntersectionObserver(([e]) => e.isIntersecting && setInView(true), { threshold }); obs.observe(el); return () => obs.disconnect(); }, [threshold]);
  return { ref, inView };
}

export default function Portfolio({ projects }: { projects: ProjectData[] }) {
  const { ref, inView } = useInView();

  const handleProjectHover = (e: React.MouseEvent<HTMLDivElement>, isEntering: boolean) => {
    const card = e.currentTarget;
    const image = card.querySelector("img") as HTMLImageElement;
    const overlay = card.querySelector(".project-overlay") as HTMLDivElement;

    if (isEntering) {
      gsap.to(image, { scale: 1.1, duration: 0.6, ease: "power2.out" });
      gsap.to(overlay, { opacity: 1, duration: 0.4, ease: "power2.out" });
      gsap.to(card, { y: -8, duration: 0.4, ease: "power2.out" });
    } else {
      gsap.to(image, { scale: 1, duration: 0.6, ease: "power2.out" });
      gsap.to(overlay, { opacity: 0, duration: 0.4, ease: "power2.out" });
      gsap.to(card, { y: 0, duration: 0.4, ease: "power2.out" });
    }
  };

  return (
    <section id="projects" className="section" style={{ position: "relative" }}>

      <div className="container">

        <div className="reveal" style={{ textAlign: "center", marginBottom: "40px" }}>
          <div className="label" style={{ marginBottom: "12px" }}>Portfolio</div>
          <h2 style={{ marginBottom: "12px" }}>
            Projets <span style={{ background: "linear-gradient(135deg, var(--gold), var(--rose))", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>Sélectionnés</span>
          </h2>
          <p style={{ fontSize: "15px", color: "var(--text-secondary)", maxWidth: "520px", margin: "0 auto", lineHeight: 1.7 }}>
            Chaque projet reflète une approche unique, de la conception à la livraison finale.
          </p>
        </div>

        <div ref={ref} style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(360px, 1fr))", gap: "28px" }}>
          {projects.map((project, i) => (
            <Link key={project.id} href={`/project/${project.id}`} style={{ textDecoration: "none" }}>
              <div
                className="card reveal project-card"
                style={{
                  padding: 0,
                  overflow: "hidden",
                }}
                onMouseEnter={(e) => handleProjectHover(e, true)}
                onMouseLeave={(e) => handleProjectHover(e, false)}
              >
                {/* Image Container */}
                <div style={{ width: "100%", aspectRatio: "16/10", overflow: "hidden", position: "relative" }}>
                  <img
                    src={project.image}
                    alt={project.title}
                    loading="lazy"
                    style={{ width: "100%", height: "100%", objectFit: "cover", transition: "transform 0.6s ease" }}
                  />

                  {/* Hover Overlay */}
                  <div
                    className="project-overlay"
                    style={{
                      position: "absolute",
                      inset: 0,
                      background: "linear-gradient(to top, rgba(18,16,14,0.9) 0%, transparent 50%)",
                      opacity: 0,
                      transition: "opacity 0.4s ease",
                      display: "flex",
                      alignItems: "flex-end",
                      padding: "24px",
                    }}
                  >
                    <span style={{
                      fontSize: "14px",
                      fontWeight: 600,
                      color: "#fff",
                      display: "flex",
                      alignItems: "center",
                      gap: "8px",
                    }}>
                      Voir le projet
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M5 12h14" />
                        <path d="M12 5l7 7-7 7" />
                      </svg>
                    </span>
                  </div>

                  {/* Category Pill */}
                  <div style={{
                    position: "absolute",
                    top: "16px",
                    left: "16px",
                    background: "rgba(0,0,0,0.7)",
                    backdropFilter: "blur(12px)",
                    padding: "8px 16px",
                    borderRadius: "100px",
                    fontSize: "12px",
                    fontWeight: 600,
                    color: "var(--gold)",
                    border: "1px solid rgba(255,255,255,0.1)",
                    zIndex: 2,
                  }}>
                    {project.category}
                  </div>
                </div>

                {/* Info */}
                <div style={{ padding: "28px", background: "var(--bg-card)", transition: "background 0.3s ease" }}>
                  <h3 style={{
                    fontSize: "22px",
                    fontWeight: 700,
                    marginBottom: "10px",
                    letterSpacing: "-0.01em",
                    transition: "color 0.3s ease",
                  }}>{project.title}</h3>
                  <p style={{ fontSize: "15px", color: "var(--text-secondary)", lineHeight: 1.6, marginBottom: "20px" }}>{project.subtitle}</p>

                  <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
                    {project.tags.split(",").slice(0, 3).map(tag => (
                      <span
                        key={tag.trim()}
                        style={{
                          fontSize: "12px",
                          padding: "6px 14px",
                          borderRadius: "100px",
                          background: "var(--accent-soft)",
                          color: "var(--accent-hover)",
                          fontWeight: 500,
                          border: "1px solid var(--border)",
                          transition: "all 0.3s ease",
                        }}
                      >
                        {tag.trim()}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>

      </div>
    </section>
  );
}


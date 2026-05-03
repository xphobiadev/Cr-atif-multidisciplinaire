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

  const MOCK_PROJECTS: ProjectData[] = [
    {
      id: "mock-1",
      title: "Nocturne Festival",
      subtitle: "Scénographie et identité visuelle pour un festival de musique électronique.",
      image: "https://images.unsplash.com/photo-1470229722913-7c090be5c010?q=80&w=2000&auto=format&fit=crop",
      category: "Événementiel",
      tags: "Scénographie, VJing, Identité",
    },
    {
      id: "mock-2",
      title: "Maison Noir",
      subtitle: "Branding de luxe et architecture web pour une marque de haute couture.",
      image: "https://images.unsplash.com/photo-1490114538077-0a7f8cb49891?q=80&w=2000&auto=format&fit=crop",
      category: "Branding",
      tags: "UI/UX, Direction Artistique",
    },
    {
      id: "mock-3",
      title: "Echo Studio",
      subtitle: "Ingénierie sonore et design acoustique pour un studio d'enregistrement.",
      image: "https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?q=80&w=2000&auto=format&fit=crop",
      category: "Audio",
      tags: "Acoustique, Mixage",
    }
  ];

  const displayProjects = projects.length > 0 ? projects : MOCK_PROJECTS;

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

        <div ref={ref} style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(360px, 1fr))", gap: "32px", padding: "10px" }}>
          {displayProjects.map((project, i) => (
            <Link key={project.id} href={`/project/${project.id}`} style={{ textDecoration: "none" }}>
              <div
                className="card reveal project-card group"
                style={{
                  padding: 0,
                  overflow: "hidden",
                  cursor: "none", // Since we use custom cursor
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
                      background: "linear-gradient(to top, rgba(10,10,10,0.95) 0%, rgba(10,10,10,0.4) 50%, transparent 100%)",
                      opacity: 0,
                      transition: "opacity 0.4s ease",
                      display: "flex",
                      alignItems: "flex-end",
                      padding: "32px",
                    }}
                  >
                    <span style={{
                      fontSize: "14px",
                      fontWeight: 600,
                      color: "var(--gold)",
                      display: "flex",
                      alignItems: "center",
                      gap: "10px",
                      letterSpacing: "0.1em",
                      textTransform: "uppercase"
                    }}>
                      Explorer le projet
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M5 12h14" />
                        <path d="M12 5l7 7-7 7" />
                      </svg>
                    </span>
                  </div>

                  {/* Category Pill */}
                  <div style={{
                    position: "absolute",
                    top: "20px",
                    left: "20px",
                    background: "rgba(10,10,10,0.6)",
                    backdropFilter: "blur(12px)",
                    padding: "8px 16px",
                    borderRadius: "4px",
                    fontSize: "11px",
                    fontWeight: 600,
                    textTransform: "uppercase",
                    letterSpacing: "0.15em",
                    color: "var(--gold)",
                    border: "1px solid rgba(212,165,116,0.2)",
                    zIndex: 2,
                  }}>
                    {project.category}
                  </div>
                </div>

                {/* Info */}
                <div style={{ padding: "32px", background: "#111", transition: "background 0.3s ease" }}>
                  <h3 style={{
                    fontSize: "24px",
                    fontWeight: 400,
                    marginBottom: "12px",
                    letterSpacing: "-0.01em",
                    fontFamily: '"Orange Avenue", system-ui, sans-serif',
                    transition: "color 0.3s ease",
                  }} className="group-hover:text-[var(--gold)]">{project.title}</h3>

                  <p style={{ fontSize: "15px", color: "var(--text-secondary)", lineHeight: 1.6, marginBottom: "24px", minHeight: "48px" }}>
                    {project.subtitle}
                  </p>

                  <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
                    {project.tags.split(",").slice(0, 3).map(tag => (
                      <span
                        key={tag.trim()}
                        style={{
                          fontSize: "12px",
                          fontFamily: "var(--font-inter), sans-serif",
                          padding: "6px 14px",
                          borderRadius: "4px",
                          background: "var(--accent-soft)",
                          color: "var(--text-secondary)",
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


"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";

interface GalleryItemData { id: string; title: string; image: string; category: string; }

const DEFAULT_CATEGORIES = [
  { id: "photography", title: "Photography", image: "/images/brand_7.jpg", slug: "photography", desc: "Instants capturés et retouches professionnelles" },
  { id: "video", title: "Video", image: "/images/brand_2.jpg", slug: "video", desc: "Productions cinématographiques et publicitaires" },
  { id: "motion", title: "Motion Graphics", image: "/images/brand_6.jpg", slug: "motion-graphics", desc: "Animation 2D, 3D et effets visuels avancés" },
  { id: "sound", title: "Sound Effects", image: "/images/brand_5.jpg", slug: "sound-effects", desc: "Design sonore immersif et mastering" },
  { id: "music", title: "Music", image: "/images/hero_background.png", slug: "music", desc: "Compositions originales et DJ Sets" }
];

function useInView(threshold = 0.1) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([e]) => e.isIntersecting && setInView(true), { threshold });
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return { ref, inView };
}

export default function Gallery({ items }: { items?: GalleryItemData[] }) {
  const { ref, inView } = useInView();

  // Priority to dynamic DB items: Group by unique category to prevent duplicate cards
  const uniqueCategoriesMap = new Map<string, typeof DEFAULT_CATEGORIES[0]>();

  if (items && items.length > 0) {
    items.forEach(item => {
      const slug = item.category.toLowerCase().replace(/\s+/g, '-');
      if (!uniqueCategoriesMap.has(slug)) {
        uniqueCategoriesMap.set(slug, {
          id: item.id,
          title: item.category.charAt(0).toUpperCase() + item.category.slice(1),
          image: item.image,
          slug: slug,
          desc: "Découvrez cette collection créative."
        });
      }
    });
  }

  const displayCategories = uniqueCategoriesMap.size > 0
    ? Array.from(uniqueCategoriesMap.values())
    : DEFAULT_CATEGORIES;

  return (
    <section className="section" style={{ position: "relative", background: "var(--bg)", overflow: "hidden" }} id="gallery">
      {/* Background ambient lighting for premium feel */}
      <div style={{ position: "absolute", top: "20%", left: "-10%", width: "40vw", height: "40vw", background: "radial-gradient(circle, rgba(201, 169, 110, 0.04) 0%, transparent 70%)", borderRadius: "50%", pointerEvents: "none" }} />
      <div style={{ position: "absolute", bottom: "10%", right: "-10%", width: "50vw", height: "50vw", background: "radial-gradient(circle, rgba(224, 191, 184, 0.04) 0%, transparent 70%)", borderRadius: "50%", pointerEvents: "none" }} />

      <div className="container" style={{ position: "relative", zIndex: 1 }}>
        <div style={{ textAlign: "center", marginBottom: "40px" }}>
          <div className="label" style={{ marginBottom: "12px" }}>Expertise</div>
          <h2 style={{ marginBottom: "12px", color: "#FFF" }}>
            Creative <span style={{ background: "linear-gradient(135deg, var(--gold), var(--rose))", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>Disciplines</span>
          </h2>
          <p style={{ color: "var(--text-muted)", fontSize: "15px", maxWidth: "520px", margin: "0 auto", lineHeight: 1.6 }}>
            Explore dedicated realms of creativity. Each discipline is crafted with passion and world-class aesthetic standards.
          </p>
        </div>

        <div ref={ref} className="gallery-grid">
          {displayCategories.map((cat, i) => (
            <Link key={cat.id} href={`/gallery/${cat.slug}`} className="gallery-card-wrapper" style={{
              opacity: inView ? 1 : 0,
              transform: inView ? "translateY(0)" : "translateY(40px)",
              transition: `all 0.8s cubic-bezier(0.16, 1, 0.3, 1) ${i * 0.1}s`,
            }}>
              <div className="gallery-card">
                {/* Background Image (Lazy Loaded, optimized) */}
                <div className="gallery-card-bg">
                  <img src={cat.image} alt={cat.title} className="gallery-image" loading="lazy" />
                  <div className="gallery-overlay"></div>
                </div>

                {/* Card Content Overlay */}
                <div className="gallery-content">
                  <div>
                    <h3 className="gallery-title">{cat.title}</h3>
                    <div className="gallery-desc">{cat.desc}</div>
                  </div>

                  <div className="gallery-action">
                    <span>Explorer la galerie</span>
                    <i className="fa-solid fa-arrow-right"></i>
                  </div>
                </div>

                {/* Premium Hover Glow Effect */}
                <div className="gallery-glow"></div>
              </div>
            </Link>
          ))}
        </div>
      </div>

      <style>{`
        .gallery-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 32px;
        }

        .gallery-card-wrapper {
          text-decoration: none;
          display: block;
        }

        /* Base Card Styling (Glassmorphism & Structure) */
        .gallery-card {
          position: relative;
          width: 100%;
          aspect-ratio: 4/5;
          border-radius: 20px;
          overflow: hidden;
          background: rgba(255,255,255,0.02);
          border: 1px solid rgba(255,255,255,0.08); /* Subtle glass edge */
          cursor: pointer;
          isolation: isolate; 
          transition: border-color 0.4s ease, box-shadow 0.4s ease;
        }

        .gallery-card-bg {
          position: absolute;
          inset: 0;
          z-index: 1;
        }

        .gallery-image {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.8s cubic-bezier(0.16, 1, 0.3, 1);
        }

        /* Dark overlay gradient to ensure text readability */
        .gallery-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(to top, rgba(18,16,14,0.95) 0%, rgba(18,16,14,0.4) 40%, rgba(18,16,14,0.1) 100%);
          transition: background 0.6s ease;
        }

        .gallery-content {
          position: relative;
          z-index: 3;
          height: 100%;
          display: flex;
          flex-direction: column;
          justify-content: flex-end;
          padding: 40px 32px;
        }

        .gallery-title {
          font-size: 28px;
          font-weight: 700;
          color: #FFF;
          margin-bottom: 12px;
          transform: translateY(24px);
          transition: transform 0.5s cubic-bezier(0.16, 1, 0.3, 1);
          text-shadow: 0 4px 20px rgba(0,0,0,0.5);
        }

        .gallery-desc {
          font-size: 15px;
          color: rgba(255,255,255,0.7);
          line-height: 1.5;
          transform: translateY(24px);
          opacity: 0;
          transition: all 0.5s cubic-bezier(0.16, 1, 0.3, 1);
          margin-bottom: 24px;
        }

        .gallery-action {
          display: inline-flex;
          align-items: center;
          gap: 12px;
          color: var(--accent);
          font-size: 14px;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 1.5px;
          opacity: 0;
          transform: translateY(24px);
          transition: all 0.5s cubic-bezier(0.16, 1, 0.3, 1) 0.05s;
        }

        /* Inner glowing element for luxurious lighting */
        .gallery-glow {
          position: absolute;
          inset: 0;
          z-index: 2;
          background: radial-gradient(circle at 50% 100%, rgba(201, 169, 110, 0.4), transparent 60%);
          opacity: 0;
          transition: opacity 0.6s ease;
          mix-blend-mode: color-dodge;
          pointer-events: none;
        }

        /* === HOVER ANIMATIONS === */
        .gallery-card:hover .gallery-image {
          transform: scale(1.1);
        }

        .gallery-card:hover .gallery-overlay {
          background: linear-gradient(to top, rgba(18,16,14,0.95) 0%, rgba(18,16,14,0.6) 40%, rgba(18,16,14,0.2) 100%);
        }

        .gallery-card:hover .gallery-title {
          transform: translateY(0);
        }

        .gallery-card:hover .gallery-desc, 
        .gallery-card:hover .gallery-action {
          transform: translateY(0);
          opacity: 1;
        }

        .gallery-card:hover .gallery-glow {
          opacity: 1;
        }
        
        .gallery-card:hover {
          border-color: rgba(255,255,255,0.3);
          box-shadow: 0 20px 50px rgba(0,0,0,0.6), 0 0 30px rgba(201, 169, 110, 0.15);
        }

        /* === RESPONSIVE RULES === */
        /* 2 Columns for Tablet */
        @media (max-width: 1024px) {
          .gallery-grid {
            grid-template-columns: repeat(2, 1fr);
            gap: 24px;
          }
        }

        /* 1 Column for Mobile */
        @media (max-width: 640px) {
          .gallery-grid {
            grid-template-columns: 1fr;
          }
          
          /* Show text immediately on mobile since hover doesn't exist natively */
          .gallery-title {
            transform: translateY(0);
          }
          .gallery-desc, .gallery-action {
            transform: translateY(0);
            opacity: 1;
            margin-bottom: 20px;
          }
          
          .gallery-card {
            aspect-ratio: 1 / 1;
          }
        }
      `}</style>
    </section>
  );
}


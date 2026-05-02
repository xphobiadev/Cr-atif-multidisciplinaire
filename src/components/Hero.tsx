"use client";
import { useEffect, useState, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";

export default function Hero({ settings }: { settings: Record<string, string> }) {
  const [mounted, setMounted] = useState(false);
  const heroRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!heroRef.current || !contentRef.current) return;

    // Initial Cinematic Entrance
    const tl = gsap.timeline();

    tl.fromTo(".hero-css-aura",
      { opacity: 0, scale: 0.8 },
      { opacity: 1, scale: 1, duration: 4, ease: "power2.out" }
    )
      .fromTo(".hero-subtitle-top",
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, ease: "power2.out" },
        "-=1.5"
      )
      .fromTo(".hero-headline",
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 1.2, ease: "power3.out" },
        "-=0.8"
      )
      .fromTo(".hero-subheadline",
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, ease: "power3.out" },
        "-=0.9"
      )
      .fromTo(".hero-description",
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, ease: "power2.out" },
        "-=0.7"
      )
      .fromTo(".hero-actions",
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, ease: "power2.out" },
        "-=0.8"
      );

    // Parallax on scroll
    const handleScroll = () => {
      const scrollY = window.scrollY;
      if (scrollY < window.innerHeight) {
        gsap.to(contentRef.current, {
          y: scrollY * 0.4,
          opacity: 1 - scrollY / (window.innerHeight * 0.8),
          duration: 0.5,
          ease: "power2.out",
        });

        gsap.to(".hero-video-wrapper", {
          y: scrollY * 0.2, // Move video slightly for parallax
          duration: 0.5,
          ease: "power2.out"
        });
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section ref={heroRef} id="hero" className="hero-premium-section">
      {/* ━━━━━━━━━━━━━━━━━━━━━━━━━
          CINEMATIC CSS AURA BACKGROUND
         ━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
      <div className="hero-video-wrapper">
        {settings.hero_video ? (
          <video
            src={settings.hero_video}
            autoPlay loop muted playsInline
            className="hero-background-video"
          />
        ) : settings.hero_image ? (
          <img
            src={settings.hero_image}
            alt="Hero Background"
            className="hero-background-image"
          />
        ) : null}
        <div className="hero-css-aura"></div>
        <div className="hero-video-overlay" />
      </div>

      {/* ━━━━━━━━━━━━━━━━━━━━━━━━━
          QUIET LUXURY CONTENT
         ━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
      <div className="container hero-content-container">
        <div
          ref={contentRef}
          className="hero-content"
          style={{ /* Initial state handled by GSAP */ }}
        >
          <span className="hero-subtitle-top">
            {settings.hero_status || "Creative Intelligence & Execution"}
          </span>

          <h1 className="hero-headline">
            {settings.hero_title_1 || "Mohamed Bouliani"}
          </h1>
          <h2 className="hero-subheadline">
            {settings.hero_title_2 || "Polymath Creative Director"}
          </h2>

          <p className="hero-description">
            {settings.hero_subtitle || "Une archéologie de projet, documentant l'intelligence créative, le processus et la maîtrise technique derrière chaque réalisation."}
          </p>

          <div className="hero-actions">
            <Link href="#polymath-grid" className="btn-primary" style={{ padding: "18px 48px", borderRadius: "0px", background: "var(--text)", color: "var(--bg)", border: "none" }}>
              Explorer
            </Link>
          </div>
        </div>
      </div>

      {/* ━━━━━━━━━━━━━━━━━━━━━━━━━
          SCOPED STYLES
         ━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
      <style>{`
        .hero-premium-section {
          position: relative;
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
          background: var(--bg);
          padding-top: 100px;
        }

        .hero-video-wrapper {
          position: absolute;
          inset: 0;
          z-index: 0;
          background: #0a0908;
        }

        .hero-background-image,
        .hero-background-video {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
          opacity: 0.25; 
          filter: grayscale(100%) contrast(1.1); 
          z-index: 1;
        }

        .hero-css-aura {
          position: absolute;
          inset: -20%;
          z-index: 2;
          background: 
            radial-gradient(circle at 50% 50%, rgba(255,0,110,0.18) 0%, transparent 50%),
            radial-gradient(circle at 20% 30%, rgba(139,92,246,0.15) 0%, transparent 40%),
            radial-gradient(circle at 80% 70%, rgba(255,0,110,0.12) 0%, transparent 40%);
          animation: floatAura 20s ease-in-out infinite alternate;
          filter: blur(40px);
          opacity: 0; /* Animated in by GSAP */
        }

        @keyframes floatAura {
          0% { transform: scale(1) translate(0, 0); }
          33% { transform: scale(1.05) translate(2%, 2%); }
          66% { transform: scale(0.95) translate(-2%, 1%); }
          100% { transform: scale(1) translate(1%, -2%); }
        }

        .hero-video-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(to bottom, rgba(0, 0, 0, 0.3) 0%, rgba(0, 0, 0, 0.95) 100%);
        }

        .hero-content-container {
          position: relative;
          z-index: 10;
          display: flex;
          justify-content: center;
          text-align: center;
          width: 100%;
        }

        .hero-content {
          max-width: 800px;
          display: flex;
          flex-direction: column;
          align-items: center;
        }

        .hero-subtitle-top {
          font-family: var(--font-mono), monospace;
          font-size: 14px;
          text-transform: uppercase;
          letter-spacing: 4px;
          color: var(--accent);
          margin-bottom: 2vw;
          border: 1px solid var(--accent);
          padding: 8px 20px;
          border-radius: 50px;
          background: var(--accent-soft);
          backdrop-filter: blur(10px);
        }

        .hero-headline {
          font-family: "Orange Avenue", "Orange Avenue Outline", system-ui, sans-serif;
          font-size: clamp(48px, 8vw, 110px);
          font-weight: 400;
          line-height: 1.05;
          margin-bottom: 1vw;
          color: var(--text);
          letter-spacing: 0.02em;
        }

        .hero-subheadline {
          font-family: var(--font-mono), monospace;
          font-size: clamp(20px, 3vw, 32px);
          font-weight: 300;
          color: var(--text-secondary);
          margin-bottom: 3vw;
        }

        .hero-description {
          font-family: "Orange Avenue", system-ui, sans-serif;
          font-size: clamp(16px, 1.5vw, 18px);
          line-height: 1.8;
          color: var(--text-muted);
          max-width: 580px;
          margin-bottom: 4vw;
        }

        .hero-actions {
          display: flex;
          gap: 20px;
        }

        .btn-primary {
          text-transform: uppercase;
          letter-spacing: 1px;
          transition: all 0.5s ease;
        }
        
        .btn-primary:hover {
          transform: translateY(-5px);
          box-shadow: 0 15px 30px rgba(0,0,0,0.3);
          background: var(--text-secondary) !important;
        }
      `}</style>
    </section >
  );
}


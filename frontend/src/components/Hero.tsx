"use client";
import { useEffect, useState, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";

export default function Hero({ settings }: { settings: Record<string, string> }) {
  const heroRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!heroRef.current || !contentRef.current) return;

    const tl = gsap.timeline({ delay: 0.3 });

    tl.fromTo(".hero-portrait-wrap",
      { opacity: 0, scale: 1.05 },
      { opacity: 1, scale: 1, duration: 1.8, ease: "power3.out" }
    )
      .fromTo(".hero-social-link",
        { x: -20, opacity: 0 },
        { x: 0, opacity: 1, duration: 0.6, stagger: 0.08, ease: "power3.out" },
        "-=1.2"
      )
      .fromTo(".hero-label-text",
        { y: 15, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, ease: "power3.out" },
        "-=1"
      )
      .fromTo(".hero-main-title",
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, duration: 1.2, ease: "power3.out" },
        "-=0.6"
      )
      .fromTo(".hero-desc",
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, ease: "power2.out" },
        "-=0.7"
      )
      .fromTo(".hero-cta",
        { y: 15, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, ease: "power2.out" },
        "-=0.5"
      )
      .fromTo(".hero-scroll-indicator",
        { opacity: 0 },
        { opacity: 1, duration: 0.8, ease: "power2.out" },
        "-=0.3"
      );

    // Parallax
    const handleScroll = () => {
      const scrollY = window.scrollY;
      if (scrollY < window.innerHeight) {
        gsap.to(contentRef.current, {
          y: scrollY * 0.3,
          opacity: 1 - scrollY / (window.innerHeight * 0.8),
          duration: 0.4,
          ease: "none",
        });
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const socials = [
    { label: "BEHANCE", href: settings.social_behance || "#" },
    { label: "DRIBBBLE", href: settings.social_dribbble || "#" },
    { label: "INSTAGRAM", href: settings.social_instagram || "#" },
    { label: "LINKEDIN", href: settings.social_linkedin || "#" },
  ];

  return (
    <section ref={heroRef} id="hero" className="hero-section">
      {/* Full-Screen Video Background */}
      <div className="hero-bg-media">
        {settings.hero_video ? (
          <video src={settings.hero_video} autoPlay loop muted playsInline className="hero-bg-fill" />
        ) : null}
        <div className="hero-bg-overlay" />
        <div className="hero-noise" />
      </div>

      {/* Scroll Indicator */}
      <div className="hero-scroll-indicator">
        <div className="scroll-line" />
        <span>SCROLL</span>
      </div>

      <style>{`
        .hero-section {
          position: relative;
          height: 100vh;
          min-height: 700px;
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
          background: #050505;
        }

        .hero-bg-media {
          position: absolute;
          inset: 0;
          z-index: 0;
        }

        .hero-bg-fill {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
          opacity: 0.7;
          filter: contrast(1.05) brightness(0.9) saturate(0.9);
        }

        .hero-bg-overlay {
          position: absolute;
          inset: 0;
          background: 
            radial-gradient(ellipse at center, rgba(5,5,5,0.1) 0%, rgba(5,5,5,0.6) 100%),
            linear-gradient(to top, rgba(10,10,10,0.8) 0%, transparent 20%);
        }

        .hero-noise {
          position: absolute;
          inset: 0;
          z-index: 1;
          background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
          opacity: 0.03;
          mix-blend-mode: overlay;
          pointer-events: none;
        }

        .hero-centered {
          position: relative;
          z-index: 10;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          text-align: center;
          min-height: 100vh;
          padding-top: 160px;
          padding-bottom: 60px;
        }

        .hero-social-bar {
          position: absolute;
          left: 0;
          top: 50%;
          transform: translateY(-50%);
          display: flex;
          flex-direction: column;
          gap: 24px;
          padding-left: 16px;
        }

        .hero-social-link {
          writing-mode: vertical-lr;
          transform: rotate(180deg);
          font-size: 10px;
          letter-spacing: 0.15em;
          color: var(--text-muted);
          text-decoration: none;
          font-family: var(--font-inter), sans-serif;
          transition: color 0.3s ease;
        }

        .hero-social-link:hover {
          color: var(--gold);
        }

        .hero-content {
          max-width: 900px;
          display: flex;
          flex-direction: column;
          align-items: center;
        }

        .hero-label-text {
          font-family: var(--font-inter), sans-serif;
          font-size: 12px;
          letter-spacing: 0.35em;
          color: var(--gold);
          margin-bottom: 32px;
          text-transform: uppercase;
          opacity: 0;
        }

        .hero-main-title {
          font-family: "Orange Avenue", system-ui, sans-serif;
          font-size: clamp(44px, 8vw, 100px);
          font-weight: 400;
          line-height: 1.05;
          color: var(--text);
          margin-bottom: 32px;
          opacity: 0;
          position: relative;
        }

        .hero-main-title::before {
          content: '';
          position: absolute;
          top: 50%;
          left: -10%;
          width: 120%;
          height: 120%;
          transform: translateY(-50%);
          background: radial-gradient(ellipse at center, rgba(212,165,116,0.06) 0%, transparent 70%);
          filter: blur(60px);
          z-index: -1;
          animation: glow-pulse 6s ease-in-out infinite;
        }

        .hero-title-accent {
          color: var(--gold);
          text-shadow: 0 0 80px rgba(212,165,116,0.2);
        }

        .hero-desc {
          font-family: var(--font-inter), sans-serif;
          font-size: 16px;
          line-height: 1.9;
          color: var(--text-secondary);
          max-width: 500px;
          margin-bottom: 44px;
          white-space: pre-line;
          opacity: 0;
        }

        .hero-cta {
          opacity: 0;
        }

        .hero-btn-primary {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          padding: 18px 44px;
          background: transparent;
          color: var(--text);
          border: 1px solid var(--gold);
          font-family: var(--font-inter), sans-serif;
          font-size: 13px;
          font-weight: 500;
          letter-spacing: 0.12em;
          text-decoration: none;
          transition: all 0.5s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .hero-btn-primary:hover {
          background: var(--gold);
          color: var(--bg);
          transform: translateY(-3px) scale(1.03);
          box-shadow: 0 16px 40px rgba(212,165,116,0.25), 0 0 0 2px rgba(212,165,116,0.15);
        }

        .hero-scroll-indicator {
          position: absolute;
          bottom: 40px;
          display: flex;
          align-items: center;
          gap: 12px;
          opacity: 0;
        }

        .scroll-line {
          width: 40px;
          height: 1px;
          background: var(--border-hover);
        }

        .hero-scroll-indicator span {
          font-family: var(--font-inter), sans-serif;
          font-size: 10px;
          letter-spacing: 0.2em;
          color: var(--text-muted);
        }

        @media (max-width: 960px) {
          .hero-social-bar { display: none; }
          .hero-main-title { font-size: clamp(36px, 10vw, 64px); }
          .hero-desc { font-size: 14px; max-width: 90%; }
        }
      `}</style>
    </section>
  );
}


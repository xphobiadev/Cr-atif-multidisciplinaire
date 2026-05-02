"use client";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Link from "next/link";

gsap.registerPlugin(ScrollTrigger);

const UNIVERSES = [
    {
        id: "art",
        title: "Art & Design",
        subtitle: "Brand Architecture, Editorial & Textiles",
        color: "#D4AF37",
        link: "#projects",
        icon: "◆",
        cssBg: "radial-gradient(circle at 20% 80%, rgba(212,175,55,0.15) 0%, transparent 60%), radial-gradient(circle at 80% 20%, rgba(212,175,55,0.1) 0%, transparent 50%)"
    },
    {
        id: "event",
        title: "Festivals & Events",
        subtitle: "Strategic Curation & Space Design",
        color: "#E0BFB8",
        link: "#dj",
        icon: "◆",
        cssBg: "radial-gradient(circle at 80% 80%, rgba(224,191,184,0.15) 0%, transparent 60%), radial-gradient(circle at 20% 20%, rgba(224,191,184,0.1) 0%, transparent 50%)"
    },
    {
        id: "sound",
        title: "Audio Engineering",
        subtitle: "Live Sound & Acoustic Systems",
        color: "#7BA68C",
        link: "#dj",
        icon: "◆",
        cssBg: "radial-gradient(circle at 50% 50%, rgba(123,166,140,0.15) 0%, transparent 70%), radial-gradient(circle at 0% 100%, rgba(123,166,140,0.1) 0%, transparent 50%)"
    },
    {
        id: "tech",
        title: "Cyber & Tech",
        subtitle: "Fullstack Engineering & Offensive Security",
        color: "#8A9BA8",
        link: "#services",
        icon: "◆",
        cssBg: "radial-gradient(circle at 100% 0%, rgba(138,155,168,0.15) 0%, transparent 60%), radial-gradient(circle at 0% 50%, rgba(138,155,168,0.1) 0%, transparent 50%)"
    }
];

export default function PolymathGrid({ settings = {} }: { settings?: Record<string, string> }) {
    const gridRef = useRef<HTMLDivElement>(null);
    const [hovered, setHovered] = useState<string | null>(null);

    useEffect(() => {
        if (!gridRef.current) return;

        const ctx = gsap.context(() => {
            gsap.fromTo(".polymath-card",
                { y: 60, opacity: 0 },
                {
                    y: 0,
                    opacity: 1,
                    stagger: 0.15,
                    duration: 1.2,
                    ease: "power3.out",
                    scrollTrigger: {
                        trigger: gridRef.current,
                        start: "top 85%",
                        toggleActions: "play none none reverse"
                    }
                }
            );
        }, gridRef);

        return () => ctx.revert();
    }, []);

    return (
        <section id="polymath-grid" className="section" ref={gridRef} style={{ position: "relative" }}>
            <div className="container">

                <div style={{ textAlign: "center", marginBottom: "64px" }}>
                    <h2 style={{ fontSize: "clamp(32px, 4.5vw, 56px)", marginBottom: "16px" }}>The Polymath Universe</h2>
                    <p className="label">
                        Quatre disciplines, une intelligence créative
                    </p>
                </div>

                <div className="polymath-grid-inner" style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "1px", background: "var(--border)" }}>
                    {UNIVERSES.map((universe, i) => (
                        <Link
                            href={universe.link}
                            key={universe.id}
                            className="polymath-card group"
                            style={{
                                position: "relative",
                                background: "var(--bg-elevated)",
                                padding: "64px 48px",
                                overflow: "hidden",
                                display: "flex",
                                flexDirection: "column",
                                justifyContent: "space-between",
                                height: "450px",
                                textDecoration: "none",
                                border: "1px solid var(--border)",
                                transition: "all 0.8s cubic-bezier(0.16, 1, 0.3, 1)",
                                transform: hovered === universe.id ? "translateY(-10px)" : "translateY(0)",
                                boxShadow: hovered === universe.id ? `0 20px 40px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.05)` : "0 0 0 transparent"
                            }}
                            onMouseEnter={() => setHovered(universe.id)}
                            onMouseLeave={() => setHovered(null)}
                        >
                            {/* Background Image OR CSS Abstract Premium Background */}
                            {settings[`polymath_image_${universe.id}`] ? (
                                <>
                                    <img
                                        src={settings[`polymath_image_${universe.id}`]}
                                        style={{
                                            position: "absolute",
                                            inset: 0,
                                            width: "100%",
                                            height: "100%",
                                            objectFit: "cover",
                                            zIndex: 0,
                                            opacity: hovered === universe.id ? 0.8 : 0.4,
                                            filter: hovered === universe.id ? "grayscale(40%) contrast(1.1)" : "grayscale(90%) contrast(1.2)",
                                            transition: "all 1.5s cubic-bezier(0.16, 1, 0.3, 1)",
                                            transform: hovered === universe.id ? "scale(1.05)" : "scale(1)"
                                        }}
                                        alt={universe.title}
                                    />
                                    {/* Cinematic Vignette Overlay for Text Legibility */}
                                    <div style={{
                                        position: "absolute",
                                        inset: 0,
                                        background: "linear-gradient(to top, rgba(3, 3, 5, 1) 0%, rgba(3, 3, 5, 0.5) 60%, transparent 100%)",
                                        zIndex: 0
                                    }} />
                                </>
                            ) : (
                                <div style={{
                                    position: "absolute",
                                    inset: 0,
                                    zIndex: 0,
                                    background: universe.cssBg,
                                    opacity: hovered === universe.id ? 1 : 0.4,
                                    transition: "opacity 1.5s cubic-bezier(0.16, 1, 0.3, 1), transform 1.5s ease",
                                    transform: hovered === universe.id ? "scale(1.1)" : "scale(1)"
                                }} />
                            )}

                            {/* Base Dark Background overlay */}
                            <div style={{ position: "absolute", inset: 0, background: "var(--bg-elevated)", zIndex: -2 }} />

                            {/* Premium Hover Glow (Radial) */}
                            <div
                                style={{
                                    position: "absolute",
                                    inset: 0,
                                    opacity: hovered === universe.id ? 1 : 0,
                                    background: `radial-gradient(circle at top right, ${universe.color}33 0%, transparent 60%)`,
                                    transition: "opacity 0.8s ease-out",
                                }}
                            />

                            {/* Oversized Number Watermark */}
                            <div style={{
                                position: "absolute",
                                top: "-20px",
                                right: "-10px",
                                fontSize: "180px",
                                fontFamily: '"Orange Avenue", system-ui, sans-serif',
                                color: "var(--text)",
                                opacity: 0.02,
                                lineHeight: 1,
                                userSelect: "none",
                                transition: "all 0.8s cubic-bezier(0.16, 1, 0.3, 1)",
                                transform: hovered === universe.id ? "scale(1.05) translate(-10px, 10px)" : "scale(1)",
                            }}>
                                {`0${i + 1}`}
                            </div>

                            <div style={{ position: "relative", zIndex: 1, display: "flex", justifyContent: "space-between", alignItems: "flex-start", width: "100%" }}>
                                <span style={{
                                    fontSize: "24px",
                                    color: hovered === universe.id ? universe.color : "var(--text-muted)",
                                    transition: "color 0.8s ease",
                                    textShadow: hovered === universe.id ? `0 0 20px ${universe.color}66` : "none"
                                }}>
                                    {universe.icon}
                                </span>
                            </div>

                            <div style={{ position: "relative", zIndex: 1, marginTop: "auto" }}>
                                <h3 style={{
                                    fontFamily: '"Orange Avenue", system-ui, sans-serif',
                                    fontSize: "clamp(24px, 2.5vw, 32px)",
                                    marginBottom: "16px",
                                    color: hovered === universe.id ? "var(--text)" : "var(--text-secondary)",
                                    transform: hovered === universe.id ? "translateY(-4px)" : "translateY(0)",
                                    transition: "all 0.8s cubic-bezier(0.16, 1, 0.3, 1)",
                                }}>
                                    {universe.title}
                                </h3>
                                <p style={{
                                    fontFamily: '"Orange Avenue", system-ui, sans-serif',
                                    fontSize: "15px",
                                    color: "var(--text-secondary)",
                                    opacity: hovered === universe.id ? 1 : 0.4,
                                    transform: hovered === universe.id ? "translateY(-4px)" : "translateY(0)",
                                    transition: "all 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.05s",
                                    lineHeight: 1.7,
                                    maxWidth: "90%"
                                }}>
                                    {universe.subtitle}
                                </p>
                            </div>

                            {/* Elevated Accent Line */}
                            <div
                                style={{
                                    position: "absolute",
                                    bottom: 0,
                                    left: 0,
                                    height: "3px",
                                    width: hovered === universe.id ? "100%" : "0%",
                                    background: `linear-gradient(90deg, ${universe.color}, transparent)`,
                                    transition: "width 0.8s cubic-bezier(0.16, 1, 0.3, 1)",
                                }}
                            />
                        </Link>
                    ))}
                </div>
            </div>
            <style>{`
                @media (max-width: 960px) { .polymath-grid-inner { grid-template-columns: 1fr 1fr !important; } }
                @media (max-width: 480px) { .polymath-grid-inner { grid-template-columns: 1fr !important; } .polymath-card { height: 280px !important; padding: 32px !important; } }
            `}</style>
        </section>
    );
}



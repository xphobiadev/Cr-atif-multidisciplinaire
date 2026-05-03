"use client";
import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";

const links = [
  { label: "Home", href: "#hero" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Work", href: "#projects" },
  { label: "Stories", href: "#blog" },
  { label: "Contact", href: "#contact" },
];

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const navRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  useEffect(() => {
    if (menuOpen) {
      gsap.fromTo(
        ".mobile-nav-item",
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.5, stagger: 0.1, ease: "power3.out" }
      );
    }
  }, [menuOpen]);

  return (
    <>
      <nav
        ref={navRef}
        role="navigation"
        aria-label="Main navigation"
        style={{
          position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
          padding: scrolled ? "12px 0" : "20px 0",
          background: scrolled
            ? "rgba(10, 10, 10, 0.92)"
            : "rgba(10, 10, 10, 0.7)",
          backdropFilter: "blur(20px) saturate(180%)",
          borderBottom: scrolled ? "1px solid rgba(255, 255, 255, 0.08)" : "1px solid rgba(255, 255, 255, 0.04)",
          transition: "all 0.4s cubic-bezier(0.16, 1, 0.3, 1)",
        }}
      >
        <div className="container" style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>

          <Link
            href="/"
            aria-label="Mohamed Bouliani - Home"
            style={{ textDecoration: "none", display: "flex", alignItems: "center", gap: "12px" }}
          >
            <div style={{
              width: "44px",
              height: "44px",
              borderRadius: "12px",
              background: "var(--gold)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontFamily: "var(--font-instrument)",
              fontWeight: 700,
              fontSize: "18px",
              color: "var(--bg)",
              boxShadow: "0 8px 24px rgba(212, 175, 55, 0.2)",
              transition: "all 0.4s cubic-bezier(0.16, 1, 0.3, 1)",
            }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "scale(1.05)";
                e.currentTarget.style.boxShadow = "0 12px 32px rgba(212, 175, 55, 0.3)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "scale(1)";
                e.currentTarget.style.boxShadow = "0 8px 24px rgba(212, 175, 55, 0.2)";
              }}
            >
              MB
            </div>
            <span style={{ fontFamily: "var(--font-instrument)", fontWeight: 600, fontSize: "18px", color: "var(--text)" }}>
              Mohamed Bouliani
            </span>
          </Link>

          {/* Desktop Links */}
          <ul className="desktop-links" style={{ display: "none", listStyle: "none", gap: "40px", alignItems: "center" }}>
            {links.map(l => (
              <li key={l.href}>
                <a
                  href={l.href}
                  aria-label={`Navigate to ${l.label}`}
                  style={{
                    color: "var(--text-secondary)",
                    textDecoration: "none",
                    fontSize: "14px",
                    fontWeight: 500,
                    transition: "all 0.3s ease",
                    position: "relative",
                    outline: "none",
                  }}
                  onFocus={(e) => {
                    e.currentTarget.style.color = "var(--text)";
                    e.currentTarget.style.outline = "2px solid var(--accent)";
                    e.currentTarget.style.outlineOffset = "2px";
                  }}
                  onBlur={(e) => {
                    e.currentTarget.style.color = "var(--text-secondary)";
                    e.currentTarget.style.outline = "none";
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.color = "var(--text)";
                    gsap.to(e.currentTarget, { y: -2, duration: 0.2 });
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.color = "var(--text-secondary)";
                    gsap.to(e.currentTarget, { y: 0, duration: 0.2 });
                  }}
                >
                  {l.label}
                </a>
              </li>
            ))}
            <li>
              <a
                href="#contact"
                aria-label="Contact me"
                className="btn-primary"
                style={{
                  padding: "12px 28px",
                  fontSize: "14px",
                  background: "var(--gold)",
                  color: "var(--bg)",
                  outline: "none",
                }}
                onFocus={(e) => {
                  e.currentTarget.style.outline = "2px solid var(--accent)";
                  e.currentTarget.style.outlineOffset = "2px";
                }}
                onBlur={(e) => {
                  e.currentTarget.style.outline = "none";
                }}
              >
                Me contacter
              </a>
            </li>
          </ul>

          {/* Mobile Menu Toggle */}
          <button
            className="mobile-menu-btn"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}
            style={{
              display: "none",
              background: "none",
              border: "none",
              cursor: "pointer",
              flexDirection: "column",
              gap: "6px",
              padding: "10px",
              borderRadius: "8px",
              transition: "background 0.3s ease",
              outline: "none",
            }}
            onFocus={(e) => {
              e.currentTarget.style.background = "rgba(255, 255, 255, 0.1)";
              e.currentTarget.style.outline = "2px solid var(--accent)";
              e.currentTarget.style.outlineOffset = "2px";
            }}
            onBlur={(e) => {
              e.currentTarget.style.background = "transparent";
              e.currentTarget.style.outline = "none";
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = "rgba(255, 255, 255, 0.05)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "transparent";
            }}
          >
            <span style={{
              width: "24px",
              height: "2px",
              background: "var(--text)",
              transition: "all 0.3s cubic-bezier(0.16, 1, 0.3, 1)",
              transform: menuOpen ? "rotate(45deg) translateY(8px)" : "none"
            }} />
            <span style={{
              width: "24px",
              height: "2px",
              background: "var(--text)",
              transition: "all 0.3s cubic-bezier(0.16, 1, 0.3, 1)",
              opacity: menuOpen ? 0 : 1
            }} />
            <span style={{
              width: "24px",
              height: "2px",
              background: "var(--text)",
              transition: "all 0.3s cubic-bezier(0.16, 1, 0.3, 1)",
              transform: menuOpen ? "rotate(-45deg) translateY(-8px)" : "none"
            }} />
          </button>
        </div>
      </nav>

      {/* Mobile Overlay */}
      {menuOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation menu"
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(18, 16, 14, 0.98)",
            backdropFilter: "blur(20px)",
            zIndex: 99,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "24px", textAlign: "center" }}>
            {links.map(l => (
              <li key={l.href} className="mobile-nav-item">
                <a
                  href={l.href}
                  aria-label={`Navigate to ${l.label}`}
                  onClick={() => setMenuOpen(false)}
                  style={{
                    color: "var(--text)",
                    textDecoration: "none",
                    fontSize: "32px",
                    fontFamily: "var(--font-instrument)",
                    fontWeight: 400,
                    transition: "color 0.3s ease",
                    outline: "none",
                  }}
                  onFocus={(e) => {
                    e.currentTarget.style.color = "var(--accent)";
                    e.currentTarget.style.outline = "2px solid var(--accent)";
                    e.currentTarget.style.outlineOffset = "2px";
                  }}
                  onBlur={(e) => {
                    e.currentTarget.style.color = "var(--text)";
                    e.currentTarget.style.outline = "none";
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.color = "var(--accent)"}
                  onMouseLeave={(e) => e.currentTarget.style.color = "var(--text)"}
                >
                  {l.label}
                </a>
              </li>
            ))}
            <li className="mobile-nav-item">
              <a
                href="#contact"
                aria-label="Contact me"
                onClick={() => setMenuOpen(false)}
                className="btn-primary"
                style={{
                  padding: "16px 40px",
                  fontSize: "16px",
                  display: "inline-block",
                  marginTop: "16px",
                  outline: "none",
                }}
                onFocus={(e) => {
                  e.currentTarget.style.outline = "2px solid var(--accent)";
                  e.currentTarget.style.outlineOffset = "2px";
                }}
                onBlur={(e) => {
                  e.currentTarget.style.outline = "none";
                }}
              >
                Me contacter
              </a>
            </li>
          </ul>
        </div>
      )}

      <style>{`
        @media (min-width: 768px) { .desktop-links { display: flex !important; } }
        @media (max-width: 767px) { .mobile-menu-btn { display: flex !important; } }
      `}</style>
    </>
  );
}


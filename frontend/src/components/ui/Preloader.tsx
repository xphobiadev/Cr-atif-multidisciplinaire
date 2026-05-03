"use client";
import { useEffect, useState } from "react";
import gsap from "gsap";

export default function Preloader() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => setLoading(false),
      });

      tl.fromTo(
        ".preloader-text",
        { y: 100, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, ease: "power3.out" }
      )
        .fromTo(
          ".preloader-bar",
          { width: "0%" },
          { width: "100%", duration: 1.5, ease: "power2.inOut" },
          "-=0.4"
        )
        .to(".preloader-text", { y: -100, opacity: 0, duration: 0.6, ease: "power3.in" })
        .to(
          ".preloader-bar",
          { scaleY: 0, duration: 0.8, ease: "power4.inOut", transformOrigin: "bottom" },
          "-=0.4"
        )
        .to(
          ".preloader-overlay",
          { scaleY: 0, duration: 0.8, ease: "power4.inOut", transformOrigin: "bottom" },
          "-=0.6"
        );
    });

    return () => ctx.revert();
  }, []);

  if (!loading) return null;

  return (
    <div className="preloader-overlay" style={{
      position: "fixed",
      inset: 0,
      background: "var(--bg)",
      zIndex: 9999,
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
    }}>
      <div className="preloader-text" style={{
        fontFamily: "var(--font-instrument)",
        fontSize: "clamp(24px, 4vw, 48px)",
        fontWeight: 400,
        color: "var(--text)",
        marginBottom: "40px",
        letterSpacing: "-0.02em",
      }}>
        Mohamed Bouliani
      </div>
      <div className="preloader-bar" style={{
        width: "200px",
        height: "2px",
        background: "linear-gradient(90deg, var(--gold), var(--rose))",
        borderRadius: "2px",
      }} />
    </div>
  );
}


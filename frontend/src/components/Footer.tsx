"use client";
import Link from "next/link";

export default function Footer({ settings }: { settings: Record<string, string> }) {
  const s = settings;

  return (
    <footer style={{ background: "var(--bg)", borderTop: "1px solid var(--border)" }}>
      <div className="container">

        {/* CTA Banner */}
        <div style={{ padding: "96px 0", textAlign: "center", borderBottom: "1px solid var(--border)", position: "relative" }}>
          <div className="ambient-glow" style={{ top: "50%", left: "50%", transform: "translate(-50%, -50%)", width: "600px", height: "400px", background: "rgba(201,169,110,0.08)" }} />
          <div style={{ position: "relative", zIndex: 1 }}>
            <h2 style={{ fontSize: "clamp(36px, 5vw, 60px)", marginBottom: "24px" }}>
              Prêt à créer quelque chose<br />
              <span style={{ background: "linear-gradient(135deg, var(--gold), var(--accent), var(--rose))", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>d&apos;extraordinaire</span> ?
            </h2>
            <p style={{ fontSize: "18px", color: "var(--text-secondary)", marginBottom: "40px", maxWidth: "500px", margin: "0 auto 40px", lineHeight: 1.7 }}>
              Parlons de votre prochain projet et construisons quelque chose d&apos;incroyable ensemble.
            </p>
            <a href={`mailto:${s.contact_email || "contact@bouliani.com"}`} className="btn-primary" style={{ fontSize: "18px", padding: "20px 52px" }}>
              Lancer la conversation →
            </a>
          </div>
        </div>

        {/* Footer Grid */}
        <div className="footer-grid" style={{ padding: "56px 0", display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr", gap: "56px" }}>

          <div>
            <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "20px" }}>
              <div style={{ width: "40px", height: "40px", borderRadius: "10px", background: "var(--gold)", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800, fontSize: "16px", color: "var(--bg)" }}>MB</div>
              <span style={{ fontWeight: 700, fontSize: "18px" }}>Mohamed Bouliani</span>
            </div>
            <p style={{ fontSize: "14px", color: "var(--text-muted)", lineHeight: 1.7, maxWidth: "300px" }}>
              Directeur créatif multidisciplinaire — design, vidéo, son et événementiel.
            </p>
          </div>

          <div>
            <div style={{ fontWeight: 700, fontSize: "14px", marginBottom: "20px", textTransform: "uppercase", letterSpacing: "1px", color: "var(--text-secondary)" }}>Navigation</div>
            <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "14px" }}>
              {[{ l: "Projets", h: "#projects" }, { l: "Services", h: "#services" }, { l: "À propos", h: "#about" }, { l: "Contact", h: "#contact" }].map(item => (
                <li key={item.l}><Link href={item.h} style={{ color: "var(--text-muted)", textDecoration: "none", fontSize: "14px", transition: "color 0.2s" }}
                  onMouseEnter={e => e.currentTarget.style.color = "var(--text)"}
                  onMouseLeave={e => e.currentTarget.style.color = "var(--text-muted)"}
                >{item.l}</Link></li>
              ))}
            </ul>
          </div>

          <div>
            <div style={{ fontWeight: 700, fontSize: "14px", marginBottom: "20px", textTransform: "uppercase", letterSpacing: "1px", color: "var(--text-secondary)" }}>Réseaux</div>
            <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "14px" }}>
              {["LinkedIn", "Instagram", "Behance"].map(l => (
                <li key={l}><a href={s[`social_${l.toLowerCase()}`] || "#"} style={{ color: "var(--text-muted)", textDecoration: "none", fontSize: "14px", transition: "color 0.2s" }}
                  onMouseEnter={e => e.currentTarget.style.color = "var(--accent)"}
                  onMouseLeave={e => e.currentTarget.style.color = "var(--text-muted)"}
                >{l}</a></li>
              ))}
            </ul>
          </div>

          <div>
            <div style={{ fontWeight: 700, fontSize: "14px", marginBottom: "20px", textTransform: "uppercase", letterSpacing: "1px", color: "var(--text-secondary)" }}>Contact</div>
            <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
              <div style={{ fontSize: "14px", color: "var(--text-muted)" }}>{s.contact_email || "contact@bouliani.com"}</div>
              <div style={{ fontSize: "14px", color: "var(--text-muted)" }}>{s.contact_phone || "+212 600 000 000"}</div>
              <div style={{ fontSize: "14px", color: "var(--text-muted)" }}>Maroc 🇲🇦</div>
            </div>
          </div>

        </div>

        {/* Copyright */}
        <div style={{ borderTop: "1px solid var(--border)", padding: "28px 0", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "16px" }}>
          <span style={{ fontSize: "13px", color: "var(--text-muted)" }}>© {new Date().getFullYear()} Mohamed Bouliani. Tous droits réservés.</span>
          <button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} style={{ background: "none", border: "none", color: "var(--accent)", cursor: "pointer", fontSize: "13px", fontWeight: 600, transition: "opacity 0.2s" }}
            onMouseEnter={e => e.currentTarget.style.opacity = "0.7"}
            onMouseLeave={e => e.currentTarget.style.opacity = "1"}
          >
            Retour en haut ↑
          </button>
        </div>

      </div>
      <style>{`@media (max-width: 768px) { .footer-grid { grid-template-columns: 1fr 1fr !important; gap: 40px !important; } } @media (max-width: 480px) { .footer-grid { grid-template-columns: 1fr !important; } }`}</style>
    </footer>
  );
}


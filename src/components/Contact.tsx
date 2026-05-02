"use client";
import { useRef, useState, useEffect } from "react";
import { submitContactMessage } from "@/app/actions";

function useInView(threshold = 0.2) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => { const el = ref.current; if (!el) return; const obs = new IntersectionObserver(([e]) => e.isIntersecting && setInView(true), { threshold }); obs.observe(el); return () => obs.disconnect(); }, [threshold]);
  return { ref, inView };
}

export default function Contact({ settings }: { settings: Record<string, string> }) {
  const { ref, inView } = useInView();
  const [formData, setFormData] = useState({ name: "", email: "", subject: "", message: "" });
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    try {
      await submitContactMessage(formData);
      setStatus("sent");
      setFormData({ name: "", email: "", subject: "", message: "" });
    } catch { setStatus("error"); }
  };

  const inputStyle: React.CSSProperties = {
    width: "100%", padding: "16px 20px", background: "var(--bg-card)", border: "1px solid var(--border)",
    borderRadius: "var(--radius-sm)", color: "var(--text)", fontSize: "15px",
    fontFamily: "var(--font-inter), sans-serif", outline: "none", transition: "border-color 0.3s, box-shadow 0.3s",
  };

  const focusStyle = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    e.currentTarget.style.borderColor = "var(--accent)";
    e.currentTarget.style.boxShadow = "0 0 0 3px var(--accent-glow)";
  };
  const blurStyle = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    e.currentTarget.style.borderColor = "var(--border)";
    e.currentTarget.style.boxShadow = "none";
  };

  return (
    <section id="contact" className="section" style={{ background: "var(--bg-elevated)", position: "relative" }}>

      <div className="container" style={{ position: "relative", zIndex: 1 }}>
        <div ref={ref} className="contact-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1.2fr", gap: "80px", opacity: inView ? 1 : 0, transform: inView ? "translateY(0)" : "translateY(30px)", transition: "all 0.8s ease" }}>

          {/* Info side */}
          <div>
            <div className="label" style={{ marginBottom: "20px" }}>Contact</div>
            <h2 style={{ fontSize: "clamp(32px, 4vw, 48px)", marginBottom: "24px" }}>
              Démarrons<br /><span style={{ background: "linear-gradient(135deg, var(--gold), var(--rose))", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>votre projet</span>.
            </h2>
            <p style={{ fontSize: "18px", color: "var(--text-secondary)", lineHeight: 1.8, marginBottom: "48px", maxWidth: "420px" }}>
              Que ce soit pour du branding, un clip vidéo, un festival ou une identité complète — parlons-en.
            </p>

            <div style={{ display: "flex", flexDirection: "column", gap: "28px" }}>
              <div className="card" style={{ padding: "24px", display: "flex", gap: "16px", alignItems: "center" }}>
                <div style={{ width: "48px", height: "48px", borderRadius: "12px", background: "var(--accent-soft)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "24px" }}>📧</div>
                <div>
                  <div style={{ fontSize: "12px", color: "var(--text-muted)", marginBottom: "4px", textTransform: "uppercase", letterSpacing: "1px" }}>Email</div>
                  <a href={`mailto:${settings.contact_email || "contact@bouliani.com"}`} style={{ color: "var(--text)", textDecoration: "none", fontSize: "16px", fontWeight: 600 }}>
                    {settings.contact_email || "contact@bouliani.com"}
                  </a>
                </div>
              </div>
              <div className="card" style={{ padding: "24px", display: "flex", gap: "16px", alignItems: "center" }}>
                <div style={{ width: "48px", height: "48px", borderRadius: "12px", background: "rgba(251,191,36,0.1)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "24px" }}>📱</div>
                <div>
                  <div style={{ fontSize: "12px", color: "var(--text-muted)", marginBottom: "4px", textTransform: "uppercase", letterSpacing: "1px" }}>Téléphone</div>
                  <span style={{ color: "var(--text)", fontSize: "16px", fontWeight: 600 }}>
                    {settings.contact_phone || "+212 600 000 000"}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Form side */}
          <div className="card" style={{ padding: "40px" }}>
            <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
                <div>
                  <label style={{ fontSize: "13px", color: "var(--text-muted)", display: "block", marginBottom: "8px", fontWeight: 600 }}>Nom</label>
                  <input type="text" required placeholder="Votre nom" value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })}
                    style={inputStyle} onFocus={focusStyle} onBlur={blurStyle} />
                </div>
                <div>
                  <label style={{ fontSize: "13px", color: "var(--text-muted)", display: "block", marginBottom: "8px", fontWeight: 600 }}>Email</label>
                  <input type="email" required placeholder="votre@email.com" value={formData.email} onChange={e => setFormData({ ...formData, email: e.target.value })}
                    style={inputStyle} onFocus={focusStyle} onBlur={blurStyle} />
                </div>
              </div>
              <div>
                <label style={{ fontSize: "13px", color: "var(--text-muted)", display: "block", marginBottom: "8px", fontWeight: 600 }}>Objet</label>
                <input type="text" required placeholder="De quoi s'agit-il ?" value={formData.subject} onChange={e => setFormData({ ...formData, subject: e.target.value })}
                  style={inputStyle} onFocus={focusStyle} onBlur={blurStyle} />
              </div>
              <div>
                <label style={{ fontSize: "13px", color: "var(--text-muted)", display: "block", marginBottom: "8px", fontWeight: 600 }}>Message</label>
                <textarea required rows={5} placeholder="Décrivez votre projet..." value={formData.message} onChange={e => setFormData({ ...formData, message: e.target.value })}
                  style={{ ...inputStyle, resize: "vertical" }} onFocus={focusStyle} onBlur={blurStyle} />
              </div>

              {status === "sent" && <div style={{ fontSize: "15px", padding: "16px", background: "rgba(52,211,153,0.1)", border: "1px solid var(--emerald)", borderRadius: "var(--radius-sm)", color: "var(--emerald)", fontWeight: 600, display: "flex", alignItems: "center", gap: "10px", animation: "float 2s ease-in-out infinite" }}>
                <span style={{ fontSize: "20px" }}>✓</span> Message envoyé avec succès ! Nous vous recontacterons bientôt.
              </div>}
              {status === "error" && <div style={{ fontSize: "15px", padding: "16px", background: "rgba(251,113,133,0.1)", border: "1px solid var(--rose)", borderRadius: "var(--radius-sm)", color: "var(--rose)", fontWeight: 600, display: "flex", alignItems: "center", gap: "10px" }}>
                <span style={{ fontSize: "20px" }}>⚠</span> Erreur, veuillez réessayer ou nous envoyer un email direct.
              </div>}

              <button type="submit" disabled={status === "sending"} className="btn-primary" style={{ width: "100%", justifyContent: "center", padding: "18px 36px", opacity: status === "sending" ? 0.6 : 1 }}>
                {status === "sending" ? "Envoi en cours..." : "Envoyer le message →"}
              </button>
            </form>
          </div>

        </div>
      </div>
      <style>{`@media (max-width: 960px) { .contact-grid { grid-template-columns: 1fr !important; gap: 40px !important; } form > div:first-child { grid-template-columns: 1fr !important; } }`}</style>
    </section>
  );
}


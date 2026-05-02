"use client";
import { useEffect, useState, useRef, useCallback } from "react";
import gsap from "gsap";

const COMMANDS = [
    { label: "Projets", section: "#projects", icon: "◆" },
    { label: "Études de cas", section: "#case-studies", icon: "◆" },
    { label: "Services", section: "#services", icon: "◆" },
    { label: "À propos", section: "#about", icon: "◆" },
    { label: "Galerie", section: "#gallery", icon: "◆" },
    { label: "Architecture Sonore", section: "#dj", icon: "◆" },
    { label: "Contact", section: "#contact", icon: "◆" },
    { label: "Polymath Universe", section: "#polymath-grid", icon: "◆" },
];

export default function CommandPalette() {
    const [open, setOpen] = useState(false);
    const [query, setQuery] = useState("");
    const [selectedIndex, setSelectedIndex] = useState(0);
    const overlayRef = useRef<HTMLDivElement>(null);
    const inputRef = useRef<HTMLInputElement>(null);

    const filtered = COMMANDS.filter((c) =>
        c.label.toLowerCase().includes(query.toLowerCase())
    );

    const handleOpen = useCallback(() => {
        setOpen(true);
        setQuery("");
        setSelectedIndex(0);
    }, []);

    const handleClose = useCallback(() => {
        if (overlayRef.current) {
            gsap.to(overlayRef.current, {
                opacity: 0,
                duration: 0.2,
                ease: "power2.in",
                onComplete: () => setOpen(false),
            });
        } else {
            setOpen(false);
        }
    }, []);

    const navigate = useCallback(
        (section: string) => {
            handleClose();
            setTimeout(() => {
                const el = document.querySelector(section);
                if (el) el.scrollIntoView({ behavior: "smooth" });
            }, 250);
        },
        [handleClose]
    );

    // Keyboard shortcut: Ctrl+K / Cmd+K
    useEffect(() => {
        const handler = (e: KeyboardEvent) => {
            if ((e.metaKey || e.ctrlKey) && e.key === "k") {
                e.preventDefault();
                if (open) handleClose();
                else handleOpen();
            }
            if (e.key === "Escape" && open) handleClose();
        };
        window.addEventListener("keydown", handler);
        return () => window.removeEventListener("keydown", handler);
    }, [open, handleOpen, handleClose]);

    // Focus input on open
    useEffect(() => {
        if (open && inputRef.current) {
            inputRef.current.focus();
            if (overlayRef.current) {
                gsap.fromTo(
                    overlayRef.current,
                    { opacity: 0 },
                    { opacity: 1, duration: 0.25, ease: "power2.out" }
                );
            }
        }
    }, [open]);

    // Arrow key navigation
    useEffect(() => {
        if (!open) return;
        const handler = (e: KeyboardEvent) => {
            if (e.key === "ArrowDown") {
                e.preventDefault();
                setSelectedIndex((prev) => Math.min(prev + 1, filtered.length - 1));
            } else if (e.key === "ArrowUp") {
                e.preventDefault();
                setSelectedIndex((prev) => Math.max(prev - 1, 0));
            } else if (e.key === "Enter" && filtered[selectedIndex]) {
                e.preventDefault();
                navigate(filtered[selectedIndex].section);
            }
        };
        window.addEventListener("keydown", handler);
        return () => window.removeEventListener("keydown", handler);
    }, [open, filtered, selectedIndex, navigate]);

    // Reset selection on query change
    useEffect(() => {
        setSelectedIndex(0);
    }, [query]);

    if (!open) return null;

    return (
        <div
            ref={overlayRef}
            onClick={handleClose}
            style={{
                position: "fixed",
                inset: 0,
                zIndex: 9000,
                background: "rgba(18, 16, 14, 0.80)",
                backdropFilter: "blur(12px)",
                display: "flex",
                alignItems: "flex-start",
                justifyContent: "center",
                paddingTop: "20vh",
            }}
        >
            <div
                onClick={(e) => e.stopPropagation()}
                style={{
                    width: "100%",
                    maxWidth: "560px",
                    background: "var(--bg-card)",
                    border: "1px solid var(--border-hover)",
                    borderRadius: "var(--radius)",
                    overflow: "hidden",
                    boxShadow: "0 40px 80px rgba(0, 0, 0, 0.5)",
                }}
            >
                {/* Search Input */}
                <div
                    style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "12px",
                        padding: "20px 24px",
                        borderBottom: "1px solid var(--border)",
                    }}
                >
                    <svg
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="var(--text-muted)"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    >
                        <circle cx="11" cy="11" r="8" />
                        <path d="M21 21l-4.35-4.35" />
                    </svg>
                    <input
                        ref={inputRef}
                        type="text"
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        placeholder="Naviguer vers..."
                        style={{
                            flex: 1,
                            background: "transparent",
                            border: "none",
                            outline: "none",
                            color: "var(--text)",
                            fontSize: "16px",
                            fontFamily: "var(--font-inter), sans-serif",
                        }}
                    />
                    <kbd
                        style={{
                            fontSize: "11px",
                            padding: "4px 8px",
                            borderRadius: "4px",
                            background: "var(--bg-elevated)",
                            border: "1px solid var(--border)",
                            color: "var(--text-muted)",
                            fontFamily: "var(--font-mono), monospace",
                        }}
                    >
                        ESC
                    </kbd>
                </div>

                {/* Results */}
                <div
                    style={{
                        maxHeight: "320px",
                        overflowY: "auto",
                        padding: "8px",
                    }}
                >
                    {filtered.length === 0 && (
                        <div
                            style={{
                                padding: "24px",
                                textAlign: "center",
                                color: "var(--text-muted)",
                                fontSize: "14px",
                            }}
                        >
                            Aucun résultat
                        </div>
                    )}
                    {filtered.map((cmd, i) => (
                        <button
                            key={cmd.section}
                            onClick={() => navigate(cmd.section)}
                            style={{
                                width: "100%",
                                display: "flex",
                                alignItems: "center",
                                gap: "14px",
                                padding: "14px 16px",
                                borderRadius: "var(--radius-sm)",
                                border: "none",
                                background:
                                    i === selectedIndex
                                        ? "var(--accent-soft)"
                                        : "transparent",
                                color:
                                    i === selectedIndex ? "var(--text)" : "var(--text-secondary)",
                                fontSize: "15px",
                                fontFamily: "var(--font-inter), sans-serif",
                                fontWeight: 500,
                                textAlign: "left",
                                transition: "all 0.15s ease",
                            }}
                            onMouseEnter={() => setSelectedIndex(i)}
                        >
                            <span
                                style={{
                                    color:
                                        i === selectedIndex
                                            ? "var(--accent)"
                                            : "var(--text-muted)",
                                    fontSize: "10px",
                                }}
                            >
                                {cmd.icon}
                            </span>
                            {cmd.label}
                            {i === selectedIndex && (
                                <span
                                    style={{
                                        marginLeft: "auto",
                                        fontSize: "12px",
                                        color: "var(--text-muted)",
                                    }}
                                >
                                    ↵
                                </span>
                            )}
                        </button>
                    ))}
                </div>

                {/* Footer hint */}
                <div
                    style={{
                        padding: "12px 24px",
                        borderTop: "1px solid var(--border)",
                        display: "flex",
                        gap: "16px",
                        fontSize: "12px",
                        color: "var(--text-muted)",
                    }}
                >
                    <span>↑↓ naviguer</span>
                    <span>↵ ouvrir</span>
                    <span>esc fermer</span>
                </div>
            </div>
        </div>
    );
}


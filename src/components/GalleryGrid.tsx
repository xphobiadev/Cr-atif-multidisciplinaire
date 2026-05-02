"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";

export interface GalleryItemData {
    id: string;
    title: string;
    image: string;
    category: string;
}

export default function GalleryGrid({ items }: { items: GalleryItemData[] }) {
    const gridRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!gridRef.current) return;
        const ctx = gsap.context(() => {
            gsap.from(".gallery-mockup", {
                y: 50,
                opacity: 0,
                stagger: 0.1,
                duration: 1.2,
                ease: "power2.out",
                scrollTrigger: {
                    trigger: gridRef.current,
                    start: "top 85%",
                }
            });
        }, gridRef);

        return () => ctx.revert();
    }, []);

    return (
        <div ref={gridRef} className="gallery-grid" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(360px, 1fr))", gap: "5vw" }}>
            {items.map(item => {
                const isVideo = item.image.match(/\.(mp4|webm|ogg)$/i);
                const isAudio = item.image.match(/\.(mp3|wav|ogg)$/i);

                // Add an intrinsic premium aesthetic depending on the category.
                // Examples: Textile (CLO 3D feel), Print (Environmental shadow constraints)
                const isTextile = item.category.toLowerCase().includes("textile") || item.category.toLowerCase().includes("apparel");

                return (
                    <div key={item.id} className="gallery-mockup group" style={{ perspective: "1000px" }}>
                        <div
                            className="mockup-frame relative w-full aspect-[4/5] overflow-hidden bg-bg-elevated transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
                            style={{
                                boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.5)",
                                borderRadius: isTextile ? "0px" : "4px", // Organic items lack precise borders
                                transformStyle: "preserve-3d"
                            }}
                        >
                            {isVideo ? (
                                <video src={item.image} autoPlay loop muted playsInline className="w-full h-full object-cover opacity-90 transition-all duration-700 group-hover:scale-105 group-hover:opacity-100" />
                            ) : isAudio ? (
                                <div className="flex flex-col items-center justify-center h-full w-full bg-bg-elevated p-6">
                                    <div className="text-accent text-5xl mb-6">
                                        <i className="fa-solid fa-waveform-lines"></i>
                                    </div>
                                    <audio src={item.image} controls className="w-full h-10 opacity-70 group-hover:opacity-100 transition-opacity" />
                                </div>
                            ) : (
                                <img
                                    src={item.image}
                                    alt={item.title}
                                    loading="lazy"
                                    className="w-full h-full object-cover transition-all duration-700 group-hover:scale-105"
                                    style={{
                                        filter: isTextile ? "contrast(1.05) saturate(1.1)" : "none" // mimic real 4k texture 
                                    }}
                                />
                            )}

                            {/* Inner Glass Reflection for realism */}
                            <div className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/5 to-white/0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                        </div>

                        <div className="mt-6 flex flex-col items-center text-center">
                            <span className="font-mono text-xs uppercase tracking-[0.2em] text-text-muted mb-2">
                                {item.category} {isTextile && "— Digital Twin"}
                            </span>
                            <h3 className="font-instrument text-2xl text-text group-hover:text-gold transition-colors duration-300">
                                {item.title}
                            </h3>
                        </div>
                    </div>
                );
            })}

            <style>{`
                .gallery-mockup:hover .mockup-frame {
                    transform: translateY(-8px) rotateX(2deg) rotateY(-2deg);
                    box-shadow: 20px 40px 60px rgba(0, 0, 0, 0.6);
                }
            `}</style>
        </div>
    );
}


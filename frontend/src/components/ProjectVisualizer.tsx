"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function ProjectVisualizer() {
    const visualizerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!visualizerRef.current) return;

        const bars = visualizerRef.current.children;
        const ctx = gsap.context(() => {
            Array.from(bars).forEach((bar, index) => {
                gsap.to(bar, {
                    height: () => Math.random() * 80 + 20 + "%",
                    duration: Math.random() * 0.3 + 0.1,
                    repeat: -1,
                    yoyo: true,
                    ease: "power1.inOut",
                    delay: index * 0.05
                });
            });
        }, visualizerRef);

        return () => ctx.revert();
    }, []);

    return (
        <div
            ref={visualizerRef}
            className="w-full h-full flex items-end gap-[2px] opacity-80"
        >
            {/* Generate 50 bars for the spectrum */}
            {Array.from({ length: 50 }).map((_, i) => (
                <div
                    key={i}
                    className="flex-1 bg-emerald/60 transition-colors"
                    style={{ height: "10%" }}
                />
            ))}
        </div>
    );
}


"use client";

import { useEffect, useRef, useState } from "react";

export default function AnimatedCounter({ value, label }: { value: string, label: string }) {
    const [count, setCount] = useState(0);
    const target = parseInt(value.replace(/[^0-9]/g, '')) || 0;
    const suffix = value.replace(/[0-9]/g, '');
    const ref = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const observer = new IntersectionObserver((entries) => {
            if (entries[0].isIntersecting) {
                let start = 0;
                const duration = 2000;
                const increment = target / (duration / 16);

                const animate = () => {
                    start += increment;
                    if (start < target) {
                        setCount(Math.ceil(start));
                        requestAnimationFrame(animate);
                    } else {
                        setCount(target);
                    }
                };
                requestAnimationFrame(animate);
                observer.disconnect();
            }
        }, { threshold: 0.1 });

        if (ref.current) observer.observe(ref.current);

        return () => observer.disconnect();
    }, [target]);

    return (
        <div ref={ref} className="flex flex-col">
            <div className="text-4xl lg:text-5xl font-black gradient-text tracking-tighter drop-shadow-[0_0_15px_rgba(0,240,255,0.3)]">
                {count}{suffix}
            </div>
            <div className="text-xs lg:text-sm text-gray-500 mt-2 font-bold uppercase tracking-[0.2em]">
                {label}
            </div>
        </div>
    );
}


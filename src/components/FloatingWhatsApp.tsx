"use client";
import { useState, useEffect } from "react";

export default function FloatingWhatsApp() {
    const [showTooltip, setShowTooltip] = useState(false);

    useEffect(() => {
        // Show tooltip after 5 seconds to grab attention without being immediately annoying
        const timer = setTimeout(() => {
            setShowTooltip(true);
        }, 5000);
        return () => clearTimeout(timer);
    }, []);

    return (
        <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-4 pointer-events-none">

            {/* Tooltip */}
            <div
                className={`pointer-events-auto bg-white text-black text-sm font-bold px-4 py-2 rounded-2xl rounded-br-none shadow-2xl shadow-green-500/20 transform transition-all duration-500 origin-bottom-right ${showTooltip ? "scale-100 opacity-100 translate-y-0" : "scale-50 opacity-0 translate-y-4"}`}
            >
                Discutons de votre projet ! 👋
            </div>

            {/* Button */}
            <a
                onClick={() => setShowTooltip(false)}
                href="https://wa.me/212600000000"
                target="_blank"
                rel="noreferrer"
                className="pointer-events-auto relative flex items-center justify-center w-16 h-16 bg-[#25D366] text-white rounded-full text-3xl shadow-[0_4px_20px_rgba(37,211,102,0.4)] hover:scale-110 hover:shadow-[0_4px_30px_rgba(37,211,102,0.6)] transition-all duration-300 group"
            >
                {/* Pulse Effect */}
                <div className="absolute inset-0 rounded-full animate-ping bg-[#25D366] opacity-40"></div>

                <i className="fa-brands fa-whatsapp relative z-10 group-hover:rotate-12 transition-transform"></i>
            </a>
        </div>
    );
}


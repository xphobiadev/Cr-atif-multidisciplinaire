"use client";

import { useState, useEffect, createContext, useContext, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface Toast {
    id: string;
    type: "success" | "error" | "info";
    message: string;
}

interface ToastContextValue {
    addToast: (type: Toast["type"], message: string) => void;
}

const ToastContext = createContext<ToastContextValue | null>(null);

export function useToast() {
    const ctx = useContext(ToastContext);
    if (!ctx) throw new Error("useToast must be used within ToastProvider");
    return ctx;
}

export function ToastProvider({ children }: { children: React.ReactNode }) {
    const [toasts, setToasts] = useState<Toast[]>([]);

    const addToast = useCallback((type: Toast["type"], message: string) => {
        const id = Math.random().toString(36).slice(2);
        setToasts((prev) => [...prev, { id, type, message }]);
    }, []);

    const removeToast = useCallback((id: string) => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
    }, []);

    return (
        <ToastContext.Provider value={{ addToast }}>
            {children}
            <div className="fixed bottom-6 right-6 z-[9999] flex flex-col gap-3">
                <AnimatePresence>
                    {toasts.map((toast) => (
                        <ToastItem key={toast.id} toast={toast} onDismiss={removeToast} />
                    ))}
                </AnimatePresence>
            </div>
        </ToastContext.Provider>
    );
}

function ToastItem({ toast, onDismiss }: { toast: Toast; onDismiss: (id: string) => void }) {
    useEffect(() => {
        const timer = setTimeout(() => onDismiss(toast.id), 4000);
        return () => clearTimeout(timer);
    }, [toast.id, onDismiss]);

    const colors = {
        success: "from-emerald-600/90 to-emerald-800/90 border-emerald-500/30",
        error: "from-red-600/90 to-red-800/90 border-red-500/30",
        info: "from-cyan-600/90 to-cyan-800/90 border-cyan-500/30",
    };

    const icons = {
        success: "✓",
        error: "✕",
        info: "ℹ",
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.95 }}
            className={`
        bg-gradient-to-r ${colors[toast.type]}
        border backdrop-blur-xl
        rounded-xl px-5 py-3
        text-white text-sm font-medium
        shadow-2xl shadow-black/30
        flex items-center gap-3
        min-w-[280px] max-w-[400px]
        cursor-pointer
      `}
            onClick={() => onDismiss(toast.id)}
        >
            <span className="text-lg">{icons[toast.type]}</span>
            <span>{toast.message}</span>
        </motion.div>
    );
}

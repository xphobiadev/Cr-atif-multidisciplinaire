"use client";

import { createContext, useContext, useState, useCallback, type ReactNode } from "react";
import en from "@/lib/i18n/en.json";
import fr from "@/lib/i18n/fr.json";

type Lang = "en" | "fr";
type TranslationMap = typeof en;

const translations: Record<Lang, TranslationMap> = { en, fr };

interface I18nContextValue {
    lang: Lang;
    setLang: (lang: Lang) => void;
    t: (path: string) => string;
}

const I18nContext = createContext<I18nContextValue | null>(null);

export function useI18n() {
    const ctx = useContext(I18nContext);
    if (!ctx) throw new Error("useI18n must be used within I18nProvider");
    return ctx;
}

export function I18nProvider({ children }: { children: ReactNode }) {
    const [lang, setLang] = useState<Lang>("en");

    const t = useCallback(
        (path: string): string => {
            const keys = path.split(".");
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            let value: any = translations[lang];
            for (const key of keys) {
                value = value?.[key];
            }
            return typeof value === "string" ? value : path;
        },
        [lang]
    );

    return (
        <I18nContext.Provider value={{ lang, setLang, t }}>
            {children}
        </I18nContext.Provider>
    );
}

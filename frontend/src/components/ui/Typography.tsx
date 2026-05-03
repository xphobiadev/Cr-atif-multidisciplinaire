import React from "react";

type HeadingLevel = "h1" | "h2" | "h3" | "h4";

interface TypographyProps {
    children: React.ReactNode;
    className?: string;
}

const headingStyles: Record<HeadingLevel, string> = {
    h1: "text-5xl md:text-7xl font-bold tracking-tight bg-gradient-to-r from-white to-white/60 bg-clip-text text-transparent",
    h2: "text-3xl md:text-5xl font-bold tracking-tight text-white",
    h3: "text-2xl md:text-3xl font-semibold text-white",
    h4: "text-xl md:text-2xl font-semibold text-white/90",
};

export function H1({ children, className = "" }: TypographyProps) {
    return <h1 className={`${headingStyles.h1} ${className}`}>{children}</h1>;
}

export function H2({ children, className = "" }: TypographyProps) {
    return <h2 className={`${headingStyles.h2} ${className}`}>{children}</h2>;
}

export function H3({ children, className = "" }: TypographyProps) {
    return <h3 className={`${headingStyles.h3} ${className}`}>{children}</h3>;
}

export function H4({ children, className = "" }: TypographyProps) {
    return <h4 className={`${headingStyles.h4} ${className}`}>{children}</h4>;
}

export function Body({ children, className = "" }: TypographyProps) {
    return (
        <p className={`text-base md:text-lg text-white/70 leading-relaxed ${className}`}>
            {children}
        </p>
    );
}

export function Caption({ children, className = "" }: TypographyProps) {
    return (
        <span className={`text-sm text-white/50 ${className}`}>
            {children}
        </span>
    );
}

export function Label({ children, className = "" }: TypographyProps) {
    return (
        <span className={`text-xs uppercase tracking-widest text-cyan-400 font-medium ${className}`}>
            {children}
        </span>
    );
}

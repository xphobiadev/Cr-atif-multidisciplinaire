"use client";

import React from "react";
import { motion, type HTMLMotionProps } from "framer-motion";

type CardVariant = "project" | "category" | "blog" | "default";

interface CardProps extends Omit<HTMLMotionProps<"div">, "children"> {
    variant?: CardVariant;
    children: React.ReactNode;
    hover?: boolean;
}

const variantClasses: Record<CardVariant, string> = {
    project:
        "bg-white/5 border border-white/10 backdrop-blur-md rounded-2xl overflow-hidden",
    category:
        "bg-gradient-to-br from-white/10 to-white/5 border border-white/10 backdrop-blur-md rounded-2xl p-6",
    blog:
        "bg-white/5 border border-white/10 backdrop-blur-md rounded-2xl overflow-hidden",
    default:
        "bg-white/5 border border-white/10 backdrop-blur-md rounded-2xl p-6",
};

export function Card({
    variant = "default",
    children,
    hover = true,
    className = "",
    ...props
}: CardProps) {
    return (
        <motion.div
            whileHover={hover ? { y: -4, scale: 1.01 } : undefined}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className={`
        transition-all duration-300
        ${hover ? "hover:border-white/20 hover:shadow-xl hover:shadow-cyan-500/5" : ""}
        ${variantClasses[variant]}
        ${className}
      `}
            {...props}
        >
            {children}
        </motion.div>
    );
}

// Sub-components for Card
Card.Image = function CardImage({
    src,
    alt,
    className = "",
}: {
    src: string;
    alt: string;
    className?: string;
}) {
    return (
        <div className={`relative overflow-hidden aspect-[16/10] ${className}`}>
            <img
                src={src}
                alt={alt}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
        </div>
    );
};

Card.Body = function CardBody({
    children,
    className = "",
}: {
    children: React.ReactNode;
    className?: string;
}) {
    return <div className={`p-5 ${className}`}>{children}</div>;
};

Card.Footer = function CardFooter({
    children,
    className = "",
}: {
    children: React.ReactNode;
    className?: string;
}) {
    return (
        <div className={`px-5 pb-5 pt-0 ${className}`}>{children}</div>
    );
};

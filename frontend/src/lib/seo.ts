import type { Metadata } from "next";

interface SEOOptions {
    title: string;
    description: string;
    path?: string;
    image?: string;
    type?: "website" | "article";
}

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://bouliani.com";
const SITE_NAME = "Mohamed Bouliani — Creative Portfolio";
const DEFAULT_IMAGE = "/og-image.jpg";

export function generateSEO({
    title,
    description,
    path = "",
    image,
    type = "website",
}: SEOOptions): Metadata {
    const url = `${BASE_URL}${path}`;
    const ogImage = image || `${BASE_URL}${DEFAULT_IMAGE}`;

    return {
        title: `${title} | ${SITE_NAME}`,
        description,
        openGraph: {
            title: `${title} | ${SITE_NAME}`,
            description,
            url,
            siteName: SITE_NAME,
            images: [
                {
                    url: ogImage,
                    width: 1200,
                    height: 630,
                    alt: title,
                },
            ],
            type,
            locale: "en_US",
        },
        twitter: {
            card: "summary_large_image",
            title: `${title} | ${SITE_NAME}`,
            description,
            images: [ogImage],
        },
        alternates: {
            canonical: url,
        },
        robots: {
            index: true,
            follow: true,
        },
    };
}

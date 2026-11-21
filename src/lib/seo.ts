import type { Metadata } from "next";

export const SITE_URL = "https://izhtech.com";
export const SITE_NAME = "Izh Tech";

// Fallback share image for pages that don't have their own.
// Ideally replace with a dedicated 1200x630 PNG/JPG made for social sharing.
export const DEFAULT_OG_IMAGE = {
    url: `${SITE_URL}/images/izhtech-homepage-hero.webp`,
    width: 734,
    height: 441,
    alt: "Izh Tech - software development and digital marketing",
};

interface SocialMetadataInput {
    title: string;
    description: string;
    /** Path of the page, e.g. "/contact" ("" or "/" for the home page). */
    path: string;
    image?: { url: string; width?: number; height?: number; alt?: string };
    type?: "website" | "article";
}

/**
 * Complete Open Graph + X (Twitter) card tags for a page.
 * Next.js replaces (does not merge) openGraph/twitter from parent layouts,
 * so each page needs the full set.
 */
export function socialMetadata({
    title,
    description,
    path,
    image = DEFAULT_OG_IMAGE,
    type = "website",
}: SocialMetadataInput): Pick<Metadata, "openGraph" | "twitter"> {
    const url = path && path !== "/" ? `${SITE_URL}${path}` : SITE_URL;

    return {
        openGraph: {
            title,
            description,
            url,
            siteName: SITE_NAME,
            type,
            images: [image],
        },
        twitter: {
            card: "summary_large_image",
            title,
            description,
            images: [image.url],
        },
    };
}

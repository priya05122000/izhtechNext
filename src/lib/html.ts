import { SITE_URL } from "./seo";

const SITE_HOST = new URL(SITE_URL).hostname;

function isExternal(href: string): boolean {
    if (!/^https?:\/\//i.test(href)) return false;
    try {
        const host = new URL(href).hostname.replace(/^www\./, "");
        return host !== SITE_HOST;
    } catch {
        return false;
    }
}

/**
 * Adds rel="nofollow noopener noreferrer" to external links in CMS HTML
 * (e.g. client websites in project notes) so they are not followed outlinks.
 * Links to izhtech.com and relative links are left unchanged.
 */
export function nofollowExternalLinks(html: string | null | undefined): string {
    if (!html) return "";

    return html.replace(/<a\b[^>]*>/gi, (tag) => {
        const href = tag.match(/\shref\s*=\s*["']([^"']*)["']/i)?.[1] ?? "";
        if (!isExternal(href)) return tag;

        const relMatch = tag.match(/\srel\s*=\s*["']([^"']*)["']/i);
        const rel = new Set(
            (relMatch?.[1] ?? "").split(/\s+/).filter(Boolean)
        );
        rel.add("nofollow");
        rel.add("noopener");
        rel.add("noreferrer");
        const relAttr = ` rel="${[...rel].join(" ")}"`;

        return relMatch
            ? tag.replace(relMatch[0], relAttr)
            : tag.replace(/^<a\b/i, `<a${relAttr}`);
    });
}

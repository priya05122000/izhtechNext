import { SITE_URL } from "@/src/lib/seo";

// BreadcrumbList for a page. "Home" is added first automatically;
// pass the remaining trail, e.g. [{ name: "Blog", path: "/blog" }, { name: post.title, path: `/blog/${slug}` }].
export function breadcrumbSchema(trail: { name: string; path: string }[]) {
    const items = [{ name: "Home", path: "" }, ...trail];

    return {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: items.map((item, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: item.name,
            item: `${SITE_URL}${item.path}`,
        })),
    };
}

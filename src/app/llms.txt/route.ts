// Serves /llms.txt, built from the CMS so new services, projects, posts and
// jobs are listed automatically. (Replaces the old static public/llms.txt.)

import { getAllBlogPosts } from "@/src/services/blogPostService";
import { getAllServices } from "@/src/services/mainService";
import { getAllProjects } from "@/src/services/projectService";
import { getAllJobs } from "@/src/services/JobService";
import { SITE_URL, cleanText, metaDescription } from "@/src/lib/seo";

export const revalidate = 3600;

interface CmsItem {
    slug?: string;
    title?: string;
    projectName?: string;
    shortNote?: string;
    metaDescription?: string;
    isActive?: boolean;
    status?: string;
    order?: number;
}

// "- [Title](url): summary" (summary kept to one short line)
function line(name: string | undefined, path: string, summary?: string) {
    const text = metaDescription(summary, "", 200);
    return `- [${cleanText(name)}](${SITE_URL}${path})${text ? `: ${text}` : ""}`;
}

function section(title: string, items: string[]) {
    return items.length ? `\n## ${title}\n\n${items.join("\n")}\n` : "";
}

export async function GET() {
    const [services, projects, blogs, jobs] = (await Promise.all([
        getAllServices(),
        getAllProjects(),
        getAllBlogPosts(),
        getAllJobs(),
    ])).map((list) => (Array.isArray(list) ? list : [])) as CmsItem[][];

    const body = `# Izh Tech

> Izh Tech is a digital solutions company offering website development, mobile app development, UI/UX design, branding, digital marketing, SEO services, e-commerce development, and custom software solutions.

- [Home](${SITE_URL}): Company overview and entry point
- [About](${SITE_URL}/about): Company background, team and clients
- [Services](${SITE_URL}/service): Full list of digital services offered
- [Projects](${SITE_URL}/project): Portfolio of client projects
- [Blog](${SITE_URL}/blog): Articles and insights from the Izh Tech team
- [Careers](${SITE_URL}/career): Open positions and hiring information
- [Contact](${SITE_URL}/contact): Ways to get in touch with Izh Tech
${section(
    "Services",
    services
        .filter((s) => s.slug && s.title && s.isActive !== false)
        .sort((a, b) => (a.order ?? 0) - (b.order ?? 0))
        .map((s) => line(s.title, `/service/${s.slug}`, s.shortNote))
)}${section(
    "Projects",
    projects
        .filter((p) => p.slug && p.projectName)
        .map((p) => line(p.projectName, `/project/${p.slug}`, p.metaDescription))
)}${section(
    "Blog posts",
    blogs
        .filter((b) => b.slug && b.title)
        .map((b) => line(b.title, `/blog/${b.slug}`, b.shortNote))
)}${section(
    "Open jobs",
    jobs
        .filter((j) => j.slug && j.title && j.status === "active")
        .map((j) => line(j.title, `/career/${j.slug}`, j.shortNote))
)}
## Contact

- Email: info@izhtech.com
`;

    return new Response(body, {
        headers: { "Content-Type": "text/plain; charset=utf-8" },
    });
}

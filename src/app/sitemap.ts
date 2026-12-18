// src/app/sitemap.ts

import { MetadataRoute } from "next";

import { getAllBlogPosts } from "@/src/services/blogPostService";

import { getAllServices } from "@/src/services/mainService";

import { getAllProjects } from "@/src/services/projectService";

import { getAllJobs } from "../services/JobService";

import { getAllClients } from "@/src/services/clientService";

import { getAllSiteInfo } from "@/src/services/siteInfoService";

import { getAllTestimonials } from "@/src/services/testimonialService";

import { getAllEmployees } from "@/src/services/employeeService";

// Last date each page's own code/copy changed (from `git log -1`).
// Update the matching entry when you edit a page's visible content.
const CODE_UPDATED = {
    home: "2026-12-16",
    about: "2026-12-16",
    contact: "2026-11-21",
    blog: "2026-11-21",
    service: "2026-11-21",
    project: "2026-11-21",
    career: "2026-12-16",
} as const;

async function safe<T>(fn: () => Promise<T>): Promise<T | null> {
    try {
        return await fn();
    } catch {
        return null;
    }
}

// Newest updatedAt/createdAt found in the given records (arrays, single
// objects or null), never earlier than the code date.
function latest(codeDate: string, ...sources: unknown[]): Date {
    let max = new Date(codeDate).getTime();
    const visit = (v: unknown) => {
        if (Array.isArray(v)) return v.forEach(visit);
        if (!v || typeof v !== "object") return;
        const r = v as { updatedAt?: string; createdAt?: string };
        const t = new Date(r.updatedAt || r.createdAt || 0).getTime();
        if (!Number.isNaN(t) && t > max) max = t;
    };
    sources.forEach(visit);
    return new Date(max);
}

interface SitemapEntry {
    slug: string;
    updatedAt?: string;
    createdAt?: string;
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {

    const baseUrl = process.env.NEXT_PUBLIC_FRONTEND_URL

    const [blogs, services, projects, careers, clients, siteInfo, testimonials, employees] =
        await Promise.all([
            getAllBlogPosts(),
            getAllServices(),
            getAllProjects(),
            getAllJobs(),
            safe(getAllClients),
            safe(getAllSiteInfo),
            safe(getAllTestimonials),
            safe(getAllEmployees),
        ]);

    // Each main page's date = the later of its last code change and the newest
    // CMS record it renders (same data sources as the page itself).
    const staticPages: MetadataRoute.Sitemap = [
        {
            url: `${baseUrl}`,
            lastModified: latest(CODE_UPDATED.home, services, clients, siteInfo, blogs, testimonials),
            changeFrequency: "daily",
            priority: 1,
        },

        {
            url: `${baseUrl}/about`,
            lastModified: latest(CODE_UPDATED.about, clients, projects, siteInfo, testimonials, employees),
            changeFrequency: "weekly",
            priority: 0.8,
        },

        {
            url: `${baseUrl}/contact`,
            lastModified: latest(CODE_UPDATED.contact, siteInfo, services),
            changeFrequency: "weekly",
            priority: 0.8,
        },

        {
            url: `${baseUrl}/blog`,
            lastModified: latest(CODE_UPDATED.blog, blogs),
            changeFrequency: "daily",
            priority: 0.9,
        },

        {
            url: `${baseUrl}/service`,
            lastModified: latest(CODE_UPDATED.service, services),
            changeFrequency: "weekly",
            priority: 0.8,
        },

        {
            url: `${baseUrl}/project`,
            lastModified: latest(CODE_UPDATED.project, projects),
            changeFrequency: "weekly",
            priority: 0.8,
        },

        {
            url: `${baseUrl}/career`,
            lastModified: latest(CODE_UPDATED.career, careers),
            changeFrequency: "weekly",
            priority: 0.8,
        },
    ];

    const blogPages: MetadataRoute.Sitemap =
        blogs?.map((blog: SitemapEntry) => ({
            url: `${baseUrl}/blog/${blog.slug}`,

            lastModified: new Date(
                blog.updatedAt || blog.createdAt || new Date()
            ),

            changeFrequency: "daily",

            priority: 0.7,
        })) || [];

    // Services

    const servicePages: MetadataRoute.Sitemap =
        services?.map((service: SitemapEntry) => ({
            url: `${baseUrl}/service/${service.slug}`,

            lastModified: new Date(
                service.updatedAt || service.createdAt || new Date()
            ),

            changeFrequency: "weekly",

            priority: 0.7,
        })) || [];

    // Projects

    const projectPages: MetadataRoute.Sitemap =
        projects?.map((project: SitemapEntry) => ({
            url: `${baseUrl}/project/${project.slug}`,

            lastModified: new Date(
                project.updatedAt || project.createdAt || new Date()
            ),

            changeFrequency: "weekly",

            priority: 0.7,
        })) || [];

    // Careers

    const careerPages: MetadataRoute.Sitemap =
        careers?.map((career: SitemapEntry) => ({
            url: `${baseUrl}/career/${career.slug}`,

            lastModified: new Date(
                career.updatedAt || career.createdAt || new Date()
            ),

            changeFrequency: "weekly",

            priority: 0.7,
        })) || [];

    return [
        ...staticPages,

        ...blogPages,

        ...servicePages,

        ...projectPages,

        ...careerPages,
    ];
}
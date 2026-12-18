import React from 'react';
import JsonLd from "@/src/components/JsonLd";
import { breadcrumbSchema } from "@/src/lib/schema";


import { getProjectBySlug } from '@/src/services/projectService';

import ProjectView from './component/ProjectView';
import { notFound } from 'next/navigation';
import { cleanText, metaDescription } from "@/src/lib/seo";

interface ProjectSlugPageProps {
    params: Promise<{
        slug: string;
    }>;
}

export async function generateMetadata({
    params,
}: ProjectSlugPageProps) {

    const { slug } = await params;

    const projectSlug =
        await getProjectBySlug(slug);

    const imageUrl =
        projectSlug?.featuredImagePath
            ? `${process.env.NEXT_PUBLIC_API_BASE_URL}/uploads/${projectSlug.featuredImagePath.replace(
                /\\/g,
                "/"
            )}`
            : "";

    const currentUrl =
        `https://izhtech.com/project/${slug}`;

    const plainDescription =
        metaDescription(projectSlug?.metaDescription, "Project details");

    return {
        title:
            projectSlug?.projectName
                ? `${cleanText(projectSlug.projectName)} - Project Case Study`
                : "Project Case Study - Izh Tech",

        description:
            plainDescription,

        alternates: {
            canonical:
                currentUrl,
        },

        openGraph: {
            title:
                `${cleanText(projectSlug?.projectName)} Project Case Study - Izh Tech`,

            description:
                plainDescription,

            url:
                currentUrl,

            images: [
                {
                    url:
                        imageUrl,
                },
            ],

            type:
                "website",
        },

        twitter: {
            card:
                "summary_large_image",

            title:
                `${cleanText(projectSlug?.projectName)} Project Case Study - Izh Tech`,

            description:
                plainDescription,

            images:
                [imageUrl],
        },
    };
}

const ProjectSlugPage = async ({
    params,
}: ProjectSlugPageProps) => {

    const { slug } = await params;

    const projectSlug =
        await getProjectBySlug(slug);

    if (!projectSlug) {
        notFound();
    }

    const currentUrl =
        `https://izhtech.com/project/${slug}`;

    const imageUrl =
        projectSlug?.featuredImagePath
            ? `${process.env.NEXT_PUBLIC_API_BASE_URL}/uploads/${projectSlug.featuredImagePath.replace(
                /\\/g,
                "/"
            )}`
            : "";

    const plainDescription =
        projectSlug?.metaDescription ||
        "Project details";

    // CreativeWork Schema
    const structuredData = projectSlug
        ? {
            "@context": "https://schema.org",
            "@type": "Article",

            "@id": currentUrl,
            mainEntityOfPage: currentUrl,

            headline: projectSlug.projectName,

            description: plainDescription,

            image: imageUrl,

            datePublished: projectSlug.createdAt,

            dateModified: projectSlug.updatedAt,

            author: {
                "@type": "Organization",
                name: "Izh Tech",
                url: "https://izhtech.com",
            },

            publisher: {
                "@type": "Organization",
                name: "Izh Tech",
                logo: {
                    "@type": "ImageObject",
                    url: "https://izhtech.com/izhtech-logo.png",
                },
            },
        }
        : null;

    return (
        <>

            {/* Project Schema */}
            {structuredData && (
                <JsonLd id="project-slug-schema" data={structuredData} />
            )}

                <JsonLd id="breadcrumb-schema" data={breadcrumbSchema([{ name: "Projects", path: "/project" }, { name: projectSlug?.title ?? slug, path: `/project/${slug}` }])} />

            <ProjectView
                projectSlug={projectSlug}
            />

        </>
    );
};

export default ProjectSlugPage;
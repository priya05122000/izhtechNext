import React from 'react';

import Script from "next/script";

import { getAllProjects } from '@/src/services/projectService';

import ProjectList from './component.tsx/ProjectList';

import SectionHeader from '@/src/shared/components/SectionHeader';
import { socialMetadata } from "@/src/lib/seo";

interface ProjectListItem {
    slug: string;
    projectName?: string;
    shortNote?: string;
    featuredImagePath?: string;
    descriptions?: { imagePath?: string }[];
}

const pageTitle =
    "Our Projects and Case Studies - Izh Tech";

const pageDescription =
    "A showcase of professional digital projects by Izh Tech including web development, mobile applications, branding and digital solutions.";

export const metadata = {
    title: pageTitle,

    description: pageDescription,

    alternates: {
        canonical: "https://izhtech.com/project",
    },

    ...socialMetadata({
        title: pageTitle,
        description: pageDescription,
        path: "/project",
    }),
};

const ProjectPage = async () => {

    const projects =
        await getAllProjects();

    // ItemList Schema
    const itemListSchema =
        projects &&
            projects.length > 0
            ? {
                "@context":
                    "https://schema.org",

                "@type":
                    "ItemList",

                "@id":
                    "https://izhtech.com/project#portfolio",

                name:
                    "Our Projects and Case Studies - Izh Tech",

                description:
                    "See how Izh Tech delivers web development, mobile applications, branding and digital solutions for businesses. View our pojects today.",

                itemListElement:
                    projects.map(
                        (
                            project: ProjectListItem,
                            idx: number
                        ) => {

                            const imagePath =
                                project.featuredImagePath ||
                                project.descriptions?.[0]
                                    ?.imagePath ||
                                "";

                            return {
                                "@type":
                                    "ListItem",

                                position:
                                    idx + 1,

                                url:
                                    `https://izhtech.com/project/${project.slug}`,

                                name:
                                    project.projectName,

                                description:
                                    project.shortNote ||
                                    "",

                                image:
                                    imagePath
                                        ? `${process.env.NEXT_PUBLIC_API_BASE_URL}/uploads/${imagePath.replace(
                                            /\\/g,
                                            "/"
                                        )}`
                                        : undefined,
                            };
                        }
                    ),
            }
            : null;

    return (
        <>

            {/* Project Schema */}
            {itemListSchema && (
                <Script
                    id="project-schema"
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{
                        __html:
                            JSON.stringify(
                                itemListSchema
                            ),
                    }}
                />
            )}

            <SectionHeader
                title="Our Projects"
                description="Leave us a little info, and we’ll be in touch."
                customObjectVariant="green-disk"
            />

            <h2 className='sr-only'>Real Projects Built for Real Business Growth</h2>

            <ProjectList
                projects={projects}
            />

        </>
    )
}

export default ProjectPage;
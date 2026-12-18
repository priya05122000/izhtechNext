import React from "react";
import JsonLd from "@/src/components/JsonLd";
import { breadcrumbSchema } from "@/src/lib/schema";


import { getJobBySlug } from "@/src/services/JobService";

import CareerView from "./components/CareerView";
import { notFound } from "next/navigation";
import { DEFAULT_OG_IMAGE, cleanText, metaDescription } from "@/src/lib/seo";

interface JobSlugPageProps {
    params: Promise<{
        slug: string;
    }>;
}

export async function generateMetadata({
    params,
}: JobSlugPageProps) {

    const { slug } = await params;

    const jobSlug =
        await getJobBySlug(slug);

    const currentUrl =
        `https://izhtech.com/career/${slug}`;

    const description =
        metaDescription(jobSlug?.shortNote, "Career opportunity at Izh Tech");

    return {
        title:
            jobSlug?.title
                ? `${cleanText(jobSlug.title)} Career Opportunities - Izh Tech`
                : "Career Opportunities - Izh Tech",

        description,

        alternates: {
            canonical:
                currentUrl,
        },

        openGraph: {
            title:
                `${jobSlug?.title} Career Opportunities - Izh Tech`,

            description,

            url:
                currentUrl,

            type:
                "website",

            images: [DEFAULT_OG_IMAGE],
        },

        twitter: {
            card:
                "summary_large_image",

            title:
                `${jobSlug?.title} Career Opportunities - Izh Tech`,

            description,

            images: [DEFAULT_OG_IMAGE.url],
        },
    };
}

const CareerSlugPage = async ({
    params,
}: JobSlugPageProps) => {

    const { slug } = await params;

    const jobSlug =
        await getJobBySlug(slug);

    if (!jobSlug) {
        notFound();
    }

    const currentUrl =
        `https://izhtech.com/career/${slug}`;

    // JobPosting Schema: only for open jobs with a real posting date
    // (Google penalises JobPosting on closed jobs or with invented dates).
    const postedAt = jobSlug.createdAt || jobSlug.updatedAt;

    const jobSchema =
        jobSlug.status === "active" && postedAt
            ? {
                "@context":
                    "https://schema.org",

                "@type":
                    "JobPosting",

                title:
                    jobSlug.title,

                description:
                    jobSlug.shortNote,

                employmentType:
                    jobSlug.employmentMode,

                workHours:
                    jobSlug.workMode,

                datePosted:
                    new Date(postedAt).toISOString(),

                hiringOrganization:
                {
                    "@type":
                        "Organization",

                    name:
                        "Izh Tech",

                    sameAs:
                        "https://izhtech.com",

                    logo:
                        "https://izhtech.com/izhtech-logo.png",
                },

                jobLocation: {
                    "@type": "Place",

                    address: {
                        "@type": "PostalAddress",

                        streetAddress:
                            "III Floor, Nixon Pinnacle, North, Sarguna Veethi St, Cruz Enclave, Simon Nagar",

                        addressLocality:
                            "Nagercoil",

                        addressRegion:
                            "Tamil Nadu",

                        postalCode:
                            "629001",

                        addressCountry:
                            "IN",
                    },
                },

                identifier:
                {
                    "@type":
                        "PropertyValue",

                    name:
                        "Izh Tech",

                    value:
                        jobSlug.id,
                },

                url:
                    currentUrl,
            }
            : null;

    return (
        <>

            {/* JobPosting Schema */}
            {jobSchema && (
                <JsonLd id="career-slug-schema" data={jobSchema} />
            )}

                <JsonLd id="breadcrumb-schema" data={breadcrumbSchema([{ name: "Careers", path: "/career" }, { name: jobSlug?.title ?? slug, path: `/career/${slug}` }])} />

            <CareerView
                jobSlug={jobSlug}
            />

        </>
    );
};

export default CareerSlugPage;
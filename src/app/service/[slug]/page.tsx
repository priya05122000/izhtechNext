import React from "react";
import Script from "next/script";
import { notFound } from "next/navigation";
import striptags from "striptags";

import { getServiceBySlug } from "@/src/services/mainService";

import Details from "./component.tsx/Details";
import ServiceFeatureList from "./component.tsx/ServiceFeatureList";
import ServiceHighlights from "./component.tsx/ServiceHighlights";

import SectionViewHeader from "@/src/shared/components/SectionViewHeader";

interface ServiceSlugPageProps {
    params: Promise<{
        slug: string;
    }>;
}

interface ServiceModel {
    title?: string;
    shortNote?: string;
    description?: string;
    featuredImagePath?: string;
    serviceFeatures?: unknown;
    serviceHighlights?: unknown;
}

const BASE_URL =
    process.env.NEXT_PUBLIC_API_BASE_URL;

const SITE_URL =
    "https://izhtech.com";

// Reusable service formatter
const formatServiceData = (
    serviceSlug: ServiceModel,
    slug: string
) => {

    const currentUrl =
        `${SITE_URL}/service/${slug}`;

    const imageUrl =
        serviceSlug?.featuredImagePath
            ? `${BASE_URL}/uploads/${serviceSlug.featuredImagePath.replace(
                /\\/g,
                "/"
            )}`
            : "";

    const plainDescription =
        striptags(
            serviceSlug?.description || ""
        );

    return {
        currentUrl,
        imageUrl,
        plainDescription,
    };
};

// Reusable schema generator
const generateServiceSchema = (
    serviceSlug: ServiceModel,
    currentUrl: string,
    imageUrl: string,
    plainDescription: string
) => {

    return [
        {
            "@context":
                "https://schema.org",

            "@type":
                "Service",

            "@id":
                currentUrl,

            name:
                serviceSlug.title,

            description:
                plainDescription,

            provider: {
                "@type":
                    "Organization",

                name:
                    "Izh Tech",

                url:
                    SITE_URL,

                logo:
                    `${SITE_URL}/izhtech-logo.png`,
            },

            image:
                imageUrl,
        },

        {
            "@context":
                "https://schema.org",

            "@type":
                "BreadcrumbList",

            itemListElement: [
                {
                    "@type":
                        "ListItem",

                    position: 1,

                    name:
                        "Home",

                    item:
                        SITE_URL,
                },

                {
                    "@type":
                        "ListItem",

                    position: 2,

                    name:
                        "Services",

                    item:
                        `${SITE_URL}/service`,
                },

                {
                    "@type":
                        "ListItem",

                    position: 3,

                    name:
                        serviceSlug.title,

                    item:
                        currentUrl,
                },
            ],
        },
    ];
};

export async function generateMetadata({
    params,
}: ServiceSlugPageProps) {

    const { slug } =
        await params;

    const serviceSlug =
        await getServiceBySlug(slug);

    if (!serviceSlug) {
        notFound();
    }

    const {
        currentUrl,
        imageUrl,
    } = formatServiceData(
        serviceSlug,
        slug
    );

    return {
        title:
            `${serviceSlug?.title?.trim()} Solutions and Services - Izh Tech` ||
            "Izh Tech Services",

        description:
            serviceSlug?.shortNote ||
            "Izh Tech service details",

        alternates: {
            canonical:
                currentUrl,
        },

        openGraph: {
            title:
                `${serviceSlug?.title?.trim()} Solutions and Services - Izh Tech`,

            description:
                serviceSlug?.shortNote,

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
                `${serviceSlug?.title?.trim()} Solutions and Services - Izh Tech`,

            description:
                serviceSlug?.shortNote,

            images: [imageUrl],
        },
    };
}

const ServiceSlugPage = async ({
    params,
}: ServiceSlugPageProps) => {

    const { slug } =
        await params;

    const serviceSlug =
        await getServiceBySlug(slug);

    if (!serviceSlug) {
        notFound();
    }

    const {
        currentUrl,
        imageUrl,
        plainDescription,
    } = formatServiceData(
        serviceSlug,
        slug
    );

    const serviceSchema =
        generateServiceSchema(
            serviceSlug,
            currentUrl,
            imageUrl,
            plainDescription
        );

    return (
        <>
            {/* Service Schema */}
            <Script
                id="service-schema"
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html:
                        JSON.stringify(
                            serviceSchema
                        ),
                }}
            />

            <section className="flex justify-center py-5 lg:py-8 sm:py-10 px-8">

                <div className="md:container overflow-hidden">

                    <SectionViewHeader
                        header="Our Service"
                        title={`${serviceSlug?.title} Services`}
                    />

                    <Details
                        description={
                            serviceSlug?.description || ""
                        }
                        featuredImagePath={
                            imageUrl
                        }
                        header={
                            serviceSlug?.title
                                ? `${serviceSlug.title.trim()} Services`
                                : ""
                        }
                    />

                </div>

            </section>

            <ServiceFeatureList
                datas={
                    serviceSlug?.serviceFeatures
                }
            />

            <ServiceHighlights
                datas={
                    serviceSlug?.serviceHighlights
                }
            />
        </>
    );
};

export default ServiceSlugPage;
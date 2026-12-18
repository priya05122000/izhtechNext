// page.tsx

import React from "react";
import JsonLd from "@/src/components/JsonLd";
import { breadcrumbSchema } from "@/src/lib/schema";


import BlogView from "./components/BlogView";

import { getBlogBySlug } from "@/src/services/blogPostService";
import { notFound } from "next/navigation";
import { cleanText, metaDescription } from "@/src/lib/seo";

interface BlogSlugPageProps {
    params: Promise<{
        slug: string;
    }>;
}

export async function generateMetadata({
    params,
}: BlogSlugPageProps) {

    const { slug } = await params;

    const blogSlug =
        await getBlogBySlug(slug);

    const imageUrl =
        blogSlug?.imagePath
            ? `${process.env.NEXT_PUBLIC_API_BASE_URL}/uploads/${blogSlug.imagePath.replace(
                /\\/g,
                "/"
            )}`
            : "";

    const currentUrl =
        `https://izhtech.com/blog/${slug}`;

    const seoTitle =
        blogSlug?.title
            ? `${cleanText(blogSlug.title)} | Izh Tech`
            : "Izh Tech Blog";

    const description =
        metaDescription(blogSlug?.shortNote, "Read this blog post");

    return {
        title:
            seoTitle,

        description,

        alternates: {
            canonical:
                currentUrl,
        },

        openGraph: {
            title:
                seoTitle,

            description,

            url:
                currentUrl,

            images: [
                {
                    url:
                        imageUrl,
                },
            ],

            type:
                "article",
        },

        twitter: {
            card:
                "summary_large_image",

            title:
                seoTitle,

            description,

            images:
                [imageUrl],
        },
    };
}

const BlogSlugPage = async ({
    params,
}: BlogSlugPageProps) => {

    const { slug } =
        await params;

    const blogSlug =
        await getBlogBySlug(slug);

    if (!blogSlug) {
        notFound();
    }

    const currentUrl =
        `https://izhtech.com/blog/${slug}`;

    const imageUrl =
        blogSlug?.imagePath
            ? `${process.env.NEXT_PUBLIC_API_BASE_URL}/uploads/${blogSlug.imagePath.replace(
                /\\/g,
                "/"
            )}`
            : "";

    // BlogPosting Schema
    const articleSchema =
        blogSlug
            ? {
                "@context":
                    "https://schema.org",

                "@type":
                    "BlogPosting",

                mainEntityOfPage: {
                    "@type":
                        "WebPage",

                    "@id":
                        currentUrl,
                },

                headline:
                    blogSlug.title,

                description:
                    blogSlug.shortNote,

                image:
                    imageUrl,

                author: {
                    "@type":
                        "Organization",

                    name:
                        "Izh Tech",

                    url: "https://izhtech.com",

                },

                publisher: {
                    "@type":
                        "Organization",

                    name:
                        "Izh Tech",

                    logo: {
                        "@type":
                            "ImageObject",

                        url:
                            "https://izhtech.com/izhtech-logo.png",
                    },
                },

                datePublished:
                    blogSlug?.publishedDate
                        ? new Date(
                            blogSlug.publishedDate
                        ).toISOString()
                        : undefined,

                dateModified:
                    blogSlug?.updatedAt
                        ? new Date(
                            blogSlug.updatedAt
                        ).toISOString()
                        : blogSlug?.publishedDate
                            ? new Date(
                                blogSlug.publishedDate
                            ).toISOString()
                            : undefined,

                url:
                    currentUrl,
            }
            : null;

    return (
        <>

            {/* BlogPosting Schema */}
            {articleSchema && (
                <JsonLd id="blog-post-schema" data={articleSchema} />
            )}

                <JsonLd id="breadcrumb-schema" data={breadcrumbSchema([{ name: "Blog", path: "/blog" }, { name: blogSlug?.title ?? slug, path: `/blog/${slug}` }])} />

            <BlogView
                blogSlug={blogSlug}
            />

        </>
    );
};

export default BlogSlugPage;
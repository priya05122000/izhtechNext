// page.tsx


import Script from "next/script";

import BlogsList from "./components/BlogsList";

import { getAllBlogPosts } from "@/src/services/blogPostService";

import SectionHeader from "@/src/shared/components/SectionHeader";
import { socialMetadata } from "@/src/lib/seo";

interface BlogListItem {
    slug: string;
    title: string;
}

const pageTitle =
    "Technology and Digital Marketing Blogs - Izh Tech";

const pageDescription =
    "Latest articles and insights on technology, digital marketing, web development, branding, and business solutions from Izh Tech.";

export const metadata = {
    title: pageTitle,

    description: pageDescription,

    alternates: {
        canonical: "https://izhtech.com/blog",
    },

    ...socialMetadata({
        title: pageTitle,
        description: pageDescription,
        path: "/blog",
    }),
};

const BlogPage = async () => {

    const blogs = await getAllBlogPosts();

    return (
        <>
            {/* Blog Schema */}
            <Script
                id="blog-schema"
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify({
                        "@context": "https://schema.org",

                        "@type": "ItemList",

                        name:
                            "Technology and Digital Marketing Blogs - Izh Tech",

                        url:
                            "https://izhtech.com/blog",

                        description:
                            "Stay updated with expert insights on technology, digital marketing, web development, branding and business solutions. Read our latest articles.",

                        itemListElement:
                            blogs?.map(
                                (
                                    blog: BlogListItem,
                                    index: number
                                ) => ({
                                    "@type":
                                        "ListItem",

                                    position:
                                        index + 1,

                                    url:
                                        `https://izhtech.com/blog/${blog.slug}`,

                                    name:
                                        blog.title,
                                })
                            ),
                    }),
                }}
            />

            <SectionHeader
                title="Our Blogs"
                description="Leave us a little info, and we’ll be in touch."
                srOnlyText="Izh Tech blog shares articles on web development, mobile app development, branding, and digital marketing."
                customObjectVariant="green-disk"
            />

            <h2 className="sr-only">
                Insights on Technology, Branding and Business Growth
            </h2>

            <BlogsList blogs={blogs || []} />

        </>
    );
};

export default BlogPage;
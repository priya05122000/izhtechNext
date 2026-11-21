import Script from "next/script";

import Map from './components/Map';

import Inquiry from './components/Inquiry';

import ContactDetails from './components/ContactDetails';

import { getAllSiteInfo } from '@/src/services/siteInfoService';

import { getAllServices } from '@/src/services/mainService';

import SectionHeader from '@/src/shared/components/SectionHeader';
import { socialMetadata } from "@/src/lib/seo";

const pageTitle =
    "Contact Izh Tech | Get a Free Quote";

const pageDescription =
    "Ready to grow your business? Contact Izh Tech for software development, web development and digital marketing. Get your free consultation today.";

export const metadata = {
    title: pageTitle,

    description: pageDescription,

    alternates: {
        canonical: "https://izhtech.com/contact",
    },

    ...socialMetadata({
        title: pageTitle,
        description: pageDescription,
        path: "/contact",
    }),
};

const ContactPage = async () => {

    const siteInfo =
        await getAllSiteInfo();

    const services: { title?: string; isActive?: boolean; order?: number }[] =
        await getAllServices();

    const serviceOptions =
        (Array.isArray(services) ? services : [])
            .filter((service) => service.title && service.isActive !== false)
            .sort((a, b) => (a.order ?? 0) - (b.order ?? 0))
            .map((service) => service.title as string);

    const contactSchema = {
        "@context":
            "https://schema.org",

        "@type":
            "ContactPage",

        name:
            "Contact Izh Tech | Get a Free Quote",

        url:
            "https://izhtech.com/contact",

        description:
            "Ready to grow your business? Contact Izh Tech for software development, web development and digital marketing. Get your free consultation today.",

        mainEntity: {
            "@type":
                "Organization",

            name:
                "Izh Tech",

            url:
                "https://izhtech.com",

            logo:
                "https://izhtech.com/izhtech-logo.png",

            contactPoint: {
                "@type":
                    "ContactPoint",

                contactType:
                    "customer support",

                availableLanguage: [
                    "English",
                ],
            },
        },
    };

    return (
        <>

            {/* Contact Schema */}
            <Script
                id="contact-schema"
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html:
                        JSON.stringify(
                            contactSchema
                        ),
                }}
            />

            <SectionHeader
                title="Contact Us"
                description="Leave us a little info, and we’ll be in touch."
                srOnlyText="Contact Izh Tech for software development, web and mobile app development, branding, digital marketing and SEO. Reach our Nagercoil office by phone or email, Monday to Friday, 9:30 AM to 6:30 PM IST."
                customObjectVariant="orange-disk"
            />
            
            {/* for SEO crawlers and bots, this component is hidden from users using CSS */}
            <ContactDetails siteInfo={siteInfo} /> 

            <Map />

            <Inquiry
                siteInfo={siteInfo}
                services={serviceOptions}
            />

        </>
    )
}

export default ContactPage;
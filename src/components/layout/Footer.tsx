// Footer.tsx

import NewsletterForm from "./NewsletterForm";
// import LazyCaptcha from "@/src/shared/components/LazyCaptcha";
import LinkButton from "@/src/shared/components/LinkButton";
import Image from "next/image";
import Link from "next/link";

interface SiteInformation {
    id: string;
    companyName?: string;
    professionalExperience?: string;
    teamCount?: string;
    vision?: string;
    mission?: string;
    values?: string;
    projectHandled?: string;
    mobilePrimary?: string;
    mobileSecondary?: string;
    mobileSales?: string;
    mobileHR?: string;
    emailPrimary?: string;
    emailSecondary?: string;
    emailSales?: string;
    emailHR?: string;
    address?: string;
}

interface FooterProps {
    siteInfo: SiteInformation[];
}

export default function Footer({
    siteInfo,
}: FooterProps) {

    return (
        <footer className="bg-neutral-900 text-white">

            <div className="mx-auto px-4 py-14 md:px-14 lg:px-16 xl:px-14">

                <div className="grid gap-10 md:gap-5 lg:gap-10 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-4">

                    {/* Logo & Socials */}
                    <div>

                        {/* <img
                            src="/izhtech-logo-white.png"
                            alt="Izh Tech Logo"
                            className="h-16 w-auto mb-4"
                            width={200}
                            height={64}
                            decoding="async"
                            loading="lazy"
                        /> */}

                        <Image
                            src="/izhtech-logo-white.png"
                            alt="Izh Tech Logo"
                            title="Izh Tech Logo"
                            width={100}
                            height={80}
                            className="w-16 h-auto mb-4"
                        // className="h-16 w-auto mb-4"
                        />

                        <h6 className="text-sm font-semibold">
                            Follow Us -
                            <a
                                href="https://www.instagram.com/izh_tech"
                                target="_blank"
                                className="ml-1"
                                rel="noopener noreferrer"
                            >
                                /Ig.
                            </a>

                            <a
                                href="https://www.facebook.com/izhtech"
                                target="_blank"
                                className="ml-1"
                                rel="noopener noreferrer"
                            >
                                /Fb.
                            </a>

                            <a
                                href="https://www.linkedin.com/company/izh-tech/"
                                target="_blank"
                                className="ml-1"
                                rel="noopener noreferrer"
                            >
                                /In.
                            </a>
                        </h6>

                    </div>

                    {/* Address */}
                    <div>

                        <h6 className="font-semibold">
                            Address
                        </h6>

                        {siteInfo.length > 0 && (
                            <div className="pt-3 text-gray-300">
                                <p>{siteInfo[0]?.address}</p>
                            </div>
                        )}

                        <div className="pt-6 text-gray-300">

                            <b>Sharjah</b><br />
                            Muweilah - 96648

                        </div>

                    </div>

                    {/* Work Enquiries */}
                    <div>

                        <h6 className="font-semibold">
                            Work Enquiries
                        </h6>

                        <div className="pt-3 text-gray-300">

                            <p>
                                Interested in working with us?
                            </p>

                            <a
                                href="mailto:celibadhanasekharan@izhtech.com"
                                className="font-bold text-sm"
                            >
                                celibadhanasekharan@izhtech.com
                            </a>

                        </div>

                        <LinkButton
                            href="/service"
                            className="text-white bg-linear-to-r from-indigo-500 via-purple-500 to-pink-500 border-none h-8 py-1 mt-5 w-fit px-6"
                        >
                            Overview and Packages
                        </LinkButton>
                        {/* <LinkButton
                            target="_blank"
                            rel="noopener noreferrer"
                            href="/images/pdf/izhtech_profile.pdf"
                            className="text-white bg-linear-to-r from-indigo-500 via-purple-500 to-pink-500 border-none h-8 py-1 mt-5 w-fit px-6"
                        >
                            Overview and Packages
                        </LinkButton> */}

                    </div>

                    {/* Newsletter */}
                    <div>

                        <h6 className="font-semibold">
                            Sign up for the newsletter
                        </h6>
                        {/* <LazyCaptcha
                            form={"contact-us"}> */}
                        <NewsletterForm />
                        {/* </LazyCaptcha> */}
                    </div>

                </div>

                {/* Footer Bottom */}
                <div className="flex flex-col sm:flex-row justify-between sm:items-center  pt-5 lg:pt-10 mt-5 lg:mt-10">
                    <div data-testid="flowbite-footer-copyright" className=" sm:text-center text-sm text-white text-start">© <Link href="/" className="ml-1 hover:underline">izhtech {new Date().getFullYear()}. All rights reserved</Link>
                    </div>

                    <ul className="flex flex-wrap justify-between sm:justify-center gap-2 mt-4 sm:mt-0 text-xs text-white list-none">
                        <li className="me-4 last:mr-0 md:mr-6">
                            <Link href="/about" className="hover:underline">
                                About Us
                            </Link>
                        </li>

                        <li className="me-4 last:mr-0 md:mr-6">
                            <Link href="/service" className="hover:underline">
                                Our Service
                            </Link>
                        </li>

                        <li className="me-4 last:mr-0 md:mr-6">
                            <Link href="/contact" className="hover:underline">
                                Contact Us
                            </Link>
                        </li>
                    </ul>
                </div>

            </div>

        </footer>
    );
}
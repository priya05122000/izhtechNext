"use client";

import Link from "next/link";
import { useState } from "react";
import { usePathname } from "next/navigation";
import { Menu } from "lucide-react";
import Image from "next/image";

const WHATSAPP_NUMBER = "918355990274";

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const pathname = usePathname();

    const handleWhatsAppClick = () => {
        window.open(
            `https://wa.me/${WHATSAPP_NUMBER}?text=Hi!`,
            "_blank",
            "noopener,noreferrer"
        );
    };

    const navItems = [
        { name: "Home", path: "/" },
        { name: "About Us", path: "/about" },
        { name: "Service", path: "/service" },
        { name: "Project", path: "/project" },
        { name: "Career", path: "/career" },
        { name: "Blog", path: "/blog" },
        { name: "Contact Us", path: "/contact" },
    ];

    return (
        <nav className="bg-white sticky backdrop-blur-2xl z-50 px-2 py-2.5 dark:border-gray-700 dark:bg-white sm:px-4 rounded container mx-auto top-2">
            <div className="mx-auto flex flex-wrap items-center justify-between">

                {/* Logo */}
                <Link href="/" className="flex items-center">
                    {/* <img
                        src="/izhtech-logo.png"
                        className="w-16 h-auto"
                        alt="Izh Tech | Your Digital Partner"
                        width={64}
                        height={64}
                        decoding="async"
                        loading="eager"
                    /> */}
                    <Image
                        src="/izhtech-logo.png"
                        alt="Izh Tech logo | Your Digital Partner"
                        title="Izh Tech logo | Your Digital Partner"
                        width={100}
                        height={80}
                        className="w-16 h-auto"
                    />
                </Link>

                {/* Right side */}
                <div className="flex md:order-2">

                    {/* CTA Button */}
                    <button
                        type="button"
                        onClick={handleWhatsAppClick}
                        aria-label="Chat with us on WhatsApp"
                        className="cursor-pointer transition-colors flex items-center justify-center text-sm font-bold h-7 rounded-sm w-32 px-2 text-white bg-black border py-1 relative group"
                    >
                        <span className="transition-transform duration-300 group-hover:-translate-x-3">
                            Let&apos;s Talk
                        </span>
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="24"
                            height="24"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            className="lucide lucide-arrow-right absolute w-4 h-4 transition-opacity duration-300 opacity-0 right-3 group-hover:opacity-100"
                            aria-hidden="true"
                        >
                            <path d="M5 12h14"></path>
                            <path d="m12 5 7 7-7 7"></path>
                        </svg>
                    </button>

                    {/* Mobile Toggle */}
                    <button
                        onClick={() => setIsOpen(!isOpen)}
                        aria-label="Toggle menu"
                        className="inline-flex items-center rounded-lg p-2 text-sm text-gray-500 cursor-pointer hover:bg-gray-100 md:hidden"
                    >
                        <Menu className="h-6 w-6" />
                    </button>
                </div>

                {/* Menu */}
                <div
                    className={`w-[90%] md:block md:w-auto absolute md:relative bg-white top-20 md:top-0 transition-transform duration-1000 ${isOpen ? "block" : "hidden"
                        }`}
                >
                    <ul className="mt-4 flex flex-col md:mt-0 md:flex-row md:space-x-6 md:text-sm md:font-medium">

                        {navItems.map((item) => (
                            <div className="relative" key={item.path}>
                                <li>
                                    <Link
                                        href={item.path}
                                        onClick={() => setIsOpen(false)}
                                        className={`block py-2 pl-3 pr-4 md:p-0 text-bold ${pathname === item.path
                                            ? "border-b-2 border-purple-950 border-solid"
                                            : "border-b border-gray-100 hover:bg-gray-50 md:border-0 md:hover:bg-transparent md:hover:text-cyan-700"
                                            }`}
                                    >
                                        {item.name}

                                    </Link>
                                </li>
                            </div>
                        ))}

                    </ul>
                </div>
            </div>
        </nav>
    );
}
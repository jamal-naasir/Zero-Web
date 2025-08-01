"use client";
import React, { useState, useEffect } from "react";
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation'; // Import from 'next/navigation' for Next.js 13+

export default function Header() {
    const [isOpen, setIsOpen] = useState(false);
    const [isSubmenuOpen, setIsSubmenuOpen] = useState(false);
    const [isMobileSubmenuOpen, setIsMobileSubmenuOpen] = useState(false);
    const [isMounted, setIsMounted] = useState(false); // Track if component is mounted
    const router = useRouter(); // Using Next.js router

    useEffect(() => {
        // Set mounted state to true when the component is mounted
        setIsMounted(true);
    }, []);

    const toggleMenu = () => {
        setIsOpen(!isOpen);
    };

    const toggleMobileSubmenu = () => {
        setIsMobileSubmenuOpen(!isMobileSubmenuOpen);
    };

    const handleAboutHover = (state) => {
        setIsSubmenuOpen(state);
    };

    const navigateToPackages = (e) => {
        e.preventDefault();
        if (isMounted) {
            // Navigate to the home page and scroll to #packages section
            router.push('/#packages');
        }
    };

    return (
        <>
            <div className="Header sticky top-0 z-50 bg-white shadow-md">
                <div className="max-w-[2000px] mx-auto">
                    <div className="flex py-5 w-full md:px-16 px-5 align-middle text-center justify-between">
                        <nav className="items-center flex justify-between md:justify-start gap-14 w-[100%]">
                            <div className="logo">
                                <Link href="/">
                                    <Image
                                        src="/images/ZeroLogo.png"
                                        alt="Logo"
                                        width={80}
                                        height={150}
                                    />
                                </Link>
                            </div>

                            {/* Full Nav for Desktop */}
                            <ul className="hidden md:flex gap-10 cursor-pointer text-[#0F172A]">
                                <li><a href="#home">Home</a></li>
                                <li className="relative">
                                    <a
                                        href="#packages"
                                        className="flex items-center"
                                        onClick={navigateToPackages} // Navigate to packages section
                                    >
                                        <span>Packages</span>
                                    </a>
                                </li>
                                <li
                                    className="relative"
                                    onMouseEnter={() => handleAboutHover(true)}
                                    onMouseLeave={() => handleAboutHover(false)}
                                >
                                    <a href="/" className="flex items-center">
                                        <span className="mr-2">About</span>
                                        <Image
                                            src="/images/dropdown.svg"
                                            alt="Dropdown"
                                            width={10}
                                            height={10}
                                        />
                                    </a>
                                    {/* About Submenu */}
                                    <ul
                                        className={`absolute top-full left-0 mt-0 bg-white shadow-lg border text-left border-gray-200 rounded-lg py-2 w-48 text-[#0F172A] ${isSubmenuOpen ? 'block' : 'hidden'}`}
                                    >
                                        <li className="px-4 py-2 hover:bg-gray-100">
                                            <a href="/terms-conditions">Terms & Conditions</a>
                                        </li>
                                        <li className="px-4 py-2 hover:bg-gray-100">
                                            <a href="/privacy-policy">Privacy Policy</a>
                                        </li>
                                    </ul>
                                </li>
                                <li><a href="#contact">Contact</a></li>
                            </ul>

                            {/* Burger Menu Icon */}
                            <div className="md:hidden flex items-center">
                                <button onClick={toggleMenu} className="focus:outline-none">
                                    <div className="space-y-1.5">
                                        <span className={`block w-8 h-0.5 bg-black transition-transform ${isOpen ? 'rotate-45 translate-y-2' : ''}`}></span>
                                        <span className={`block w-8 h-0.5 bg-black transition-opacity ${isOpen ? 'opacity-0' : ''}`}></span>
                                        <span className={`block w-8 h-0.5 bg-black transition-transform ${isOpen ? '-rotate-45 -translate-y-2' : ''}`}></span>
                                    </div>
                                </button>
                            </div>
                        </nav>

                        <div className="hidden md:flex items-center">
                            <button className="bg-[#007AFF] text-white rounded-lg py-2 px-5 text-[16px] font-[700] w-32">Download</button>
                        </div>
                    </div>
                </div>

                {/* Mobile Menu */}
                {isOpen && (
                    <div className="md:hidden w-full bg-white shadow-lg z-20">
                        <ul className="flex flex-col justify-center items-left gap-3 px-7 py-5 text-[#0F172A] w-full">
                            <li className="font-semibold"><a href="#home">Home</a></li>
                            <li className="relative">
                                <a
                                    href="#packages"
                                    className="flex items-center"
                                    onClick={navigateToPackages} // Navigate to packages section for mobile
                                >
                                    <span className="mr-2 font-semibold">Packages</span>
                                </a>
                            </li>
                            <li
                                className="relative"
                                onClick={toggleMobileSubmenu}
                            >
                                <a href="#about" className="flex items-center">
                                    <span className="mr-2 font-semibold">About</span>
                                    <Image
                                        src="/images/dropdown.svg"
                                        alt="Dropdown"
                                        width={10}
                                        height={10}
                                    />
                                </a>
                                {/* About Submenu for Mobile */}
                                <ul
                                    className={`mt-2 bg-white shadow-lg border border-gray-200 rounded-lg py-2 w-48 text-[#0F172A] ${isMobileSubmenuOpen ? 'block' : 'hidden'}`}
                                >
                                    <li className="px-4 py-2 hover:bg-gray-100">
                                        <a href="/terms-conditions">Terms & Conditions</a>
                                    </li>
                                    <li className="px-4 py-2 hover:bg-gray-100">
                                        <a href="/privacy-policy">Privacy Policy</a>
                                    </li>
                                </ul>
                            </li>
                            <li className="font-semibold"><a href="#contact">Contact</a></li>
                            <li>
                                <button className="bg-[#007AFF] text-white rounded-lg py-2 px-5 text-[24] font-[700]">Download</button>
                            </li>
                        </ul>
                    </div>
                )}
            </div>
        </>
    );
}

"use client";
import React, { useEffect, useState } from "react";
import Image from 'next/image';

export default function Focus() {
    const [scrollDirection, setScrollDirection] = useState("up");

    // Detect scroll direction
    useEffect(() => {
        let lastScrollY = window.scrollY;

        const handleScroll = () => {
            const currentScrollY = window.scrollY;
            if (currentScrollY > lastScrollY) {
                setScrollDirection("down"); // Scrolling down
            } else {
                setScrollDirection("up");   // Scrolling up
            }
            lastScrollY = currentScrollY;
        };

        window.addEventListener("scroll", handleScroll);
        return () => {
            window.removeEventListener("scroll", handleScroll);
        };
    }, []);

    return (
        <>

            <div className=" bg-[#E2E8F0] ">
                <div className="max-w-[2000px] mx-auto">
                <div className=" overflow-hidden relative">
                <div className="text-center py-10 md:py-20 flex flex-col justify-center items-center px-10">
                    <div>
                        <h1 className="text-[20px] font-[600] md:text-[56px] md:font-[800] leading-[40px] md:leading-[28.8px]">
                            Focus on what matters
                        </h1>
                    </div>
                    <p className="md:text-[18px] text-[14px] font-[300] md:font-[400] leading-[20px] md:leading-[61.6px] md:pt-5 md:pb-10">
                        Zero is designed to simplify the job search process, offering free applications for job seekers and affordable listings for employers.
                    </p>

                    {/* Rotating the container around the logo */}
                    <div className="focus-section md:relative mt-10 md:mt-5">
                        <div
                            className="rotating-container"
                            style={{
                                transform: `rotate(${scrollDirection === "down" ? "360deg" : "0deg"})`,
                                transition: "transform 0.5s ease-in-out"
                            }}
                        >
                            <Image
                                src="/images/ZeroLogo.svg"
                                alt="Zero Logo"
                                className="logo-image"
                                width={500}
                                height={600}
                            />
                        </div>
                    </div>

                    <div className="buttons items-center flex pt-10">
                        <button className="bg-[#007AFF] text-white rounded-lg py-2 px-5 md:text-[15px] text-[15px]">
                            Download
                        </button>
                    </div>
                </div>
            </div>
            </div>
            </div>
            <style jsx>{`
            @media screen and (min-width: 767px) {
                .focus-section::before {
                    content: "";
                    position: absolute;
                    top: -14%;
                    left: 103%;
                    width: 40%;
                    height: 224px;
                    background: url('/images/right-arrow.png') no-repeat;
                    background-size: contain;
                    transform:
                        translateX(${scrollDirection === "down" ? "500px" : "0"})
                        translateY(${scrollDirection === "down" ? "-500px" : "0"})
                        rotate(3deg);
                    transition: transform 0.7s ease-in-out;
                    z-index: 1;
                }

                .focus-section::after {
                    content: "";
                    position: absolute;
                    bottom: -22%;
                    left: -40%;
                    width: 40%;
                    height: 224px;
                    background: url('/images/right-arrow.png') no-repeat;
                    background-size: cover;
                    transform:
                        translateX(${scrollDirection === "down" ? "-500px" : "0"})
                        translateY(${scrollDirection === "down" ? "500px" : "0"})
                        rotate(-177deg);
                    transition: transform 0.7s ease-in-out;
                    z-index: 1;
                }

                .rotating-container {
                    width: 500px;
                    height: 600px;
                    display: flex;
                    justify-content: center;
                    align-items: center;
                }

                .logo-image {
                    width: 500px;
                    height: 600px;
                }
            }

            @media screen and (max-width: 767px) {
                .focus-section::before,
                .focus-section::after {
                    content: "";
                    position: absolute;
                    width: 20%;
                    height: 120px;
                    background: url('/images/right-arrow.png') no-repeat;
                    background-size: contain;
                    transition: transform 0.7s ease-in-out;
                    z-index: 1;
                }

                .focus-section::before {
                    top: 25%;
                    left: 66%;
                    transform:
                        translateX(${scrollDirection === "down" ? "150px" : "0"})
                        translateY(${scrollDirection === "down" ? "-150px" : "0"})
                        rotate(3deg);
                }

                .focus-section::after {
                    bottom: 19%;
                    left: 16%;
                    background: url('/images/right-arrow.png') no-repeat;
                    background-size: contain;
                    transform:
                        translateX(${scrollDirection === "down" ? "-150px" : "0"})
                        translateY(${scrollDirection === "down" ? "150px" : "0"})
                        rotate(-177deg);
                }

                .rotating-container {
                    width: 160px;
                    height: 200px;
                }

                .logo-image {
                    width: 160px;
                    height: 200px;
                }
            }
            `}</style>
        </>
    );
}

"use client";
import React, { useEffect, useState } from "react";

export default function Start() {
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
        <div className="bg-[#fff] ">
            <div className="max-w-[2000px] mx-auto">
            <div className="overflow-hidden">
            <div className="flex md:flex-row flex-col-reverse md:justify-between justify-center md:py-20 py-16 md:px-16 px-10">
                <div className="md:w-[50%] w-[100%] md:pt-32 pt-5 flex flex-col md:items-start items-center">
                    <h1 className="text-[#0F172A] md:font-[800] font-[600] md:text-[56px] text-[20px] md:text-left text-center md:leading-[61.6px] leading-[30px] pb-5">
                        Start now and get the best services
                    </h1>
                    <p className="text-[#0F172A] md:font-[400] font-[300] md:text-[18px] text-[14px] leading-[20px] text-center md:text-left md:leading-[28.8px] pb-5">
                        Discover exceptional service with us and experience excellence from the start. Our dedicated team is committed to delivering top-notch solutions tailored to your needs, ensuring that every interaction exceeds your expectations. Whether you&apos;re seeking innovative solutions, reliable support, or personalized attention, we are here to provide the highest level of service. Start now and unlock the best services designed to elevate your experience and achieve your goals with unparalleled efficiency and expertise.
                    </p>
                    <button className="bg-[#007AFF] text-white rounded-lg md:py-3 py-2 md:px-8 px-6 md:text-[24px] text-[14px] leading-[24px] font-[600] md:font-[800]">
                        Download
                    </button>
                </div>
                <div className="md:w-[50%] w-[100%] flex md:justify-end justify-center">
                    <div
                        className="relative bg-[url('/images/Start-now1.png')] md:h-[627px] md:w-[550px] h-[300px] w-[250px] bg-cover bg-center flex items-center justify-center"
                        style={{
                            transform: `rotate(${scrollDirection === "down" ? "360deg" : "0deg"})`,
                            transition: "transform 0.7s ease-in-out"
                        }}
                    >
                        <img
                            src="/images/Start-now.png"
                            alt="Start Now"
                            className="md:h-[587px] md:w-[284.8px] h-[300px] w-[150px]"
                        />
                    </div>
                </div>
            </div>
        </div>
        </div>
        </div>
    );
}

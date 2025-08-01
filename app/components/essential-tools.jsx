import React from "react";
import Image from 'next/image';
import { Donegal_One } from "next/font/google";

export default function Essentials() {
    return (
        <>

            <div className=" bg-[rgb(226,232,240)] ">
                <div className="max-w-[2000px] mx-auto">
                <div className="flex flex-col py-10 md:py-32 md:px-0 px-10">

                <div className="text-center ">
                    <h1 className="md:font-extrabold font-[600] text-[20px] mb-3 md:text-[56px] text-[#0F172A]">All the essential tools</h1>
                    <p className="text-[#0F172A] md:text-[18px] text-[14px] leading-[20px] font-[300] md:font-[400] ">All the essential tools to connect job seekers and employers effortlessly on Zero.</p>
                </div>
                <div className=" md:flex md:pt-28">
                    <div className="w-[100%] md:w-[55%] px-0 md:px-32  mt-10 md:mt-20 items-center flex justify-center md:justify-start">
                    <div className="bg-[url('/images/ZeroLogo.svg')] h-[300px] w-[400px] md:h-[350px] md:w-[400px] bg-cover bg-center items-center flex flex-col justify-center">
                        <img src="images/Essentail-image.png" alt="" className="md:h-[668px] md:w-[335.2px] h-[500px] w-[200.2px] "/>
                    </div>
                    </div>
                    <div className="w-[100%] md:w-[50%] pr-0 md:pr-10 pt-10 md:pt-0">
                        <h1 className="text-[20px] md:text-[72px] leading-[30px] md:leading-[79.2px] font-[600] md:font-[700] md:text-left text-center">Swiping Right for the Right Work and Right Pal.</h1>
                        <p className="md:pr-32 pr-0 pt-5 md:font-[400] font-[300] text-[14px] md:text-[18px] leading-[20px] md:leading-[28.8px] md:text-left text-center">Swiping right for the right work and the right pal—Zero redefines how job seekers and employers connect. Our platform allows job seekers to apply for positions for free, making the job search stress-free and accessible. Employers can post jobs at an affordable rate of just $5, ensuring cost-effective recruitment. </p>
                            <div className="buttons items-center md:justify-start justify-center flex mt-4 ">
                            <button className="bg-[#007AFF] text-white rounded-lg py-2 px-5 md:text-[15px] text-[15px]">Download</button>
                            <button className="py-2 px-7 text-[#007AFF] flex items-center ">
                                <Image
                                    src="/images/watch-icon.svg" // Path to your image in the public folder
                                    alt="Logo"
                                    width={10} // Set the width of the image
                                    height={10} // Set the height of the image
                                />
                                <span className="ml-2 text-[15px] md:text-[15px]">Watch Video</span> {/* Added margin-left here */}
                            </button>

                        </div>
                    </div>
                </div>
                </div>
                </div>
            </div>
        </>
    )
}
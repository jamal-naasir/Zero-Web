import React from "react";
import Image from 'next/image';

export default function Banner() {
    return (
        <>
            <div className="main-container  bg-[#E2E8F0]  ">
        <div className="max-w-[2000px] mx-auto">
            

                <div className="md:pb-[4%]  pb-[7%] ">
                    <div className=" flex-col-reverse md:flex-row flex   md:pb-0 px-10 md:px-0">
                        <div className="text-section w:[100%] md:w-[50%] md:justify-start justify-center md:items-center pt-0 md:pt-32 pl-0 md:pl-16 ">
                            <h2 className="md:text-[72px] text-[20px] md:font-[700] font-[600] leading-[30px] md:leading-[79.2px] text-[#0F172A] md:text-left text-center">
                                Finding Fun Work and Work Buddy Easier
                            </h2>
                            <p className="md:text-[18px] text-[14px] font-[300] md:font-[400] mt-5 leading-[25px] md:leading-[28.8px] text-[#0F172A] md:text-left text-center">
                            Finding fun work and a great work buddy is now easier than ever with Zero. Our platform streamlines the job search process, making it simple to discover exciting opportunities and connect with like-minded professionals.
                            </p>
                            <div className="buttons items-center flex md:justify-start justify-center mt-4 md:text-[15px] text-[15px]">
                                <button className="bg-[#007AFF] text-white rounded-lg py-2 px-5 ">Downlaod</button>
                                <button className="py-2 px-7 text-[#007AFF] flex items-center md:text-[15px] text-[15px]">
                                    <Image
                                        src="/images/watch-icon.svg"
                                        alt="Logo"
                                        width={10}
                                        height={10}
                                    />
                                    <span className="ml-2">Watch Video</span>
                                </button>

                            </div>
                        </div >
                        <div className="banner-image w:[100%] md:w-[50%]  pl-7 md:pl-0 pt-16 flex md:justify-end">

                            <Image
                                src="/images/banner-image.png"
                                alt="Logo"
                                width={487}
                                height={690}
                            />

                        </div>
                        </div>
                    </div>
                </div>
</div>
        </>
    )

}
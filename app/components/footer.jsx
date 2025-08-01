import React from "react";
import Image from 'next/image';
import Footerli from "./footer-li";

export default function Footer() {
    const footerItems = [
        { text: "Home", href: "/" },
        { text: "Packages", href: "#packages" },
        { text: "About", href: "#about" },
        { text: "Contact us", href: "#contact" },
    ];

    const footerItems1 = [
        { text: "About", href: "#about" },
        { text: "Terms & Conditions", href: "/terms-conditions" },
        { text: "Privacy Policy", href: "/privacy-policy" },
    ];

    return (
        <>
            <div className="bg-[#08003B]">
                <div className="bg-[#08003B]  md:pt-[3%] pt-[15%] px-[7%] ">
                    <div className="max-w-[2000px] mx-auto">
                        <div className=" flex flex-col  pb-2 md:flex-row md:flex md:justify-between ">

                            <div className="w-[100%] md:w-[50%] flex flex-col">
                                <h1 className="md:leading-[60px] leading-[40px] text-[20px] md:text-[40px] text-center md:text-left text-white font-[600] ">ZERO is available for all devices</h1>
                                <p className=" md:text-left text-[14px] md:text-[20px] text-[#9E9BAA] md:font-[400] font-[300] text-center mt-2 mb-2 md:mt-0 md:mb-0">Zero is fully compatible with all devices, ensuring seamless access and functionality across your entire tech ecosystem. Enjoy the same reliable performance and user-friendly experience whether you&apos;re on a smartphone, tablet, or desktop.</p>

                            </div>

                            <div className=" flex flex-row md:gap-10 md:w-[25%] w-[100%] mt-5 justify-center md:mt-3 ">

                                <Footerli items={footerItems} />
                                <Footerli items={footerItems1} />
                            </div>


                            <div className="w-[100%] md:w-[10%] mt-5 md:mt-0  ">
                                <div className="flex justify-center md:flex md:justify-end mt-5 md:mt-0">
                                    <img src="images/Footer-image.png" alt="" width={100} height={230} />
                                </div>
                            </div>
                        </div>

                        <div className="flex md:flex-row flex-col w-[100%] justify-between alig gap-5 md:gap-5 mt-5"  >
                            <div className="md:w-[50%] w-[100%] pt-0 pb-0 md:pt-5 md:pb-5  flex flex-row gap-6 justify-center md:justify-start items-center">
                                <button className="flex flex-row items-center px-5 h-11 gap-2 md:gap-3 align-middle  border border-white rounded-3xl">
                                    <img src="/images/play-store.svg" width={12} height={12} alt="" />
                                    <span className="text-white text-[10px] md:text-[15px]">Play store</span>
                                </button>
                                <button className="flex items-center gap-2 md:gap-3 align-middle px-5 h-11 border border-white rounded-3xl">
                                    <img src="/images/apple-store.svg" width={12} height={12} alt="" />
                                    <span className="text-white text-[10px] md:text-[15px] ">Apple store</span>
                                </button>
                            </div>

                            <div className="flex gap-2  md:pb-5  pb-5 md: md:pt-[3%] pt-[2%] px-[7%]w-[50%] w-[100%] md:justify-end justify-center">
                                <div className="  justify-center md:justify-left flex gap-2">
                                    <div className="py-5 px-6 bg-[#fff] rounded-full ">
                                        <img src="/images/facebook.svg" alt="" width={11} height={10} />

                                    </div>
                                    <div className="py-5 px-5 bg-[#fff] rounded-full ">
                                        <img src="/images/twitter.svg" alt="" width={20} height={10} />

                                    </div>

                                </div>
                                <div className=" flex gap-2" >
                                    <div className="py-5 px-5 bg-[#fff] rounded-full  ">
                                        <img src="/images/linkedin.svg" alt="" width={20} height={10} />


                                    </div>
                                    <div className="py-5 px-5 bg-[#fff] rounded-full ">
                                        <img src="/images/instagram.svg" alt="" width={20} height={10} />

                                    </div>

                                </div>
                            </div>
                        </div>



                    </div>
                </div>
                <div className="md:gap-y-14 gap-y-7 flex flex-col">
                    <div className="flex flex-col mb-5 md:flex-row item-center md:flex md:justify-between border-t border-t-[#201A4F]   " >

                        <div className="text-center  w-full pt-5">
                            <p className="md:text-sm text-[14px] font-[300] md:font-[400] text-[#9E9BAA]">© 2024 Zero. All rights reserved.</p>

                        </div>

                    </div>




                </div>
            </div>
        </>
    )
}
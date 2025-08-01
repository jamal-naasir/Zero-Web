import React from "react";
import Image from 'next/image';


export default function Works() {
    return (
        <>
        <div className="max-w-[2000px] mx-auto">
            <div className="main-work flex  items-center py-10 md:py-20 flex-col px-10">
                <h1 className="md:text-[48px] text-[20px] font-semibold leading-6 md:mb-0 mb-3 md:leading-[72px]">How it works</h1>
                <p className="md:text-[24] text-[14px] font-[300] text-[#9E9BAA] md:font-[400] leading-[20px] md:leading-[38px] text-center " > Easily discover job opportunities, post vacancies, and build your professional network with Zero.</p>
                <div className="numbers-section flex  w-[100%] justify-center items-center mt-10">
                    <div className=" w-[15%]  md:w-[3.6%]">
                        <button className="bg-[#00FFFF] px-5 py-3 rounded-3xl">1</button>
                    </div>
                    <div className=" w-[35%] md:w-[23.3%] h-1 border-[#C2C0C8] border-t-2 border-dashed"></div>
                    <div className="number-s3 w-[15%] md:w-[3.6%]">
                        <button className="bg-[#00FFFF] px-5 py-3 rounded-3xl">2</button>

                    </div>
                    <div className=" w-[35%] md:w-[23.3%] h-1 border-[#C2C0C8] border-t-2 border-dashed"></div>
                    <div className="number-s5  w-[15%] md:w-[4%]">
                        <button className="bg-[#00FFFF] px-5 py-3 rounded-3xl">3</button>

                    </div>
                </div>
                <div className="flex flex-col md:flex-row gap-10 px-10 md:px-32 mt-10">
                    <div className="text-center" >
                        <h1 className="font-[600] text-[20px] leading-[30px] text-[#1E194D] pb-3" >Intall the app</h1>
                        <p className=" md:font-[400] md:text-[16px] text-[14px] leading-[20px] font-[300] md:leading-[20.83px] text-[#9E9BAA]">Install the app to unlock endless opportunities at your fingertips and stay ahead in your career.</p>
                    </div>
                    <div className="text-center" >
                        <h1 className="font-[600] text-[20px] leading-[30px] text-[#1E194D] pb-3" >Sign up </h1>
                        <p className=" md:font-[400] font-[300] text-[14px] md:text-[16px] leading-[20px] md:leading-[20.83px] text-[#9E9BAA]">Sign up now to start exploring new opportunities and take the first step toward building your professional network. </p>
                    </div>
                    <div className="text-center" >
                        <h1 className="font-[600] text-[20px] leading-[30px] text-[#1E194D] pb-3" >Connect with Like Minded People</h1>
                        <p className=" md:font-[400] font-[300] text-[14px] md:text-[16px] leading-[20px] md:leading-[20.83px] text-[#9E9BAA]">Connect with like-minded people who share your passion and goals, creating meaningful professional relationships.</p>
                    </div>
                
                </div>
            </div>
            </div>

        </>
    )
}
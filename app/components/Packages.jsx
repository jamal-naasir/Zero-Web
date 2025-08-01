"use client";
import React from "react";

export default function PackagesSection() {
    return (
        <section id="packages" className="bg-blue-50 ">
            <div className="max-w-[2000px] mx-auto">
            <div className="py-16 md:py-20 px-4 sm:px-10 lg:px-8">
            <div className="max-w-5xl mx-auto text-center">
                <h2 className="md:text-3xl text-[20px] font-[600]  md:mb-8 mb-2 text-[#147AD6]">Packages & Pricing</h2>
                <p className="md:text-lg md:font-[400] leading-[20px] md:leading-[28px] font-[300] text-[14px] text-gray-600 mb-12">Choose the best option that suits your needs whether you are a job seeker or an employer.</p>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 md:px-0 px-8 gap-8">
                    {/* Job Seeker Package */}
                    <div className="bg-white shadow-lg rounded-lg p-6 text-center border border-gray-200 flex flex-col justify-between  min-h-[350px]">
                        <div>
                            <h3 className="md:text-2xl text-[20px] md:font-semibold font-[600]  mb-4 text-[#147AD6]">Job Seeker</h3>
                            <p className="md:text-lg text-[14px] md:font-[400] font-[300] md: text-gray-700 mb-6">Apply for jobs for free. No hidden costs or fees!</p>
                        </div>
                        <button className="bg-[#147AD6] text-white  py-2 px-6  rounded-lg hover:bg-[#0f6dc2] transition-all">
                            Apply Now
                        </button>
                    </div>

                    {/* Basic Package for Employers */}
                    <div className="bg-white shadow-lg rounded-lg p-6 text-center border border-gray-200 flex flex-col justify-between min-h-[350px]">
                        <div>
                            <h3 className="md:text-2xl text-[20px] font-semibold mb-4 text-[#147AD6]">Basic Package</h3>
                            <p className="md:text-lg text-[14px] md:font-[400] font-[300] text-gray-700 mb-4">Post a job for just $5 and get it seen by thousands of job seekers.</p>
                            <p className="md:text-lg text-[14px] md:font-[400] font-[300] text-gray-600">1 Job Post</p>
                        </div>
                        <button className="bg-[#147AD6] text-white py-2 px-6 rounded-lg hover:bg-[#0f6dc2] transition-all">
                            Post a Job
                        </button>
                    </div>

                    {/* Premium Package for Employers */}
                    <div className="bg-white shadow-lg rounded-lg p-6 text-center border border-gray-200 flex flex-col justify-between  min-h-[350px]">
                        <div>
                            <h3 className="md:text-2xl text-[20px] font-semibold mb-4 text-[#147AD6]">Premium Package</h3>
                            <p className="md:text-lg text-[14px] md:font-[400] font-[300] text-gray-700 mb-4">Post multiple jobs and get premium visibility for just $20.</p>
                            <p className="md:text-lg text-[14px] md:font-[400] font-[300] text-gray-600">5 Job Posts</p>
                        </div>
                        <button className="bg-[#147AD6] md:text-[20px] text-[14px] text-white py-2 px-6 rounded-lg hover:bg-[#0f6dc2] transition-all">
                            Upgrade Now
                        </button>
                    </div>
                </div>
            </div>
            </div>
            </div>
        </section>
    );
}

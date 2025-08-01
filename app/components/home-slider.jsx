'use client';
import React, { useRef } from 'react';
import "react-responsive-carousel/lib/styles/carousel.min.css"; // requires a loader
import { Carousel } from 'react-responsive-carousel';
import { MdArrowForwardIos, MdArrowBackIos } from "react-icons/md";

export default function HomeSlider() {
    const carouselRef = useRef(null);

    const goToPrevSlide = () => {
        if (carouselRef.current) {
            carouselRef.current.decrement();
        }
    };

    const goToNextSlide = () => {
        if (carouselRef.current) {
            carouselRef.current.increment();
        }
    };

    return (
        <div className="  bg-[#F1F5F9] ">
            <div className='max-w-[2000px] mx-auto' >
            <div className='py-5 relative flex items-center'>
            {/* Previous Slide Button */}
            <button onClick={goToPrevSlide} className="absolute left-0 z-10 ml-5">
                <MdArrowBackIos className="w-8 h-8" />
            </button>

            {/* Carousel */}
            <Carousel
                ref={carouselRef}
                showArrows={false}
                showStatus={false}
                showIndicators={false} // Disable the default indicators
                infiniteLoop={true}
                className="w-full"
            >
                {/* Testimonial 1 */}
                <div className='flex md:flex-row flex-col px-10 md:px-16 py-10 md:py-20 gap-10 '>
                    <div className='w-[100%] md:w-[50%]'>
                        <img
                            src="/images/Crousel-image.png"
                            alt="Banner"
                            className="md:w-[425px] md:h-[359px] w-[100px] h-[200px] object-cover"
                        />
                    </div>
                    <div className='w-[100%] md:w-[50%] flex flex-col justify-center items-start'>
                        <span className='md:text-[20px] text-[10px] leading-[20px] text-[#475569] font-[700]'>Success Stories</span>
                        <p className='text-left text-[#0F172A] font-[500] md:font-[500] md:text-[32px] text-[15px] md:leading-[35.2px] leading-[25px] '>
                            <span className='text-[#EAB308]'>“</span>
                            Zero Web has completely transformed our digital presence. Their innovative approach and dedicated team delivered exceptional results.
                            <span className='text-[#EF4444]'>“</span>
                        </p>
                        <div className='flex flex-col'>
                            <p className='font-[400] md:text-[18px] text-[10px] text-left md:leading-[28.8px] text-[#0F172A]'>Alex Johnson,</p>
                            <span className='text-left font-[500] md:text-[20px] text-[12px] md:leading-[22px] text-[#0F172A]'>TechInnovate</span>
                        </div>
                        <ul className='flex mt-4'>
                            {[...Array(3)].map((_, i) => {
                                const dotStyle = i === 0
                                    ? "bg-blue-600 w-3 h-3 rounded-full mx-1"
                                    : "bg-gray-400 w-3 h-3 rounded-full mx-1";
                                return (
                                    <li
                                        key={i}
                                        className={dotStyle}
                                        onClick={() => carouselRef.current.moveTo(i)}
                                        role="button"
                                        tabIndex={0}
                                        aria-label={`Slide ${i + 1}`}
                                    />
                                );
                            })}
                        </ul>
                    </div>
                </div>

                {/* Testimonial 2 */}
                <div className='flex md:flex-row flex-col px-10 md:px-16 py-10 md:py-20 gap-10 bg-[#F1F5F9]'>
                    <div className='w-[100%] md:w-[50%]'>
                        <img
                            src="/images/Crousel-image.png"
                            alt="Banner"
                            className="md:w-[425px] md:h-[359px] w-[100px] h-[200px] object-cover"
                        />
                    </div>
                    <div className='w-[100%] md:w-[50%] flex flex-col justify-center items-start'>
                        <span className='md:text-[20px] text-[10px] leading-[20px] text-[#475569] font-[700]'>Success Stories</span>
                        <p className='text-left text-[#0F172A] font-[500] md:font-[500] md:text-[32px] text-[15px] md:leading-[35.2px] leading-[25px] '>
                            <span className='text-[#EAB308]'>“</span>
                            Working with Zero Web was a game-changer for our company. Their team is responsive, innovative, and truly understands our needs.
                            <span className='text-[#EF4444]'>“</span>
                        </p>
                        <div className='flex flex-col'>
                            <p className='font-[400] md:text-[18px] text-left text-[10px] md:leading-[28.8px] text-[#0F172A]'>Jamie Lee,</p>
                            <span className='text-left font-[500] md:text-[20px] text-[12px] md:leading-[22px] text-[#0F172A]'>WebWizards</span>
                        </div>
                        <ul className='flex mt-4'>
                            {[...Array(3)].map((_, i) => {
                                const dotStyle = i === 1
                                    ? "bg-blue-600 w-3 h-3 rounded-full mx-1"
                                    : "bg-gray-400 w-3 h-3 rounded-full mx-1";
                                return (
                                    <li
                                        key={i}
                                        className={dotStyle}
                                        onClick={() => carouselRef.current.moveTo(i)}
                                        role="button"
                                        tabIndex={0}
                                        aria-label={`Slide ${i + 1}`}
                                    />
                                );
                            })}
                        </ul>
                    </div>
                </div>

                {/* Testimonial 3 */}
                <div className='flex md:flex-row flex-col px-10 md:px-16 py-10 md:py-20 gap-10 bg-[#F1F5F9]'>
                    <div className='w-[100%] md:w-[50%]'>
                        <img
                            src="/images/Crousel-image.png"
                            alt="Banner"
                            className="md:w-[425px] md:h-[359px] w-[100px] h-[200px] object-cover"
                        />
                    </div>
                    <div className='w-[100%] md:w-[50%] flex flex-col justify-center items-start'>
                        <span className='md:text-[20px] text-[10px] leading-[20px] text-[#475569] font-[700]'>Success Stories</span>
                        <p className='text-left text-[#0F172A] font-[500] md:font-[500] md:text-[32px] text-[15px] md:leading-[35.2px] leading-[25px] '>
                            <span className='text-[#EAB308]'>“</span>
                            The level of expertise and support provided by Zero Web exceeded our expectations. Highly recommended for anyone looking to enhance their online presence.
                            <span className='text-[#EF4444]'>“</span>
                        </p>
                        <div className='flex flex-col'>
                            <p className='font-[400] md:text-[18px] text-left text-[10px] md:leading-[28.8px] text-[#0F172A]'>Jordan Smith,</p>
                            <span className='text-left font-[500] md:text-[20px] text-[12px] md:leading-[22px] text-[#0F172A]'>MarketLeaders</span>
                        </div>
                        <ul className='flex mt-4'>
                            {[...Array(3)].map((_, i) => {
                                const dotStyle = i === 2
                                    ? "bg-blue-600 w-3 h-3 rounded-full mx-1"
                                    : "bg-gray-400 w-3 h-3 rounded-full mx-1";
                                return (
                                    <li
                                        key={i}
                                        className={dotStyle}
                                        onClick={() => carouselRef.current.moveTo(i)}
                                        role="button"
                                        tabIndex={0}
                                        aria-label={`Slide ${i + 1}`}
                                    />
                                );
                            })}
                        </ul>
                    </div>
                </div>
            </Carousel>

            {/* Next Slide Button */}
            <button onClick={goToNextSlide} className="absolute right-0 z-10 mr-5">
                <MdArrowForwardIos className="w-8 h-8" />
            </button>
        </div>
        </div>
        </div>
    );
}

import React from 'react';

const PrivacyPolicy = () => {
    return (
        <div className="bg-gray-50 py-12 px-6 md:px-12 lg:px-24">
            <div className="max-w-6xl mx-auto bg-white shadow-lg rounded-lg p-8 md:p-12">
                <h1 className="text-[20px] md:text-4xl font-[600] md:font-extrabold leading-[30px] md:leading-tight text-center mb-8 text-gray-800 border-b-2 border-gray-200 pb-4">
                    Privacy Policy
                </h1>

                <p className="text-[14px] font-[300] leading-[20px] md:text-sm text-gray-500 mb-6 text-center">Last updated: [Date]</p>

                <p className="mb-6 text-[14px] font-[300] leading-[20px] md:text-lg md:leading-relaxed text-gray-700">
                    This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website. Please read this privacy policy carefully.
                </p>

                {/* Section 1 */}
                <section className="mt-8">
                    <h2 className="text-[20px] md:text-2xl font-[600] md:font-semibold text-gray-800 mb-4">Information We Collect</h2>
                    <p className="mb-4 text-[14px] font-[300] leading-[20px] md:text-base text-gray-600">
                        We may collect information about you in a variety of ways. The information we may collect includes:
                    </p>
                    <ul className="list-disc ml-8 text-[14px] font-[300] leading-[20px] md:text-base text-gray-600">
                        <li className="mb-2">Personal Data: Personally identifiable information, such as your name, shipping address, email address, and telephone number, and demographic information, that you voluntarily give to us when you register with the Site or when you choose to participate in various activities related to the Site.</li>
                        <li className="mb-2">Derivative Data: Information our servers automatically collect when you access the Site, such as your IP address, your browser type, your operating system, your access times, and the pages you have previously visited.</li>
                        <li>Financial Data: Financial information, such as data related to your payment method (e.g., valid credit card number, card brand, expiration date) that we may collect when you purchase, order, return, exchange, or request information about our services from the Site.</li>
                    </ul>
                </section>

                {/* Section 2 */}
                <section className="mt-10">
                    <h2 className="text-[20px] md:text-2xl font-[600] md:font-semibold text-gray-800 mb-4">Use of Your Information</h2>
                    <p className="mb-4 text-[14px] font-[300] leading-[20px] md:text-base text-gray-600">
                        Having accurate information about you permits us to provide you with a smooth, efficient, and customized experience. Specifically, we may use information collected about you via the Site to:
                    </p>
                    <ul className="list-disc ml-8 text-[14px] font-[300] leading-[20px] md:text-base text-gray-600">
                        <li className="mb-2">Assist you in operating and managing your account.</li>
                        <li className="mb-2">Improve the functionality of our website and services.</li>
                        <li className="mb-2">Send you marketing and promotional communications.</li>
                        <li>Respond to your inquiries and support needs.</li>
                    </ul>
                </section>

                {/* Section 3 */}
                <section className="mt-10">
                    <h2 className="text-[20px] md:text-2xl font-[600] md:font-semibold text-gray-800 mb-4">Disclosure of Your Information</h2>
                    <p className="mb-4 text-[14px] font-[300] leading-[20px] md:text-base text-gray-600">
                        We may share information we have collected about you in certain situations. Your information may be disclosed as follows:
                    </p>
                    <ul className="list-disc ml-8 text-[14px] font-[300] leading-[20px] md:text-base text-gray-600">
                        <li className="mb-2">By Law or to Protect Rights: If we believe the release of information about you is necessary to respond to legal process, to investigate or remedy potential violations of our policies, or to protect the rights, property, and safety of others.</li>
                        <li className="mb-2">Business Transfers: We may share or transfer your information in connection with, or during negotiations of, any merger, sale of company assets, financing, or acquisition of all or a portion of our business to another company.</li>
                        <li>Third-Party Service Providers: We may share your information with third-party service providers to perform services on our behalf.</li>
                    </ul>
                </section>

                {/* Section 4 */}
                <section className="mt-10">
                    <h2 className="text-[20px] md:text-2xl font-[600] md:font-semibold text-gray-800 mb-4">Security of Your Information</h2>
                    <p className="mb-4 text-[14px] font-[300] leading-[20px] md:text-base text-gray-600">
                        We use administrative, technical, and physical security measures to help protect your personal information. While we have taken reasonable steps to secure the personal information you provide to us, please be aware that despite our efforts, no security measures are perfect or impenetrable, and no method of data transmission can be guaranteed against any interception or other type of misuse.
                    </p>
                </section>

                {/* Section 5 */}
                <section className="mt-10">
                    <h2 className="text-[20px] md:text-2xl font-[600] md:font-semibold text-gray-800 mb-4">Changes to This Privacy Policy</h2>
                    <p className="text-[14px] font-[300] leading-[20px] md:text-base text-gray-600">
                        We may update this Privacy Policy from time to time in order to reflect, for example, changes to our practices or for other operational, legal, or regulatory reasons.
                    </p>
                </section>
                
                {/* Back to top button */}
                <div className="flex justify-center pt-0 md:pt-10">
                    <a
                        href="#"
                        className="bg-blue-600 text-white font-bold py-2 px-6 rounded-lg shadow-md hover:bg-blue-700 transition duration-300"
                    >
                        Back to Top
                    </a>
                </div>
            </div>
        </div>
    );
};

export default PrivacyPolicy;

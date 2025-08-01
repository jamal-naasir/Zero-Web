import React from 'react';

export default function Terms() {
  return (
    <div className="bg-gray-50 py-12 px-6 md:px-24">
      <div className="max-w-6xl mx-auto bg-white shadow-lg rounded-lg p-8 md:p-12">
        <h1 className="text-[20px] md:text-4xl font-[600] md:font-extrabold leading-[30px] md:leading-tight text-center mb-12 text-gray-800 border-b-2 border-gray-200 pb-4">
          Terms and Conditions
        </h1>

        <div className="text-gray-700 space-y-10">
          {/* Section 1 */}
          <section>
            <h2 className="text-[20px] md:text-2xl font-[600] md:font-semibold leading-[30px] md:leading-relaxed text-gray-900 mb-4">1. Introduction</h2>
            <p className="text-[14px] font-[300] leading-[20px] md:text-base md:leading-relaxed">
              Welcome to Zero! By accessing or using our website, you agree to be bound by these terms and conditions.
              Please read them carefully before using our service.
            </p>
          </section>

          {/* Section 2 */}
          <section>
            <h2 className="text-[20px] md:text-2xl font-[600] md:font-semibold leading-[30px] md:leading-relaxed text-gray-900 mb-4">2. Use of Our Service</h2>
            <p className="text-[14px] font-[300] leading-[20px] md:text-base md:leading-relaxed">
              You agree to use our service only for lawful purposes and in a way that does not infringe the rights of others.
              You must not use our site in a way that could damage, disable, or impair our site or interfere with any other
              party’s use of our service.
            </p>
          </section>

          {/* Section 3 */}
          <section>
            <h2 className="text-[20px] md:text-2xl font-[600] md:font-semibold leading-[30px] md:leading-relaxed text-gray-900 mb-4">3. Intellectual Property</h2>
            <p className="text-[14px] font-[300] leading-[20px] md:text-base md:leading-relaxed">
              All content on this site, including but not limited to text, graphics, logos, and images, is the property of Zero or
              its content suppliers. You may not use any of the content without prior written consent from us.
            </p>
          </section>

          {/* Section 4 */}
          <section>
            <h2 className="text-[20px] md:text-2xl font-[600] md:font-semibold leading-[30px] md:leading-relaxed text-gray-900 mb-4">4. Liability</h2>
            <p className="text-[14px] font-[300] leading-[20px] md:text-base md:leading-relaxed">
              We are not responsible for any loss or damage that may arise from the use of our site, including but not limited to
              technical issues, incorrect content, or any other matter relating to the use of our site.
            </p>
          </section>

          {/* Section 5 */}
          <section>
            <h2 className="text-[20px] md:text-2xl font-[600] md:font-semibold leading-[30px] md:leading-relaxed text-gray-900 mb-4">5. Changes to the Terms</h2>
            <p className="text-[14px] font-[300] leading-[20px] md:text-base md:leading-relaxed">
              We reserve the right to update or modify these terms at any time. Your continued use of the website after any changes
              indicates your acceptance of the new terms.
            </p>
          </section>

          {/* Section 6 */}
          <section>
            <h2 className="text-[20px] md:text-2xl font-[600] md:font-semibold leading-[30px] md:leading-relaxed text-gray-900 mb-4">6. Contact Information</h2>
            <p className="text-[14px] font-[300] leading-[20px] md:text-base md:leading-relaxed">
              If you have any questions about these terms, please contact us at{' '}
              <a href="mailto:support@zero.com" className="text-blue-600 hover:underline">
                support@zero.com
              </a>.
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
    </div>
  );
}

"use client";

import React from "react";
import Question from "./Question";

export default function Faqs() {
  const faqItems = [
    { question: "How do I get started with ZERO Web?", answer: "Getting started is easy! Simply visit our website, sign up for an account, and follow the on-screen instructions to set up and customize your ZERO Web experience." },
    { question: "Is ZERO Web free to use?", answer: "ZERO Web offers both free and premium plans. The free plan provides basic access, while the premium plans offer additional features and enhanced functionality." },
    { question: "What features does ZERO Web include?", answer: "ZERO Web includes a variety of features such as seamless cross-device synchronization, customizable settings, and intuitive user interfaces. For a full list of features, please refer to our website's features page." },
    { question: "Can I upgrade or downgrade my plan?", answer: "Absolutely. You can upgrade or downgrade your plan at any time through your account settings on our website." },
    { question: " Where can I find more information about ZERO Web?", answer: "For more details, visit our website or consult our user guide and documentation for comprehensive information on using ZERO Web." }
  ];

  return (
    
    <div className="max-w-[2000px] mx-auto">
      <div className="md:py-20 py-14 md:px-48 px-10">
      <div className="flex items-center flex-col">
        <h1 className="md:font-[800] font-[600]  text-center md:text-[56px] text-[20px] leading-[30px]  md:leading-[61.6px] text-[#0F172A] md:pb-20 pb-10">
          Frequently Asked Questions
        </h1>
      </div>
      <div>
        <Question questions={faqItems} />
      </div>
    </div>
    </div>
  );
}

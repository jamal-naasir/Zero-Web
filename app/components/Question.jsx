"use client";
import React, { useState } from "react";
import Image from 'next/image';

export default function Question({ questions }) {
  const [expandedIndex, setExpandedIndex] = useState(null);

  const toggleExpand = (index) => {
    setExpandedIndex(expandedIndex === index ? null : index);
  };

  return (
    <div>
      {questions?.map((item, index) => (
        <div key={index} className="border-t border-t-[#E2E8F0]">
          <div className="flex justify-between py-5 cursor-pointer" onClick={() => toggleExpand(index)}>
            <p className="md:text-[24px] text-[14px] text-[#2563EB] font-[600] md:font-[400] md:leading-[38.4px] leading-[20px] ">
              {item.question}
            </p>
            <Image
              src="/images/FAQS.svg"
              width={15}
              height={15}
              alt="Expand/Collapse Icon"
              className={`transform transition-transform duration-300 ${
                expandedIndex === index ? 'rotate-180' : 'rotate-0'
              }`}
            />
          </div>
          {expandedIndex === index && (
            <div className="text-[#2563EB] md:text-[16px] text-[12px] md:font-[500] font-[400] text-left md:leading-[24px] leading-5 pb-5 ">
              <p>
                {item.answer}
              </p>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

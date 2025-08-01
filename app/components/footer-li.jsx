import React from "react";

export default function Footerli({ items }) {
  return (
    <div className="md:w-full w-2/4 flex flex-row justify-center">
      <ul className="md:text-left text-center md:text-[20px] text-[14px] ">
        {items.map((item, index) => {
          const { text, href } = item;
          const fontWeight = index === 0 ? "font-semibold" : "md:font-normal: font-light";
          const textColor = index === 0 ? "text-white" : "text-[#9E9BAA]";
          const lineHeight = index === 0 ? "leading-6" : "leading-5";
          const paddingTop = index !== 0 ? "pt-2" : "";
          return (
            <li
              key={index}
              className={`${fontWeight} md:text-[16px] ${lineHeight} ${textColor} ${paddingTop} md:w-full`}
            >
              <a href={href} className="hover:underline">{text}</a>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

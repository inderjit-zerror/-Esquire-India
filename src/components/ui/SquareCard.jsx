import React from "react";
import Image from "next/image";
import Link from "next/link";

const SquareCard = ({ url, mxW, title, name, date }) => {
  return (
     
      <div
        className=" h-fit flex flex-col select-none group transition-all duration-300 cursor-pointer  
        max-sm:w-[calc(50%-10px)] "
        style={{ maxWidth: '300px' }}
      >
        <div className="w-full h-[300px] flex  max-sm:h-fit ">
          <Image
            className="w-full h-full object-cover "
            src={url}
            width={1000}
            height={1000}
          />
        </div>

        {/* text */}
        <div className="w-full h-fit py-[10px] px-[10px] max-sm:px-[0px]">
          {/* title */}
          <div className="w-full h-fit text-[#252525] flex flex-wrap text-start ">
            <h2 className="text-[1.4rem] leading-[1.4rem] tracking-tight text-wrap transition-colors duration-300 group-hover:text-red-500
            max-sm:text-[1.2rem] max-sm:leading-[1.2rem]
            ">
              {title.length > 40 ? `${title.slice(0, 40)}...` : title}
            </h2>
          </div>

          {/* name */}
          <div className="w-full h-fit pt-[10px] text-[#474747] flex flex-wrap text-start">
            <p className="text-[0.8rem] leading-[0.8rem]">{name}</p>
          </div>

          {/* time */}
          <div className="w-full h-fit pt-[7px] text-[#585858] flex flex-wrap text-start">
            <p className="text-[0.7rem] leading-[0.7rem]">{date}</p>
          </div>
        </div>
      </div>
  );
};

export default SquareCard;

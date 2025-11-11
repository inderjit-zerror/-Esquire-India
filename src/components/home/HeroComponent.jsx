import Image from "next/image";
import Link from "next/link";
import React, { useEffect } from "react";


const HeroComponent = ({url,title,desc,name}) => {
  return (
    <>
    
      <div className="w-full h-fit max-w-[1300px] m-auto overflow-hidden relative ">
        {/* Blank-Div */}
        <div className="w-full h-[110px] "></div>

        {/* ImageContainer */}
        
        <Link href={'/detail'}>
        <div className="w-full h-fit flex">
          <Image
            className="w-full h-fit flex object-cover"
            src={url}
            width={1000}
            height={1000}
          />
        </div>
        </Link>

        {/* Inner-Description */}
        <Link href={'/detail'}>
        <div className="w-full h-fit flex flex-col px-[40px] pb-[40px] select-none bg-[#F5F6F8] max-sm:px-[10px]">
          {/* Title */}
          <div className="w-full h-fit flex flex-wrap text-wrap justify-center items-center pt-[40px]  max-sm:pt-[20px] text-center">
            <h1 className="text-[3rem] leading-[3rem] tracking-tight 
            max-sm:text-[1.5rem] max-sm:leading-[1.5rem] F2
            ">
              {title}
            </h1>
          </div>

          {/* Desc */}
          <div className="w-full h-fit flex flex-wrap text-wrap justify-center items-center py-[13px] text-center font-light max-sm:hidden">
            <p className="text-[1.2rem] leading-[1.2rem] tracking-tight">
              {desc}
            </p>
          </div>

          {/* Name */}
          <div className="w-full h-fit flex flex-wrap text-wrap justify-center items-center text-center text-[#c43131] max-sm:mt-[10px]">
            <p className="text-[1rem] leading-[1rem] uppercase tracking-tight ">
              {name}
            </p>
          </div>
        </div>

        {/* Red-Highlight */}
        <div className=" absolute bottom-[-20] left-[-20] w-[50px] h-[40px] bg-[#e94646] rotate-z-40"></div>
        </Link>
      </div>
      
      

      {/* Blank-Div */}
      <div className="w-full h-[70px] "></div>
    </>
  );
};

export default HeroComponent;

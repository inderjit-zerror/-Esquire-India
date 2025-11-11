import Image from "next/image";
import React from "react";
import SquareCard from "../ui/SquareCard";
import Link from "next/link";

const CustomSection = ({ bg, devbg, url, title, desc, name, right, bottomCont, text}) => {

  return (
    <>
      <div className={`w-full h-fit py-[70px]`} style={{ backgroundColor: bg }}>
        {/* Inner-Main-Component */}

        
        <div className="w-full max-w-[1300px] m-auto flex flex-col ">

          <div className="w-full h-fit  flex items-end mb-[40px] gap-[4px]">
            <div className="w-[30px] h-[3px] bg-[#FF3A30]"></div>
            <p className="text-[3rem] leading-[3rem] tracking-tight font-bold">{text}</p>
          </div>

        <Link href={'/detail'} >
          {/* Image & contant Container */}
          <div className={`w-full h-fit flex ${right === true ? ('flex-row-reverse'):('')} `} style={{backgroundColor:devbg}}>

            {/* Img-Container */}
            <div className="w-[50%] h-fit flex">
              <Image
                className="w-full h-fit flex object-cover"
                src={url}
                width={1000}
                height={1000}
              />
            </div>

            {/* Contant-Conatiner */}
            <div className="w-[50%] h-full  m-auto px-[40px] select-none">
              {/* Title */}
              <div className="w-full h-fit flex flex-wrap text-wrap justify-start items-start pt-[40px] text-start">
                <h1 className="text-[2.5rem] leading-[2.5rem] tracking-tight">
                  {title}
                </h1>
              </div>

              {/* Desc */}
              <div className="w-full h-fit flex flex-wrap text-wrap justify-center items-center pt-[20px] text-start font-light text-[#494949]">
                <p className="text-[1rem] leading-[1.5rem] tracking-tight">
                  {desc}
                </p>
              </div>

              {/* Name */}
              <div className="w-full h-fit flex flex-wrap text-wrap justify-start items-center text-start text-[#1a1a1a] mt-[30px]">
                <p className="text-[0.8rem] leading-[0.8rem] uppercase tracking-tight">
                  {name}
                </p>
              </div>
            </div>

          </div>

        </Link>


          {/* 4_ImageContainer */}
          <div className="w-full h-fit flex gap-[20px] mt-[30px]">

            {
              bottomCont.map((item, index)=>{
                return(
                  <>
                  <Link href={'/detail'} >
                  <SquareCard key={index} url={item.url} title={item.title} name={item.name} date={item.date} />
                  </Link>
                  </>
                )
              })
            }

          </div>
        </div>


      </div>
    </>
  );
};

export default CustomSection;

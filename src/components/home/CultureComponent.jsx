import React from "react";
import SquareCard from "../ui/SquareCard";
import Link from "next/link";

const CultureComponent = ({ data }) => {
  return (
    <>
      <div className="w-full h-fit flex flex-col">
        {/* Show-Container */}
        <div className="w-full max-w-[1300px] flex flex-col m-auto">
          <div className="w-[50%] flex flex-col ">
            {/* Title Component */}
            <div className="w-full h-fit  flex items-end mb-[40px] gap-[4px]">
              <div className="w-[30px] h-[3px] bg-[#FF3A30]"></div>
              <p className="text-[3rem] leading-[3rem] tracking-tight font-bold">
                culture
              </p>
            </div>

            {/* 4 - Card List */}
            <div className="w-full h-fit flex gap-[20px] flex-wrap">
              {data.map((item, index) => {
                return (
                  <>
                   <Link href={'/detail'}>
                    <SquareCard
                      key={index}
                      url={item.url}
                      title={item.title}
                      name={item.name}
                      date={item.data}
                      mxW={'300px'}
                    />
                  </Link>
                  </>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default CultureComponent;

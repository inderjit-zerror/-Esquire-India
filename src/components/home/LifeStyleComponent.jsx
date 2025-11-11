import React from "react";
import SquareCard from "../ui/SquareCard";
import HeroComponent from "./HeroComponent";
import Link from "next/link";

const LifeStyleComponent = ({ data }) => {
  return (
    <>
      <div className="w-full h-fit flex flex-col">
        {/* Show-Container */}
        <div className="w-full max-w-[1300px] flex flex-col m-auto">
          {/* Title Component */}
          <div className="w-full h-fit  flex items-end mb-[40px] gap-[4px]">
            <div className="w-[30px] h-[3px] bg-[#FF3A30]"></div>
            <p className="text-[3rem] leading-[3rem] tracking-tight font-bold">
              lifestyle
            </p>
          </div>

          {/* 4 - Card List */}
          <div className="w-full h-fit flex gap-[20px]">
            {data.allCards.map((item, index) => {
              return (
                <>
                 <Link href={'/detail'} >
                  <SquareCard
                    key={index}
                    url={item.url}
                    title={item.title}
                    name={item.name}
                    date={item.data}
                    />
                  </Link>
                </>
              );
            })}
          </div>
        </div>

        {/* Hero-Component */}
        <HeroComponent url={data.bottomCard[0].url} title={data.bottomCard[0].title} desc={data.bottomCard[0].desc} name={data.bottomCard[0].name} />
      </div>
    </>
  );
};

export default LifeStyleComponent;

import Image from "next/image";
import homeData from "@/data/homeData.jsx"
import { useEffect, useState } from "react";
import MenuBar from "./MenuBar";
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(useGSAP); 

const NavBar = () => {

  const ActiveMenu = () => {
    const tl = gsap.timeline()
    tl.to('.MENUSWITCH',{
      right:'0%',
      ease:'power4.inOut'
    },'a1')
    tl.to('.BGMENU',{
      backgroundColor:'#1f1e1e63',
      ease:'power4.inOut',
    },'a1')
  }

  return (
    <div className='w-full h-fit px-[30px] max-sm:px-[10px] flex justify-between items-center fixed top-0 left-0 z-99 border-b-[1px] border-red-500 bg-white'>

      {/* LOGO */}
      <div className="w-fit h-[60px] flex justify-center items-center max-sm:w-[150px]">
        <Image
          src="/imags/logo.png" 
          alt="Logo"  
          width={200}      
          height={100}   
          priority
        />
      </div>

      {/* MENU */}
      <div className="w-fit h-full gap-[20px] flex text-[#212121] text-[14px] font-bold max-xl:hidden">
        {
            homeData[0].NavBar.map((item, index)=>{
                return(
                    <>
                       <p key={index}
                       className="cursor-pointer transition-colors duration-300 hover:text-[#a3a3a3]"
                       >{item}</p>
                    </>
                )
            })
        }
      </div>

      {/* bottom */}
      <div className=" w-fit full flex justify-center items-center gap-[20px] ">

        {/* button */}
        <div className=" w-fit h-fit bg-red-500 rounded-full text-white hover:text-red-500 hover:bg-white border-[1px] border-red-500 select-none cursor-pointer text-[15px] px-[20px] py-[4px]">
            <p>Search</p>
        </div>

        {/* MENU */}
        <div onClick={ActiveMenu} className="w-full h-full flex flex-col gap-[6px] cursor-pointer">
            <div className="w-[25px] h-[2px] bg-black"></div>
            <div className="w-[25px] h-[2px] bg-black"></div>
            <div className="w-[25px] h-[2px] bg-black"></div>
        </div>

      </div>

      <MenuBar />

    </div>
  )
}

export default NavBar

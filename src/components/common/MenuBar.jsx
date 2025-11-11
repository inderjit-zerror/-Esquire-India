import Image from "next/image";
import { useState } from "react";
import {
  FaFacebook,
  FaInstagram,
  FaXTwitter,
  FaYoutube,
} from "react-icons/fa6";
import { FiSearch, FiX, FiChevronRight } from "react-icons/fi";
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(useGSAP); 


const MenuBar = () => {

  const menuItems = [
    "Entertainment",
    "Style",
    "Lifestyle",
    "Food & Drinks",
    "Tech & Auto",
    "Culture",
    "Web Stories",
  ];


  const DeActiveMenu = () => {
    const tl2 = gsap.timeline()
    tl2.to('.MENUSWITCH',{
      right:'-200%',
      ease:'power4.inOut'
    },'a2')
    tl2.to('.BGMENU',{
      backgroundColor:'#1f1e1e00',
      ease:'power4.inOut',
    },'a2')
  }


  return (
    <>
      <div className="w-full h-screen fixed top-0 left-0 overflow-hidden pointer-events-none BGMENU  ">
        {/* Menu Div */}
        <div className="max-lg:w-full w-[40%] h-screen bg-[#202020] pointer-events-auto MENUSWITCH flex flex-col justify-between absolute top-0 right-[-200%] text-white px-[80px] max-sm:px-[20px] py-[40px]">
          {/* Manu/ */}

          <div className="w-full h-fit flex flex-col">
            <div className="flex justify-end items-center mb-12 gap-[20px]">
              <button className="flex items-center gap-2 bg-white cursor-pointer  text-black px-4 py-2 rounded-full text-sm font-semibold">
                SEARCH
              </button>
              <button onClick={DeActiveMenu} className="bg-white text-black rounded-full p-2 cursor-pointer">
                <FiX size={20} />
              </button>
            </div>

            <ul className=" text-[1.8rem] tracking-wide">
              {menuItems.map((item, index) => (
                <li
                  key={index}
                  className="flex justify-between items-center transition-transform cursor-pointer"
                >
                  <span>{item}</span>
                  <FiChevronRight size={20} />
                </li>
              ))}
            </ul>
          </div>

          {/* ----- */}
          <div className="w-full h-fit flex flex-col ">
            <div className="w-full h-fit flex flex-col">
              <div className="space-y-4 mb-8 lg:mb-0 flex justify-between items-end">

                {/* Left Section */}
                <div className="w-fit h-fit flex flex-col">
                  <a href="#" className="block hover:underline">
                    About us
                  </a>
                  <a href="#" className="block hover:underline">
                    Contact us
                  </a>
                  <a href="#" className="block hover:underline">
                    Work with us
                  </a>
                </div>

                {/* Right Section */}
                <div className="flex flex-col items-center lg:items-end gap-4  w-fit">
                  <div className="w-[200px] h-[300px]  max-md:w-[150px] max-md:h-[200px] ">
                    <Image
                      src="/imags/footerImg.webp"
                      alt="Esquire Cover"
                      width={1000}
                      height={1000}
                    />
                    <p className="text-sm mt-2 text-center">SUBSCRIBE</p>
                  </div>
                </div>
              </div>

              <div className="border-t border-gray-700 w-full pt-4">
                <div className="flex items-center gap-4 text-xl">
                  <span className="text-lg font-light tracking-wide">
                    Follow us
                  </span>
                  <a href="#" className="hover:text-gray-400">
                    <FaFacebook />
                  </a>
                  <a href="#" className="hover:text-gray-400">
                    <FaInstagram />
                  </a>
                  <a href="#" className="hover:text-gray-400">
                    <FaXTwitter />
                  </a>
                  <a href="#" className="hover:text-gray-400">
                    <FaYoutube />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default MenuBar;

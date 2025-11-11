import Image from 'next/image';
import React from 'react';
// Assuming you have icons available, e.g., from 'react-icons' or similar.
// For this example, we'll represent them with simple text labels.
import { FaFacebookF, FaInstagram, FaYoutube, FaTwitter } from 'react-icons/fa'; 

const Footer = () => {
  return (
    <footer className="bg-white text-black p-8 sm:p-12 border-t border-gray-200 w-full h-fit max-w-[1300px] m-auto">
      
      {/* 1. Main Header Section (Logo, Links, Magazine Image) */}
      <div className="flex flex-col md:flex-row justify-between mb-8">
        
        {/* Left Column: Logo & Social Icons */}
        <div className="w-full md:w-1/3 mb-8 md:mb-0">
          <div className="text-2xl font-serif tracking-widest uppercase mb-4">
            {/* The actual logo is an image, but we'll use text for simplicity */}
            <span className="font-bold">Esquire</span> INDIA 
          </div>
          <div className="flex space-x-4 text-lg">
            {/* Social Icons */}
            <a href="#" aria-label="Facebook"><FaFacebookF /></a>
            <a href="#" aria-label="Instagram"><FaInstagram /></a>
            <a href="#" aria-label="YouTube"><FaYoutube /></a>
            <a href="#" aria-label="Twitter"><FaTwitter /></a>
          </div>
        </div>
        
        {/* Middle Columns: Links (ESQUIRE INDIA & SUPPORTS) */}
        <div className="flex w-full md:w-1/3 justify-start md:justify-center space-x-12">
          
          {/* ESQUIRE INDIA Links */}
          <div>
            <h3 className="text-lg font-bold mb-4 uppercase">ESQUIRE INDIA</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:underline">ABOUT US</a></li>
              <li><a href="#" className="hover:underline">CONTACT US</a></li>
              <li><a href="#" className="hover:underline">WORK WITH US</a></li>
            </ul>
          </div>
          
          {/* SUPPORTS Links */}
          <div>
            <h3 className="text-lg font-bold mb-4 uppercase">SUPPORTS</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:underline">PRIVACY POLICY</a></li>
              <li><a href="#" className="hover:underline">TERMS OF USE</a></li>
              <li><a href="#" className="hover:underline">DISCLAIMER</a></li>
            </ul>
          </div>
        </div>
        
        {/* Right Column: Magazine Image */}
        <div className="w-full md:w-1/3 flex justify-end mt-8 md:mt-0">
          <div className="max-w-[200px] shadow-lg">
            {/* Replace this placeholder with an actual image tag */}
            <Image 
              src="/imags/footerImg.webp" 
              alt="Esquire India Magazine Cover" 
              className="w-full h-auto object-cover"
              width={1000}
              height={1000}
            />
          </div>
        </div>
        
      </div>

      {/* --- Divider Line --- */}
      <hr className="my-1 border-gray-500" />
      
      {/* 2. Other Sites Section */}
      <div className=" flex items-center justify-between ">
        <h3 className="text-lg font-bold uppercase">OTHER SITES :</h3>
        {/* <div className="flex flex-wrap w-full  space-x-6 text-sm justify-between"> */}
          <a href="#" className="hover:underline mr-4 ">MANIFEST LIFE</a>
          <a href="#" className="hover:underline mr-4 ">ROBB REPORT INDIA</a>
          <a href="#" className="hover:underline ">THE HOLLYWOOD REPORTER INDIA</a>
        {/* </div> */}
      </div>
      
      {/* 3. Copyright/Partner Section */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mt-8 text-xs text-gray-600 space-y-4 sm:space-y-0">
        
        {/* Left: Logos and Copyright Text */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center space-y-4 sm:space-y-0 sm:space-x-4">
          
          
          <p className="max-w-md">
            Esquire India is published by RP - Sanjiv Goenka Group under license from Hearst Communications, Inc., New York, United States of America
          </p>
        </div>
        
      </div>
      
    </footer>
  );
};

export default Footer;
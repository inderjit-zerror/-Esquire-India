import React from 'react';
import { FaWhatsapp, FaFacebookF, FaXTwitter, FaLink } from 'react-icons/fa6'; // FaXTwitter = Twitter/X icon

const SocialBar = () => {
  return (
    <div className="flex flex-col border border-black w-[40px] rounded-md overflow-hidden fixed top-[50%] left-[1%] translate-y-[-50%] max-sm:hidden">
      {/* WhatsApp */}
      <div className="w-full h-[40px] flex items-center justify-center border-b border-black hover:bg-red-500 transition hover:text-white">
        <FaWhatsapp className="text-[20px]" />
      </div>

      {/* Facebook */}
      <div className="w-full h-[40px] flex items-center justify-center border-b border-black hover:bg-red-500 transition hover:text-white">
        <FaFacebookF className="text-[20px]" />
      </div>

      {/* X (Twitter) */}
      <div className="w-full h-[40px] flex items-center justify-center border-b border-black hover:bg-red-500 transition hover:text-white">
        <FaXTwitter className="text-[20px]" />
      </div>

      {/* Share / Link */}
      <div className="w-full h-[40px] flex items-center justify-center hover:bg-red-500 transition hover:text-white">
        <FaLink className="text-[20px]" />
      </div>
    </div>
  );
};

export default SocialBar;
import React from "react";

const NewsletterSignup = () => {
  return (
    <div className="bg-black text-white py-12 px-6 flex flex-col items-center py-[60px]">
      {/* Heading */}
      <h2 className="text-3xl md:text-4xl font-serif mb-4 text-center">
        Value delivered straight to your inbox
      </h2>

      {/* Subheading */}
      <p className="text-gray-300 text-center mb-6">
        Every quarter, we deliver a newsletter packed with insights.
      </p>

      {/* Features */}
      <div className="flex flex-col sm:flex-row gap-4 mb-6 text-gray-200 text-center sm:text-left">
        <div className="flex items-center gap-2">
          <span className="text-red-500 font-bold bg-white px-[5px] rounded-full">✔</span>
          Exclusive guides
        </div>
        <div className="flex items-center gap-2">
          <span className="text-red-500 font-bold bg-white px-[5px] rounded-full">✔</span>
          Trend reviews
        </div>
        <div className="flex items-center gap-2">
          <span className="text-red-500 font-bold bg-white px-[5px] rounded-full">✔</span>
          New publications
        </div>
      </div>

      {/* Input + Button */}
      <div className="w-full max-w-md flex text-white">
        <input
          type="email"
          placeholder="Your e-mail address"
          className="flex-1 px-4 py-3 text-white rounded-l-md focus:outline-none border-[0.5px] border-[#c5c5c5]"
        />
        <button className="bg-red-500 text-white px-6 py-3 rounded-r-md hover:bg-red-600 transition">
          Sign up
        </button>
      </div>

      {/* Disclaimer */}
      <p className="text-gray-500 text-sm mt-4 text-center">
        By subscribing, you agree to receive emails from us as per our{" "}
        <a href="#" className="underline">
          terms
        </a>{" "}
        and{" "}
        <a href="#" className="underline">
          privacy policy
        </a>
        .
      </p>
    </div>
  );
};

export default NewsletterSignup;
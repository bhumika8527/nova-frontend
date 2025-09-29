// src/components/Hero.jsx
import React from "react";
import { assets } from "../assets/assets";
import { useNavigate } from "react-router-dom";

const Hero = () => {
  const navigate = useNavigate();


  return (
    <div
      className="px-4 sm:px-20 xl:px-32 relative flex flex-col w-full justify-center min-h-screen bg-no-repeat bg-cover"
      style={{ backgroundImage: `url(${assets.gradientBackground})` }}
    >
      {/* TEXT */}
      <div className='text-center mb-6'>
        <h1 className='text-4xl sm:text-5xl xl:text-6xl font-extrabold text-gray-900 leading-tight mb-6'>Unlock the Power of AI for Your Ideas  </h1>
        <p className="text-lg sm:text-xl text-gray-700 mb-8 leading-relaxed">
          Turn thoughts into stunning blogs, images, and insights with{" "}
          <span className="font-semibold text-indigo-600">Lumina AI</span>.
          <br />
          <span className="block mt-2">
            Create, innovate, and stay ahead with next-gen AI tools at your fingertips.
          </span>
        </p>
      </div>
      {/* button  */}
      <div className="flex gap-4 justify-center">
        <button onClick={() => navigate('/ai')} className="px-6 py-3 rounded-full bg-indigo-600 text-white font-semibold shadow-md hover:bg-indigo-700 transition duration-300">
          Start Creating Now
        </button>

        <button className="px-6 py-3 rounded-full border border-indigo-600 text-indigo-600 font-semibold hover:bg-indigo-50 transition duration-300">
          Watch Demo
        </button>
      </div>
      <div className='flex items-center gap-4 mt-8 mx-auto text-grey-600'>
        <img src={assets.user_group} alt=" " className='h-8' /> Trusted by 10K people
      </div>


    </div>
  );
};

export default Hero;




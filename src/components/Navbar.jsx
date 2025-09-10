import React from 'react';
import { assets } from '../assets/assets';
import { useNavigate } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useClerk, UserButton, useUser } from '@clerk/clerk-react';

const Navbar = () => {
  const navigate = useNavigate();
  const { user } = useUser();
  const { openSignIn } = useClerk();
  return (
    <div className=" fixed top-0 z-50 w-full backdrop-blur-md bg-white/70 shadow-md flex justify-between items-center py-3 px-6 sm:px-20 xl:px-32">
      {/* Logo */}
      <img
        src={assets.logo}
        alt="logo"
        className="w-24 sm:w-28 cursor-pointer"
        onClick={() => navigate('/')}
      />
     
      {/* Right Section */}
      {user ? (
        <UserButton />
      ) : (
        <button
          onClick={() => openSignIn()}
          className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-2 rounded-full transition-all duration-300 cursor-pointer"
        >
          Let's Begin <ArrowRight className="w-4 h-4" />
        </button>
      )}
    </div>
  );
};

export default Navbar;

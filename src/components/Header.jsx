import React from 'react';
import { FiBell, FiSearch, FiMenu } from 'react-icons/fi';

const Header = () => {
  return (
    <header className="bg-white border-b border-gray-100 px-6 py-4 flex items-center justify-between sticky top-0 z-10">
      <div className="flex items-center gap-4">
        <button className="md:hidden text-gray-500 hover:text-[#6063ee] transition-colors">
          <FiMenu className="text-2xl" />
        </button>
        <div className="relative hidden md:block">
          <FiSearch className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
          <input 
            type="text" 
            placeholder="ابحث عن..." 
            className="bg-[#f8f9fa] border-none rounded-xl py-2 pr-10 pl-4 w-64 focus:outline-none focus:ring-2 focus:ring-[#6063ee]/20 transition-all text-sm"
          />
        </div>
      </div>

      <div className="flex items-center gap-4">
        <button className="relative text-gray-500 hover:text-[#6063ee] transition-colors p-2 bg-[#f8f9fa] rounded-xl hover:bg-indigo-50">
          <FiBell className="text-xl" />
          <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white"></span>
        </button>
      </div>
    </header>
  );
};

export default Header;

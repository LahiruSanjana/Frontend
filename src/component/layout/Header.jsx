import React from "react";
import {User} from 'lucide-react';
const Header = ({ toggleSidebar, isSidebarOpen }) => {
  return (
    <header
      className={`fixed top-0 bg-white shadow z-40 transition-all duration-300 ${
        isSidebarOpen ? 'left-64 w-[calc(100%-16rem)]' : 'left-0 w-full'
      }`}
    >
      <div className="h-16 px-4 sm:px-2 lg:px-4 flex items-center justify-between">
        <button
          onClick={toggleSidebar}
          className="bg-slate-800 text-white p-2 rounded-md hover:bg-slate-700 focus:outline-none"
        >
          <svg
            className="h-6 w-6"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M4 6h16M4 12h16M4 18h16"
            />
          </svg>
        </button>
        <h1 className="text-2xl font-bold text-slate-900">Learning Dashboard</h1>
        <div className="flex items-center space-x-4">
          <User className="h-8 w-8 text-slate-600" />
        </div>
      </div>
    </header>
  );
};

export default Header;
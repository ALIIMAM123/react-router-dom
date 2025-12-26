import React, { useState } from "react";
import { Menu, X } from "lucide-react"; // icon library
import {useNavigate} from 'react-router-dom'

const Navbar = () => {
  const navigate = useNavigate()
  const [isOpen, setIsOpen] = useState(false);

  const handleToggle = () => setIsOpen(!isOpen);

  // const handleLogout = () => {
  //   localStorage.removeItem("jobToken");
  //   window.location.href = "/loginJob"; // or use navigate()
  // };

  const handleLogout = () => {
    localStorage.removeItem('jobToken');
    navigate('/login')
  }

  return (
    <nav className="sticky top-0 z-50 bg-gray-900 text-white shadow-md">
      {/* ✅ Navbar container */}
      <div className="max-w-7xl mx-auto px-4 py-3 flex justify-between items-center">
        {/* Logo */}
        <div className="text-2xl font-bold text-blue-400 tracking-wide">
          MyStore
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex space-x-8 text-sm font-medium">
          <a href="#home" className="hover:text-blue-400 transition">
            Home
          </a>
          <a href="#products" className="hover:text-blue-400 transition">
            Products
          </a>
          <a href="#about" className="hover:text-blue-400 transition">
            About
          </a>
          <a href="#contact" className="hover:text-blue-400 transition">
            Contact
          </a>
        </div>

        {/* Profile + Logout (Desktop) */}
        <div className="hidden md:flex items-center space-x-4">
          <span className="font-medium text-gray-300">👤 Ali Imam</span>
          <button
            onClick={handleLogout}
            className="bg-red-500 hover:bg-red-600 px-4 py-1 rounded-md text-sm font-semibold"
          >
            Logout
          </button>
        </div>

        {/* Hamburger Icon (Mobile) */}
        <div className="md:hidden flex items-center">
          <button onClick={handleToggle}>
            {isOpen ? (
              <X size={28} className="text-blue-400" />
            ) : (
              <Menu size={28} className="text-blue-400" />
            )}
          </button>
        </div>
      </div>

      {/* ✅ Mobile Menu (Slide from left to right) */}
      <div
        className={`fixed top-0 left-0 h-full w-3/4 bg-gray-800 shadow-2xl transform ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        } transition-transform duration-300 ease-in-out md:hidden`}
      >
        {/* Close button inside sidebar */}
        <div className="flex justify-between items-center px-4 py-3 border-b border-gray-700">
          <span className="text-xl font-bold text-blue-400">MyStore</span>
          <button onClick={handleToggle}>
            <X size={28} className="text-gray-300" />
          </button>
        </div>

        {/* Menu Items */}
        <div className="flex flex-col space-y-6 mt-6 px-6">
          <a
            href="#home"
            // onClick={handleToggle}
            className="hover:text-blue-400 transition"
          >
            Home
          </a>
          <a
            href="#products"
            // onClick={handleToggle}
            className="hover:text-blue-400 transition"
          >
            Products
          </a>
          <a
            href="#about"
            // onClick={handleToggle}
            className="hover:text-blue-400 transition"
          >
            About
          </a>
          <a
            href="#contact"
            // onClick={handleToggle}
            className="hover:text-blue-400 transition"
          >
            Contact
          </a>

          <div className="border-t border-gray-700 pt-6">
            <span className="block mb-3 text-gray-300">👤 Ali Imam</span>
            <button
              // onClick={handleLogout}
              className="bg-red-500 hover:bg-red-600 px-4 py-2 rounded-md w-full text-sm font-semibold"
            >
              Logout
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

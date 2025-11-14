// src/components/Navbar.jsx
import React from "react";
import logo from "../assets/logo.png";
import { navItems } from "../constants";

const Navbar = () => {
  return (
    <nav className="sticky top-0 z-50 py-3 backdrop-blur-lg border-b border-neutral-700/80 bg-white/80 dark:bg-black/50">
      <div className="container px-4 mx-auto flex justify-between items-center text-sm">
        {/* Logo */}
        <div className="flex items-center">
          <img className="h-10 w-10 mr-2" src={logo} alt="Logo" />
          <span className="text-xl font-bold tracking-tight">VirtualR</span>
        </div>

        {/* Navigation Links */}
        <ul className="hidden lg:flex space-x-12">
          {navItems.map((item, index) => (
            <li key={index}>
              <a href={item.href} className="hover:text-orange-600">
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Buttons */}
        <div className="hidden lg:flex space-x-4">
          <a href="#" className="py-2 px-3 border rounded-md hover:bg-gray-100">
            Sign In
          </a>
          <a
            href="#"
            className="bg-gradient-to-r from-orange-500 to-orange-800 py-2 px-3 rounded-md text-white"
          >
            Create Account
          </a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

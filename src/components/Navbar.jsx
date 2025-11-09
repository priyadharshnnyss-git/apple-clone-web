import React from 'react'
import { FaSearch, FaShoppingBag, FaBars } from "react-icons/fa";
import nav from "../assets/images/navbar.png"

const links = [<FaSearch />, <FaShoppingBag />];
const info = [
  "Store", "Mac", "iPad", "iPhone", "Watch", "AirPods",
  "TV & Home", "Entertainment", "Accessories", "Support"
];

const Navbar = () => {
  const [isOpen, setIsOpen] = React.useState(false);
  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <>
      {/* Transparent Sticky Navbar */}
      <div className="fixed top-0 left-0 w-full bg-black backdrop-blur-md 
                      h-12 flex items-center justify-center z-[100] shadow-lg">

        {/* Inner container */}
        <div className="w-full max-w-7xl px-4 flex items-center justify-between md:justify-center">

          {/* --- DESKTOP VIEW --- */}
          <div className="hidden md:flex items-center gap-8">
            {/* Apple Logo */}
            
            <img
              src={nav}
              alt="Apple Logo"
              className="w-4 h-4"
            />

            {/* Menu items */}
            <ul className="text-gray-200 flex gap-8 font-light text-xs font-sans">
              {info.map((item, index) => (
                <li key={index} className="cursor-pointer hover:text-white transition">
                  {item}
                </li>
              ))}
            </ul>

            {/* Icons */}
            <ul className="text-white flex items-center gap-5">
              {links.map((Link, index) => (
                <li key={index} className="cursor-pointer hover:text-gray-300 transition">
                  {Link}
                </li>
              ))}
            </ul>
          </div>

          {/* --- MOBILE VIEW --- */}
          <div className="flex items-center justify-between w-full md:hidden">
            <img
              src={nav}
              alt="Apple Logo"
              className="w-4 h-4"
            />
            <ul className="text-white flex items-center gap-5">
              {links.map((Link, index) => (
                <li key={index} className="cursor-pointer">
                  {Link}
                </li>
              ))}
              <li className="cursor-pointer" onClick={toggleMenu}>
                <FaBars />
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* --- Mobile Dropdown --- */}
      {isOpen && (
        <div className="md:hidden bg-black/80 backdrop-blur-md text-white p-4 fixed top-12 w-full z-[90]">
          {info.map((item, index) => (
            <div
              key={index}
              className="py-2 border-b border-gray-700 cursor-pointer hover:text-gray-300"
            >
              {item}
            </div>
          ))}
        </div>
      )}

      {/* --- Info Banner Below Navbar --- */}
      <div className="bg-gray-800 text-white p-4 text-center mt-12">
        <p className="text-sm sm:text-base font-medium leading-normal flex justify-center flex-wrap mx-3">
          <span>
            Get up to ₹10000 instant cashback on your favourite products with eligible cards.‡ Plus up to 6 months of
          </span>
          <span className="font-semibold ml-1">No Cost EMI.±</span>
          <a href="#" className="text-blue-400 hover:text-blue-300 ml-1 font-normal">Shop</a>
        </p>
      </div>
    </>
  );
};

export default Navbar;

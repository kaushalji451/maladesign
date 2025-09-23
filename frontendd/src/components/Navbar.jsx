"use client";
import React, { useState, useEffect } from "react";
import { FiSearch, FiShoppingCart, FiMenu, FiX } from "react-icons/fi";
import { Link } from "react-router-dom";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "Shop", href: "#" },
  { name: "Collections", href: "#" },
  { name: "About", href: "#" },
  { name: "Contact", href: "#" },
];

export default function Navbar() {
  const [visible, setVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > lastScrollY) {
        setVisible(false);
      } else {
        setVisible(true);
      }
      setLastScrollY(window.scrollY);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  return (
    <>
      <nav
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
          visible ? "translate-y-0" : "-translate-y-full"
        } bg-gradient-to-r from-[#1a1a1a]/90 via-[#121212]/80 to-[#1a1a1a]/90 backdrop-blur-md shadow-xl border-b border-[#bfa46f]/30`}
      >
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link
              to="/"
              className="text-[#bfa46f] font-bold text-2xl tracking-wide font-poppins select-none hover:text-[#d4c89a] transition-colors duration-300 "
            >
              <img src="/logo.png" alt="" className=" w-40 mt-2 "/>
            </Link>

            {/* Nav Links */}
            <ul className="hidden md:flex space-x-10 font-poppins text-white text-sm tracking-wide">
              {navLinks.map((link) => (
                <li key={link.name} className="relative group">
                  <Link
                    to={link.href}
                    className="px-1 py-1 transition-colors duration-300 hover:text-[#bfa46f]"
                  >
                    {link.name}
                  </Link>
                  <span
                    className="absolute left-0 -bottom-1 w-full h-[2px] bg-gradient-to-r from-[#bfa46f] to-[#d4c89a] opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded"
                    aria-hidden="true"
                  />
                </li>
              ))}
            </ul>

            {/* Icons */}
            <div className="flex items-center space-x-6">
              <button
                aria-label="Search"
                className="text-white hover:text-[#bfa46f] transition-colors duration-300 focus:outline-none"
              >
                <FiSearch size={20} />
              </button>

              <button
                aria-label="Cart"
                className="text-white hover:text-[#bfa46f] transition-colors duration-300 focus:outline-none relative"
              >
                <FiShoppingCart size={20} />
              </button>

              {/* Hamburger */}
              <button
                aria-label="Toggle menu"
                className="md:hidden text-white hover:text-[#bfa46f] transition-colors duration-300 focus:outline-none"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              >
                {mobileMenuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-[#1a1a1a]/95 backdrop-blur-md shadow-inner border-t border-[#bfa46f]/30">
            <ul className="flex flex-col space-y-4 px-6 py-6 font-poppins text-white text-base tracking-wide">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.href}
                    className="block transition-colors duration-300 hover:text-[#d4c89a]"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}
      </nav>

      {/* Spacer */}
      <div className="h-16"></div>
    </>
  );
}

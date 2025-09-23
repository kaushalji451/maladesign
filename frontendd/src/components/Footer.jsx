"use client";
import React from "react";
import { FaInstagram, FaFacebookF, FaPinterestP } from "react-icons/fa";
import { Link } from "react-router-dom";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "Shop", href: "#" },
  { name: "About", href: "#" },
  { name: "Contact", href: "#" },
];

const socialLinks = [
  { name: "Instagram", href: "https://instagram.com", icon: <FaInstagram size={20} /> },
  { name: "Facebook", href: "https://facebook.com", icon: <FaFacebookF size={20} /> },
  { name: "Pinterest", href: "https://pinterest.com", icon: <FaPinterestP size={20} /> },
];

export default function Footer() {
  return (
    <footer className="bg-gradient-to-t from-[#1a1a1a]/95 via-[#121212]/90 to-[#1a1a1a]/95 text-white font-poppins select-none shadow-inner">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 flex flex-col md:flex-row justify-between items-start md:items-center gap-10 md:gap-0 ">
        
        {/* Logo + Tagline */}
        <div className="flex flex-col space-y-2 max-w-xs">
          <Link to="/" className="text-[#bfa46f] font-semibold text-2xl tracking-wide hover:text-[#d4c89a] transition-colors duration-300">
            <img src="/logo2.png" alt="Gimni Logo" className="w-40" />
          </Link>
        </div>

        {/* Quick Links */}
        <nav aria-label="Footer Navigation" className="flex space-x-8">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.href}
              className="text-[#d4c89a] hover:text-[#bfa46f] transition-colors duration-300 text-sm tracking-wide"
            >
              {link.name}
            </Link>
          ))}
        </nav>

        {/* Social Links */}
        <div className="flex space-x-6">
          {socialLinks.map(({ name, href, icon }) => (
            <Link
              key={name}
              to={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={name}
              className="text-[#bfa46f] hover:text-[#e6d89c] transition-colors duration-300"
            >
              {icon}
            </Link>
          ))}
        </div>
      </div>

      {/* Bottom strip */}
      <div className="bg-[#0d0d0d] text-[#bfa46f]/70 text-center text-xs py-3 font-poppins select-none border-t border-[#bfa46f]/20">
        © 2025 Mala Design. All Rights Reserved.
      </div>
    </footer>
  );
}

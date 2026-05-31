"use client";

import { Socials } from "@/constants";
import React, { useState, useEffect } from "react";
import { RxGithubLogo, RxLinkedinLogo } from "react-icons/rx";
import { FaFacebook, FaInstagram } from "react-icons/fa";
import { Bars3Icon, XMarkIcon } from "@heroicons/react/24/solid";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="w-full h-[65px] fixed top-0 shadow-lg shadow-[#2A0E61]/50 bg-[#03001417] backdrop-blur-md z-50 px-4 sm:px-6 md:px-10">
      <div className="w-full h-full flex flex-row items-center justify-between m-auto">
        <a
          href="#about-me"
          className="h-auto w-auto flex flex-row items-center"
        >
          <span className="font-bold text-gray-300 text-sm sm:text-base">
            O.Elouragini
          </span>
        </a>

        <div className="hidden md:flex flex-row items-center justify-between w-auto">
          <div className="flex items-center gap-4 lg:gap-6 border border-[#7042f861] bg-[#0300145e] px-4 lg:px-[20px] py-[10px] rounded-full text-gray-200 text-sm lg:text-base">
            <a href="#about-me" className="cursor-pointer hover:text-white transition-colors">
              About me
            </a>
            <a href="#skills" className="cursor-pointer hover:text-white transition-colors">
              Skills
            </a>
            <a href="#projects" className="cursor-pointer hover:text-white transition-colors">
              Projects
            </a>
          </div>
        </div>

        <div className="hidden md:flex flex-row gap-3 lg:gap-5">
          {Socials.map((social) => (
            <a href={social.url} key={social.name} target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-white transition-colors">
              {social.name === "GitHub" && <RxGithubLogo size={22} />}
              {social.name === "LinkedIn" && <RxLinkedinLogo size={22} />}
              {social.name === "Facebook" && <FaFacebook size={22} />}
              {social.name === "Instagram" && <FaInstagram size={22} />}
            </a>
          ))}
        </div>

        <button
          className="md:hidden text-gray-300 hover:text-white focus:outline-none z-50"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          {menuOpen ? <XMarkIcon className="w-7 h-7" /> : <Bars3Icon className="w-7 h-7" />}
        </button>
      </div>

      {menuOpen && (
        <div className="md:hidden fixed inset-0 top-0 left-0 w-full h-screen bg-[#030014e8] backdrop-blur-lg flex flex-col items-center justify-center gap-10 z-40">
          <div className="flex flex-col items-center gap-8 text-gray-200 text-xl">
            <a href="#about-me" onClick={closeMenu} className="cursor-pointer hover:text-transparent hover:bg-clip-text hover:bg-gradient-to-r hover:from-purple-400 hover:to-cyan-400 transition-all">
              About me
            </a>
            <a href="#skills" onClick={closeMenu} className="cursor-pointer hover:text-transparent hover:bg-clip-text hover:bg-gradient-to-r hover:from-purple-400 hover:to-cyan-400 transition-all">
              Skills
            </a>
            <a href="#projects" onClick={closeMenu} className="cursor-pointer hover:text-transparent hover:bg-clip-text hover:bg-gradient-to-r hover:from-purple-400 hover:to-cyan-400 transition-all">
              Projects
            </a>
          </div>
          <div className="flex flex-row gap-6 mt-4">
            {Socials.map((social) => (
              <a href={social.url} key={social.name} target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-white transition-colors" onClick={closeMenu}>
                {social.name === "GitHub" && <RxGithubLogo size={28} />}
                {social.name === "LinkedIn" && <RxLinkedinLogo size={28} />}
                {social.name === "Facebook" && <FaFacebook size={28} />}
                {social.name === "Instagram" && <FaInstagram size={28} />}
              </a>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default Navbar;

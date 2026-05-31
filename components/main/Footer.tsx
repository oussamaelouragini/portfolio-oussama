import React from "react";
import { RxGithubLogo, RxLinkedinLogo } from "react-icons/rx";
import { FaFacebook, FaInstagram } from "react-icons/fa";

const Footer = () => {
  return (
    <div className="w-full h-full bg-transparent text-gray-200 shadow-lg p-4 sm:p-[15px]">
      <div className="w-full flex flex-col items-center justify-center m-auto">
        <div className="font-bold text-lg sm:text-[20px] mb-4 sm:mb-[15px]">About</div>
        <div className="flex flex-col items-center gap-3">
          <a
            href="mailto:oussama.elouragini@gmail.com"
            className="flex flex-row items-center cursor-pointer text-sm sm:text-[15px] hover:text-white transition-colors"
          >
            <span className="select-all">oussama.elouragini@gmail.com</span>
          </a>
          <a
            href="https://github.com/oussamaelouragini"
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-row items-center cursor-pointer hover:text-white transition-colors"
          >
            <RxGithubLogo />
            <span className="text-sm sm:text-[15px] ml-[6px]">GitHub</span>
          </a>
          <a
            href="https://www.linkedin.com/in/oussama-elouragini-42b7893a8"
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-row items-center cursor-pointer hover:text-white transition-colors"
          >
            <RxLinkedinLogo />
            <span className="text-sm sm:text-[15px] ml-[6px]">LinkedIn</span>
          </a>
          <a
            href="https://www.facebook.com/oussama.elouragini.3"
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-row items-center cursor-pointer hover:text-white transition-colors"
          >
            <FaFacebook />
            <span className="text-sm sm:text-[15px] ml-[6px]">Facebook</span>
          </a>
          <a
            href="https://www.instagram.com/elouragini/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-row items-center cursor-pointer hover:text-white transition-colors"
          >
            <FaInstagram />
            <span className="text-sm sm:text-[15px] ml-[6px]">Instagram</span>
          </a>
        </div>
      </div>
    </div>
  );
};

export default Footer;

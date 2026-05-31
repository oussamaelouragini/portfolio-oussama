import React from "react";
import HeroContent from "../sub/HeroContent";

const Hero = () => {
  return (
    <div className="relative flex flex-col h-full w-full" id="about-me">
      <video
        autoPlay
        muted
        loop
        playsInline
        className="rotate-180 absolute top-[-340px] h-full w-full left-0 z-[1] object-cover"
      >
        <source src="/blackhole.webm" type="video/webm" />
      </video>
      <div className="absolute inset-0 bg-gradient-to-b from-[#030014]/60 via-transparent to-[#030014]/60 z-[2]" />
      <HeroContent />
    </div>
  );
};

export default Hero;

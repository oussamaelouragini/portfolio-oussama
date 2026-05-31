import { All_skills } from "@/constants";
import React from "react";
import SkillDataProvider from "../sub/SkillDataProvider";
import SkillText from "../sub/SkillText";

const Skills = () => {
  return (
    <section
      id="skills"
      className="flex flex-col items-center justify-center gap-3 h-full relative overflow-hidden pb-40 md:pb-80 py-10 md:py-20"
      style={{ transform: "scale(0.9)" }}
    >
      <SkillText />

      <h1 className="text-3xl sm:text-4xl md:text-[40px] font-semibold text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-cyan-500 py-6 md:py-10">
        Skills
      </h1>

      <div className="flex flex-col items-center gap-5 max-w-[90vw] sm:max-w-none">
        <div className="flex flex-row justify-center gap-5 flex-wrap">
          {All_skills.slice(0, 5).map((skill, index) => (
            <SkillDataProvider
              key={index}
              src={skill.Image}
              width={skill.width}
              height={skill.height}
              index={index}
            />
          ))}
        </div>
        <div className="flex flex-row justify-center gap-5 flex-wrap">
          {All_skills.slice(5, 9).map((skill, index) => (
            <SkillDataProvider
              key={index}
              src={skill.Image}
              width={skill.width}
              height={skill.height}
              index={index}
            />
          ))}
        </div>
        <div className="flex flex-row justify-center gap-5 flex-wrap">
          {All_skills.slice(9, 12).map((skill, index) => (
            <SkillDataProvider
              key={index}
              src={skill.Image}
              width={skill.width}
              height={skill.height}
              index={index}
            />
          ))}
        </div>
        <div className="flex flex-row justify-center gap-5 flex-wrap">
          {All_skills.slice(12, 14).map((skill, index) => (
            <SkillDataProvider
              key={index}
              src={skill.Image}
              width={skill.width}
              height={skill.height}
              index={index}
            />
          ))}
        </div>
      </div>

      <div className="w-full h-full absolute">
        <div className="w-full h-full z-[-10] opacity-30 absolute flex items-center justify-center bg-cover">
          <video
            className="w-full h-auto"
            preload="false"
            playsInline
            loop
            muted
            autoPlay
            src="/cards-video.webm"
          />
        </div>
      </div>
    </section>
  );
};

export default Skills;

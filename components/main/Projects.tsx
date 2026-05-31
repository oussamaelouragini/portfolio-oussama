import React from "react";
import ProjectCard from "../sub/ProjectCard";

const Projects = () => {
  return (
    <div
      className="flex flex-col items-center justify-center py-20"
      id="projects"
    >
      <div className="flex items-center justify-between w-full px-4 sm:px-6 md:px-10">
        <h1 className="text-3xl sm:text-4xl md:text-[40px] font-semibold text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-cyan-500 py-10 md:py-20">
          My Projects
        </h1>
        <a
          href="https://github.com/oussamaelouragini"
          target="_blank"
          rel="noopener noreferrer"
          className="text-cyan-400 hover:text-cyan-300 font-semibold text-lg transition-colors"
        >
          See all ↗
        </a>
      </div>
      <div className="h-full w-full flex flex-col md:flex-row gap-6 md:gap-10 px-4 sm:px-6 md:px-10">
        <ProjectCard
          src="/Expense tracker.png"
          title="Expense Tracker"
          description=""
          link="https://github.com/oussamaelouragini/expensetracker"
        />
        <ProjectCard
          src="/boomrang.png"
          title="Boomrang"
          description=""
          link="https://github.com/oussamaelouragini/Boomerang"
        />
        <ProjectCard
          src="/Finder.png"
          title="Finder"
          description=""
          link="https://github.com/oussamaelouragini/Finder"
        />
      </div>
    </div>
  );
};

export default Projects;

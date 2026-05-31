import Image from "next/image";
import React from "react";

interface Props {
  src: string;
  title: string;
  description: string;
  link: string;
}

const ProjectCard = ({ src, title, description, link }: Props) => {
  return (
    <a
      href={link}
      target="_blank"
      rel="noopener noreferrer"
      className="group relative overflow-hidden rounded-lg shadow-lg border border-[#2A0E61] block flex-1 transition-all duration-300 hover:scale-[1.02] hover:shadow-[0_0_30px_rgba(168,85,247,0.3)]"
    >
      <div className="relative w-full overflow-hidden">
        <Image
          src={src}
          alt={title}
          width={0}
          height={0}
          sizes="100vw"
          className="w-full h-auto transition-transform duration-300 group-hover:scale-110"
        />
      </div>

      <div className="relative p-4">
        <h1 className="text-xl font-semibold text-white group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-purple-400 group-hover:to-cyan-400 transition-all">
          {title}
        </h1>
        {description && (
          <p className="mt-2 text-gray-300 text-sm">{description}</p>
        )}
      </div>
    </a>
  );
};

export default ProjectCard;

"use client";

import React from "react";
import type { Project } from "@/types/portfolio";

interface ProjectCardProps {
  project: Project;
  index: number;
  total: number;
  cardRef: (el: HTMLAnchorElement | null) => void;
}

const ProjectCard: React.FC<ProjectCardProps> = ({
  project,
  index,
  total,
  cardRef,
}) => {
  const { webp, avif } = project.image;

  const getLargestSrc = (variant: typeof webp) => {
    const keys = Object.keys(variant).map(Number);
    const largest = Math.max(...keys);
    const val = variant[largest];
    return typeof val === "string" ? val : (val as { src: string }).src;
  };

  const getSrcSet = (variant: typeof webp) => {
    return Object.entries(variant)
      .map(([width, src]) => `${typeof src === "string" ? src : (src as { src: string }).src} ${width}w`)
      .join(", ");
  };

  const largestSrc = getLargestSrc(webp);

  return (
    <a
      ref={cardRef}
      href={project.link}
      target="_blank"
      rel="noreferrer"
      className="group relative w-[90%] shrink-0 overflow-hidden rounded-3xl bg-zinc-900 aspect-[2.1/1] sm:w-[60%] md:w-[45%] lg:w-[45%]"
    >
      {/* Blurred background */}
      <picture>
        <source
          type="image/avif"
          srcSet={getSrcSet(avif)}
          sizes="(max-width:640px) 90vw, (max-width:1024px) 45vw, 45vw"
        />
        <source
          type="image/webp"
          srcSet={getSrcSet(webp)}
          sizes="(max-width:640px) 90vw, (max-width:1024px) 45vw, 45vw"
        />
        <img
          src={largestSrc}
          alt=""
          aria-hidden="true"
          loading="lazy"
          className="absolute inset-0 h-full w-full scale-110 object-cover object-center blur-2xl opacity-70"
        />
      </picture>

      {/* Main image */}
      <picture>
        <source
          type="image/avif"
          srcSet={getSrcSet(avif)}
          sizes="(max-width:640px) 90vw, (max-width:1024px) 45vw, 45vw"
        />
        <source
          type="image/webp"
          srcSet={getSrcSet(webp)}
          sizes="(max-width:640px) 90vw, (max-width:1024px) 45vw, 45vw"
        />
        <img
          src={largestSrc}
          alt={project.title}
          loading="lazy"
          className="relative h-full w-full object-cover object-center transition-all duration-500 group-hover:scale-105 group-hover:blur-xs"
        />
      </picture>

      <div className="absolute inset-0 bg-black/20 transition-colors duration-500 group-hover:bg-black/60" />

      <span className="absolute right-4 top-4 rounded-full bg-white/15 px-3 py-2 text-xs backdrop-blur-md text-white font-medium">
        {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
      </span>

      <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-6 md:p-8 lg:p-10 text-white">
        <h3 className="font-semibold font-body text-base sm:text-lg lg:text-2xl">
          {project.title}
        </h3>

        <p className="mt-1 sm:mt-2 max-h-24 sm:max-h-0 overflow-hidden font-logo text-xs sm:text-sm text-white/80 font-semibold opacity-70 sm:opacity-0 transition-all duration-500 sm:group-hover:max-h-24 sm:group-hover:opacity-100 line-clamp-3">
          {project.description}
        </p>
      </div>

      <span className="absolute bottom-6 right-6 flex h-9 w-9 items-center justify-center rounded-full bg-white/15 backdrop-blur-md transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 text-white">
        <i className="ri-arrow-right-up-line text-lg"></i>
      </span>
    </a>
  );
};

export default ProjectCard;

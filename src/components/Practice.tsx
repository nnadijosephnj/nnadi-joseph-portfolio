"use client";

import React from "react";
import { motion } from "framer-motion";
import { PRACTICE_PROJECTS } from "@/data/practice";
import type { PracticeProject } from "@/types/portfolio";

const Practice: React.FC = () => {
  const total = PRACTICE_PROJECTS.length;
  const centerIndex = (total - 1) / 2;
  const anglePerCard = 5;
  const dropStrength = 5;

  const renderProjectImage = (
    image: PracticeProject["image"],
    title: string
  ) => {
    const hasAvif = image?.avif && Object.keys(image.avif).length > 0;
    const hasWebp = image?.webp && Object.keys(image.webp).length > 0;

    const fallbackSrc =
      typeof image.fallback === "string"
        ? image.fallback
        : (image.fallback as { src: string }).src;

    if (!hasAvif && !hasWebp) {
      return (
        <img
          src={fallbackSrc}
          alt={title}
          className="h-full w-full object-cover"
        />
      );
    }

    const avifSrcSet = hasAvif
      ? Object.entries(image.avif!)
          .map(([width, src]) => `${typeof src === "string" ? src : (src as { src: string }).src} ${width}w`)
          .join(", ")
      : undefined;

    const webpSrcSet = hasWebp
      ? Object.entries(image.webp!)
          .map(([width, src]) => `${typeof src === "string" ? src : (src as { src: string }).src} ${width}w`)
          .join(", ")
      : undefined;

    return (
      <picture className="h-full w-full block">
        {hasAvif && (
          <source
            type="image/avif"
            srcSet={avifSrcSet}
            sizes="(max-width: 768px) 80vw, 11rem"
          />
        )}
        {hasWebp && (
          <source
            type="image/webp"
            srcSet={webpSrcSet}
            sizes="(max-width: 768px) 80vw, 11rem"
          />
        )}
        <img
          src={fallbackSrc}
          alt={title}
          className="h-full w-full object-cover"
        />
      </picture>
    );
  };

  return (
    <section id="demo" className="relative w-full bg-gray-300 px-4 py-24">
      {/* Heading */}
      <div className="mx-auto mb-16 max-w-2xl text-center md:mb-24">
        <p className="mb-3 text-xs font-semibold tracking-[0.2em] text-gray-500 md:text-sm">
          PRACTICE
        </p>
        <h2 className="mb-4 text-3xl font-semibold text-gray-900 md:text-5xl font-heading">
          Projects I Built to Learn by Doing
        </h2>
        <p className="text-sm text-gray-600 md:text-base font-body">
          Small, self-directed builds, each one a concept I turned into
          something real before it ever became client work.
        </p>
      </div>

      {/* Fanned card row */}
      <div className="flex items-end justify-center px-2">
        {PRACTICE_PROJECTS.map((project, i) => {
          const offset = i - centerIndex;
          const rotation = offset * anglePerCard;
          const drop = Math.pow(offset, 2) * dropStrength;

          return (
            <div
              key={project.id}
              style={{
                transform: `rotate(${rotation}deg) translateY(${drop}px)`,
                transformOrigin: "bottom center",
                zIndex: total - Math.abs(offset),
              }}
              className={`relative w-[clamp(4.75rem,16vw,11rem)] aspect-5/7 shrink-0
  ${i === 0 ? "" : "-ml-[clamp(2.375rem,8vw,5.5rem)]"}`}
            >
              <motion.a
                href={project.link}
                target="_blank"
                rel="noreferrer"
                whileHover={{
                  scale: 1.12,
                  rotate: -rotation,
                  y: -drop - 24,
                  zIndex: 50,
                }}
                whileTap={{
                  scale: 1.12,
                  rotate: -rotation,
                  y: -drop - 24,
                  zIndex: 50,
                }}
                transition={{ type: "spring", stiffness: 260, damping: 20 }}
                className="group relative block h-full w-full overflow-hidden rounded-2xl border border-gray-200 shadow-lg cursor-pointer"
              >
                {renderProjectImage(project.image, project.title)}

                <div className="absolute inset-0 flex items-center justify-center bg-black/0 opacity-0 transition-all duration-300 group-hover:bg-black/40 group-hover:opacity-100">
                  <i className="ri-external-link-line text-2xl text-white"></i>
                </div>

                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent px-3 py-2">
                  <p className="truncate text-xs font-medium text-white sm:text-sm">
                    {project.title}
                  </p>
                </div>
              </motion.a>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default Practice;

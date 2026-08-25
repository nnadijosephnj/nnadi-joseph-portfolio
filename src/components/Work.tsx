"use client";

import React, { useRef } from "react";
import projects from "@/data/projects";
import ProjectCard from "./ProjectCard";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const Work: React.FC = () => {
  const scope = useRef<HTMLElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<HTMLAnchorElement[]>([]);

  cardRefs.current = [];

  const addCardRef = (el: HTMLAnchorElement | null) => {
    if (el && !cardRefs.current.includes(el)) {
      cardRefs.current.push(el);
    }
  };

  const handleScroll = (direction: "left" | "right") => {
    if (!cardsRef.current) return;
    const scrollAmount = 450;
    cardsRef.current.scrollBy({
      left: direction === "left" ? -scrollAmount : scrollAmount,
      behavior: "smooth",
    });
  };

  useGSAP(
    () => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: scope.current,
          start: "top bottom",
          end: "top center",
          scrub: true,
        },
      });

      tl.fromTo(
        cardsRef.current,
        { filter: "blur(20px)" },
        { filter: "blur(0px)" },
        0
      ).fromTo(
        cardRefs.current,
        {
          y: 80,
          scale: 0.85,
          opacity: 0.3,
        },
        {
          y: 0,
          scale: 1,
          opacity: 1,
          rotate: 0,
          stagger: 0.1,
        },
        0
      );
    },
    { scope }
  );

  return (
    <section id="work" ref={scope} className="w-full bg-black px-6 sm:px-10 lg:px-20 pt-12 text-white">
      {/* Header Controls Bar with Navigation Arrows */}
      <div className="mx-auto max-w-7xl flex items-center justify-between mb-8">
        <div>
          <span className="text-xs font-semibold uppercase tracking-[0.25em] text-white/50 font-logo">
            FEATURED WORK
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold font-heading text-white mt-1">
            Selected Projects
          </h2>
        </div>

        {/* Circular Next & Previous Arrow Controls */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => handleScroll("left")}
            aria-label="Previous Slide"
            className="flex h-12 w-12 items-center justify-center rounded-full border border-white/30 text-white/80 transition-all duration-300 hover:border-white hover:bg-white/15 hover:text-white active:scale-95 cursor-pointer"
          >
            <i className="ri-arrow-left-s-line text-2xl" />
          </button>
          <button
            onClick={() => handleScroll("right")}
            aria-label="Next Slide"
            className="flex h-12 w-12 items-center justify-center rounded-full border border-white/30 text-white/80 transition-all duration-300 hover:border-white hover:bg-white/15 hover:text-white active:scale-95 cursor-pointer"
          >
            <i className="ri-arrow-right-s-line text-2xl" />
          </button>
        </div>
      </div>

      {/* Horizontal Carousel */}
      <div
        ref={cardsRef}
        className="flex gap-6 overflow-x-auto pb-25 scrollbar-none [&::-webkit-scrollbar]:hidden scroll-smooth"
      >
        {projects.map((project, index) => (
          <ProjectCard
            key={project.id}
            project={project}
            index={index}
            total={projects.length}
            cardRef={addCardRef}
          />
        ))}
      </div>
    </section>
  );
};

export default Work;

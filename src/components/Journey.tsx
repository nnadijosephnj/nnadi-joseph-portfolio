"use client";

import React, { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import profile768Avif from "@/assets/images/profile/profile-768.avif";
import profile768Webp from "@/assets/images/profile/profile-768.webp";
import profile1086Avif from "@/assets/images/profile/profile-1086.avif";
import profile1086Webp from "@/assets/images/profile/profile-1086.webp";
import mobileProfile480Avif from "@/assets/images/mobileProfile/mobileProfile-480.avif";
import mobileProfile480Webp from "@/assets/images/mobileProfile/mobileProfile-480.webp";
import mobileProfile768Avif from "@/assets/images/mobileProfile/mobileProfile-768.avif";
import mobileProfile768Webp from "@/assets/images/mobileProfile/mobileProfile-768.webp";
import mobileProfile819Avif from "@/assets/images/mobileProfile/mobileProfile-819.avif";
import mobileProfile819Webp from "@/assets/images/mobileProfile/mobileProfile-819.webp";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const journeyStages = [
  {
    tag: "01 / THE FOUNDATION",
    text: "I'm a self-taught developer, mechatronics enthusiast, and builder exploring the intersection of software, AI, robotics, and intelligent systems.",
  },
  {
    tag: "02 / HARDWARE & HARD WORK",
    text: "My journey started with web development, but it quickly grew beyond writing code for the screen. I began experimenting with hardware, embedded systems, robotics, and AI: learning by building, breaking things, and figuring them out along the way.",
  },
  {
    tag: "03 / EXPLORATION & PURPOSE",
    text: "From ESP32-based projects and robotics to full-stack applications, blockchain, and AI-powered systems, every project has pushed me into a new area. I don't want to simply learn technologies: I want to understand how they work, combine them, and build things that are actually useful.",
  },
  {
    tag: "04 / THE VISION",
    text: "I'm currently focused on strengthening my software engineering foundations while building real products, experimenting with emerging technologies, and turning ideas into working systems. From Africa to the world.",
  },
];

const Journey: React.FC = () => {
  const scope = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const stagesRef = useRef<HTMLDivElement[]>([]);
  stagesRef.current = [];

  const addStageRef = (el: HTMLDivElement | null) => {
    if (el && !stagesRef.current.includes(el)) stagesRef.current.push(el);
  };

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      // Desktop — pinned, smooth step-by-step crossfade
      mm.add("(min-width: 1024px)", () => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: scope.current,
            start: "top top",
            end: "+=300%",
            pin: true,
            scrub: 0.8,
            anticipatePin: 1,
          },
        });

        // Image reveal animation
        tl.fromTo(
          imageRef.current,
          { clipPath: "inset(15% 15% 15% 15% round 24px)", scale: 1.1 },
          { clipPath: "inset(0% 0% 0% 0% round 24px)", scale: 1, duration: 1 }
        );

        // Cross-fade story stages in sequence so only 1 stage is focused at a time
        stagesRef.current.forEach((stage, i) => {
          if (i === 0) {
            tl.fromTo(
              stage,
              { opacity: 0, y: 30, filter: "blur(8px)" },
              { opacity: 1, y: 0, filter: "blur(0px)", duration: 1 }
            );
          } else {
            // Fade out previous stage
            tl.to(
              stagesRef.current[i - 1],
              { opacity: 0, y: -20, filter: "blur(6px)", duration: 0.8 },
              "+=0.8"
            );
            // Fade in current stage
            tl.fromTo(
              stage,
              { opacity: 0, y: 30, filter: "blur(8px)" },
              { opacity: 1, y: 0, filter: "blur(0px)", duration: 1 }
            );
          }
        });
      });

      // Tablet + Mobile — image reveal only; stages are normal block flow
      mm.add("(max-width: 1023px)", () => {
        // Reveal the photo on scroll
        gsap.fromTo(
          imageRef.current,
          { clipPath: "inset(15% 15% 15% 15% round 24px)", scale: 1.05 },
          {
            clipPath: "inset(0% 0% 0% 0% round 24px)",
            scale: 1,
            scrollTrigger: {
              trigger: imageRef.current,
              start: "top 85%",
              end: "top 45%",
              scrub: true,
            },
          }
        );

        // Simple fade-in for each stage as it enters viewport
        stagesRef.current.forEach((stage) => {
          gsap.set(stage, { opacity: 0, y: 20 });
          gsap.to(stage, {
            opacity: 1,
            y: 0,
            duration: 0.6,
            ease: "power2.out",
            scrollTrigger: {
              trigger: stage,
              start: "top 90%",
              toggleActions: "play none none none",
            },
          });
        });
      });
    },
    { scope }
  );

  const getSrc = (img: typeof profile1086Webp) =>
    typeof img === "string" ? img : img.src;

  return (
    <section
      id="about"
      ref={scope}
      className="relative flex w-full flex-col items-center justify-center px-6 py-20 text-white
                 sm:px-10 md:flex-row md:gap-12 lg:h-screen lg:px-20 lg:py-0"
    >
      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-10 md:grid-cols-2 lg:gap-16">
        {/* Left: Profile Photo */}
        <div
          ref={imageRef}
          className="mx-auto w-full max-w-sm overflow-hidden rounded-3xl md:max-w-none"
        >
          <picture className="block h-full w-full">
            {/* 1. Mobile & Small screens (< 768px): Uses your dedicated mobile picture */}
            <source
              type="image/avif"
              media="(max-width: 767px)"
              srcSet={`${getSrc(mobileProfile480Avif)} 480w, ${getSrc(mobileProfile768Avif)} 768w, ${getSrc(mobileProfile819Avif)} 819w`}
              sizes="100vw"
            />
            <source
              type="image/webp"
              media="(max-width: 767px)"
              srcSet={`${getSrc(mobileProfile480Webp)} 480w, ${getSrc(mobileProfile768Webp)} 768w, ${getSrc(mobileProfile819Webp)} 819w`}
              sizes="100vw"
            />

            {/* 2. Desktop & Tablets (>= 768px): Uses your PC picture */}
            <source
              type="image/avif"
              media="(min-width: 768px)"
              srcSet={`${getSrc(profile768Avif)} 768w, ${getSrc(profile1086Avif)} 1086w`}
              sizes="(min-width: 1024px) 40vw, 50vw"
            />
            <source
              type="image/webp"
              media="(min-width: 768px)"
              srcSet={`${getSrc(profile768Webp)} 768w, ${getSrc(profile1086Webp)} 1086w`}
              sizes="(min-width: 1024px) 40vw, 50vw"
            />

            {/* Fallback image */}
            <img
              src={getSrc(profile1086Webp)}
              alt="Nnadi Joseph"
              className="aspect-4/5 w-full max-h-[50vh] object-cover object-top
                         sm:max-h-[55vh] md:aspect-3/4 md:max-h-[55vh] lg:h-[480px] lg:max-h-none"
              loading="lazy"
            />
          </picture>
        </div>

        {/* Right: Story Stages */}
        <div className="flex flex-col justify-center lg:min-h-[360px]">
          <span className="mb-4 text-xs font-semibold tracking-[0.25em] text-white/50 font-logo uppercase sm:text-sm">
            MY JOURNEY
          </span>

          {/* On mobile: normal stacked flow. On desktop (lg+): overlapping absolute for pinned crossfade */}
          <div className="relative w-full">
            {journeyStages.map((stage, i) => (
              <div
                key={i}
                ref={addStageRef}
                className={`flex flex-col gap-3
                  ${
                    /* Mobile: all stages stack naturally */
                    /* Desktop: only first is relative, rest are absolute for the crossfade */
                    i === 0
                      ? "relative mb-8 lg:mb-0"
                      : "relative mb-8 lg:absolute lg:inset-0 lg:mb-0"
                  }`}
              >
                <span className="text-xs font-semibold tracking-wider text-emerald-400 font-logo">
                  {stage.tag}
                </span>
                <p
                  className={`leading-relaxed text-white/90 font-body ${
                    i === journeyStages.length - 1
                      ? "text-lg font-medium text-white sm:text-xl lg:text-2xl"
                      : "text-base sm:text-lg lg:text-xl"
                  }`}
                >
                  {stage.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Journey;

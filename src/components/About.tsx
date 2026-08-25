"use client";

import React, { useRef } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const About: React.FC = () => {
  const scope = useRef<HTMLElement>(null);
  const eyebrowRef = useRef<HTMLSpanElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const paraRef = useRef<HTMLParagraphElement>(null);

  useGSAP(
    () => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: scope.current,
          start: "top 75%",
          toggleActions: "play none none none",
        },
      });

      tl.from(eyebrowRef.current, {
        y: 20,
        opacity: 0,
        duration: 0.5,
      })
        .from(
          headingRef.current,
          { y: 40, opacity: 0, duration: 0.7, ease: "power3.out" },
          "-=0.2"
        )
        .from(
          paraRef.current,
          { y: 20, opacity: 0, duration: 0.6 },
          "-=0.3"
        );
    },
    { scope }
  );

  return (
    <section
      ref={scope}
      id="about-me"
      className="relative w-full bg-black px-6 py-15 text-white sm:px-10 sm:py-28 md:py-32 lg:px-20"
    >
      <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
        {/* Eyebrow label */}
        <span
          ref={eyebrowRef}
          className="mb-4 text-xs font-semibold tracking-[0.2em] text-gray-400 sm:text-sm"
        >
          ABOUT ME
        </span>

        {/* Heading */}
        <h2
          ref={headingRef}
          className="font-logo text-3xl font-semibold leading-tight sm:text-4xl md:text-5xl lg:text-6xl"
        >
          Fueled by Curiosity,
          <br />
          Driven to Build
        </h2>

        {/* Subtext */}
        <p
          ref={paraRef}
          className="mt-6 max-w-2xl text-sm leading-relaxed text-gray-400 sm:text-base md:text-lg"
        >
          I&apos;m a self-taught developer and aspiring mechatronics engineer
          fascinated by the way software, hardware, AI, and intelligent systems
          come together. I&apos;m driven by curiosity, the desire to understand how
          things work, challenge what&apos;s possible, and turn ideas into something
          real. From software and blockchain to robotics and embedded systems, I
          learn by building, breaking, improving, and building again. I&apos;m not
          just learning technology; I&apos;m learning how to create with it.
        </p>
      </div>
    </section>
  );
};

export default About;

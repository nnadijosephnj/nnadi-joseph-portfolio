"use client";

import React from "react";
import mainimage480Avif from "@/assets/images/mainimage/mainimage-480.avif";
import mainimage480Webp from "@/assets/images/mainimage/mainimage-480.webp";
import mainimage768Avif from "@/assets/images/mainimage/mainimage-768.avif";
import mainimage768Webp from "@/assets/images/mainimage/mainimage-768.webp";
import mainimage1024Avif from "@/assets/images/mainimage/mainimage-1024.avif";
import mainimage1024Webp from "@/assets/images/mainimage/mainimage-1024.webp";
import mobile480Avif from "@/assets/images/mobileImage/mobileImage-480.avif";
import mobile480Webp from "@/assets/images/mobileImage/mobileImage-480.webp";
import mobile768Avif from "@/assets/images/mobileImage/mobileImage-768.avif";
import mobile768Webp from "@/assets/images/mobileImage/mobileImage-768.webp";
import mobile1024Avif from "@/assets/images/mobileImage/mobileImage-1024.avif";
import mobile1024Webp from "@/assets/images/mobileImage/mobileImage-1024.webp";

interface HeroProps {
  headingRef?: React.RefObject<HTMLHeadingElement | null>;
  paraRef?: React.RefObject<HTMLParagraphElement | null>;
  mobileRef?: React.RefObject<HTMLParagraphElement | null>;
  lgparaRef?: React.RefObject<HTMLParagraphElement | null>;
  buttonsRef?: React.RefObject<HTMLDivElement | null>;
}

const Hero: React.FC<HeroProps> = ({
  headingRef,
  paraRef,
  mobileRef,
  lgparaRef,
  buttonsRef,
}) => {
  return (
    <div id="home" className="p-3 mt-1.5 rounded-4xl">
      <section className="relative h-[94vh] w-full overflow-hidden rounded-4xl">
        <div className="absolute inset-0 h-full w-full">
          <picture className="absolute inset-0 z-0 h-full w-full block">
            {/* 1. Large Desktops & Laptops (min-width: 1024px) */}
            <source
              type="image/avif"
              media="(min-width: 1024px)"
              srcSet={typeof mainimage1024Avif === "string" ? mainimage1024Avif : mainimage1024Avif.src}
            />
            <source
              type="image/webp"
              media="(min-width: 1024px)"
              srcSet={typeof mainimage1024Webp === "string" ? mainimage1024Webp : mainimage1024Webp.src}
            />

            {/* 2. Tablets & Small Monitors (min-width: 768px) */}
            <source
              type="image/avif"
              media="(min-width: 768px)"
              srcSet={typeof mainimage768Avif === "string" ? mainimage768Avif : mainimage768Avif.src}
            />
            <source
              type="image/webp"
              media="(min-width: 768px)"
              srcSet={typeof mainimage768Webp === "string" ? mainimage768Webp : mainimage768Webp.src}
            />

            {/* 3. Phablets & Large Mobiles (min-width: 480px) */}
            <source
              type="image/avif"
              media="(min-width: 480px)"
              srcSet={typeof mobile1024Avif === "string" ? mobile1024Avif : mobile1024Avif.src}
            />
            <source
              type="image/webp"
              media="(min-width: 480px)"
              srcSet={typeof mobile1024Webp === "string" ? mobile1024Webp : mobile1024Webp.src}
            />

            {/* 4. Base Fallback Image for Small Mobiles */}
            <img
              src={typeof mobile480Webp === "string" ? mobile480Webp : mobile480Webp.src}
              alt="Hero background"
              width={1446}
              height={1088}
              className="absolute inset-0 h-full w-full object-cover object-center pointer-events-none"
              loading="eager"
            />
          </picture>
        </div>

        {/* Dark overlay */}
        <div className="absolute inset-0 bg-black/60 sm:bg-black/30" />

        {/* Content */}
        <div className="relative z-10 flex top-[28%] flex-col items-center justify-center gap-4 px-4 text-center sm:items-start sm:px-9 sm:text-left lg:px-8">
          <h1
            ref={headingRef as React.RefObject<HTMLHeadingElement>}
            className="max-w-3xl font-heading text-4xl font-bold text-accent sm:text-6xl lg:text-6xl leading-tight"
          >
            Welcome to <br /> My Portfolio
          </h1>

          <p
            ref={paraRef as React.RefObject<HTMLParagraphElement>}
            className="max-w-3xl font-body text-lg text-white sm:text-xl"
          >
            I build software, AI, robotics and <br className="lg:block sm:hidden" />
            intelligent systems that turn ideas into reality.
          </p>

          <p
            ref={mobileRef as React.RefObject<HTMLParagraphElement>}
            className="max-w-3xl font-logo text-sm text-white sm:block lg:hidden md:block"
          >
            Learning by building, <br />
            turning ideas into real products.
          </p>
        </div>

        {/* Content just for larger screen — bottom-left */}
        <div className="relative z-10 hidden lg:block lg:absolute md:hidden lg:right-8 lg:bottom-10 lg:text-right">
          <p
            ref={lgparaRef as React.RefObject<HTMLParagraphElement>}
            className="font-logo text-sm text-white/80"
          >
            Learning by building,<br />
            turning ideas into real products.
          </p>
        </div>

        {/* Buttons */}
        <div
          ref={buttonsRef as React.RefObject<HTMLDivElement>}
          className="relative z-10 top-[30%] flex justify-center gap-3 p-1 sm:justify-start lg:ml-4"
        >
          <a href="#contact">
            <button className="bg-text-muted px-6 py-3 rounded-4xl cursor-pointer active:scale-95 transition-transform font-logo font-semibold text-black hover:bg-white">
              Contact
            </button>
          </a>
          <a href="#work">
            <button className="bg-surface px-6 py-3 rounded-4xl active:scale-95 transition-transform font-semibold font-logo text-white hover:bg-neutral-700">
              View Work
            </button>
          </a>
        </div>
      </section>
    </div>
  );
};

export default Hero;

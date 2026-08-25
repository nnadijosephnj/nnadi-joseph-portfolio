"use client";

import React, { useRef, useLayoutEffect } from "react";
import gsap from "gsap";
import {
  SiReact,
  SiRedux,
  SiTailwindcss,
  SiGreensock,
  SiFramer,
  SiSupabase,
  SiGithub,
  SiVercel,
  SiRailway,
} from "react-icons/si";
import aiOpenai from "@/assets/icons/ai-openai.png";
import aiClaude from "@/assets/icons/ai-claude.png";
import type { TechStackItem } from "@/types/portfolio";

const stackLogos: TechStackItem[] = [
  { name: "React", Icon: SiReact, color: "#61DAFB" },
  { name: "Redux Toolkit", Icon: SiRedux, color: "#764ABC" },
  { name: "Tailwind CSS", Icon: SiTailwindcss, color: "#06B6D4" },
  { name: "GSAP", Icon: SiGreensock, color: "#88CE02" },
  { name: "Framer", Icon: SiFramer, color: "#0055FF" },
  { name: "Supabase", Icon: SiSupabase, color: "#3ECF8E" },
  { name: "GitHub", Icon: SiGithub, color: "#FFFFFF" },
  { name: "Vercel", Icon: SiVercel, color: "#FFFFFF" },
  { name: "Railway", Icon: SiRailway, color: "#C24CF2" },
];

const LogoGlyph: React.FC<{ logo: TechStackItem; className?: string }> = ({
  logo,
  className = "",
}) => {
  if (logo.Icon) {
    const Icon = logo.Icon;
    return (
      <Icon
        className={`text-gray-500 transition-colors duration-300 group-hover:text-[var(--hover-color)] ${className}`}
      />
    );
  }
  const imgSrc = typeof logo.src === "string" ? logo.src : logo.src?.src || "";
  return (
    <img
      src={imgSrc}
      alt={logo.name}
      className={`object-contain opacity-80 transition-all duration-300 group-hover:opacity-100 group-hover:scale-105 ${className}`}
    />
  );
};

const useMarquee = (
  trackRef: React.RefObject<HTMLDivElement | null>,
  { speed = 40, direction = 1 } = {}
) => {
  useLayoutEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const ctx = gsap.context(() => {
      const tween = gsap.to(track, {
        xPercent: direction > 0 ? -50 : 50,
        ease: "none",
        duration: speed,
        repeat: -1,
      });
      return () => tween.kill();
    });

    return () => ctx.revert();
  }, [trackRef, speed, direction]);
};

const LogoRow: React.FC<{
  items: TechStackItem[];
  speed: number;
  direction: number;
}> = ({ items, speed, direction }) => {
  const trackRef = useRef<HTMLDivElement>(null);
  useMarquee(trackRef, { speed, direction });
  const doubled = [...items, ...items];

  return (
    <div className="relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
      <div ref={trackRef} className="flex w-max gap-4 sm:gap-6">
        {doubled.map((logo, i) => (
          <div
            key={i}
            style={{ "--hover-color": logo.color } as React.CSSProperties}
            className="group flex h-24 w-24 shrink-0 flex-col items-center justify-center gap-2 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm transition-colors duration-300 hover:border-white/20 sm:h-28 sm:w-28"
          >
            <LogoGlyph logo={logo} className="h-8 w-8 sm:h-10 sm:w-10" />
            <span className="text-[10px] text-gray-500 sm:text-xs">
              {logo.name}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

const ModernProduction: React.FC = () => {
  const getImgSrc = (img: typeof aiOpenai) =>
    typeof img === "string" ? img : img.src;

  return (
    <section className="relative isolate overflow-hidden bg-black py-20 px-4 sm:py-28">
      <div className="relative z-10 mx-auto max-w-5xl text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-gray-400">
          Built With
        </p>
        <h2 className="mt-4 font-body text-4xl font-semibold text-white sm:text-5xl">
          A Modern, Production-Toolchain Stack
        </h2>
        <p className="mx-auto mt-4 max-w-xl font-logo text-sm text-gray-400 sm:text-base">
          A stack I chose for speed, reliability, and clean developer experience
          from state management to deployment.
        </p>
      </div>

      <div className="relative z-10 mx-auto mt-16 max-w-6xl px-6 sm:px-12">
        <LogoRow items={stackLogos} speed={35} direction={1} />
      </div>

      <div className="relative z-10 mt-24 text-center">
        <p className="text-sm sm:text-lg font-bold uppercase tracking-[0.35em] text-gray-300">
          AI Studio
        </p>
        <div className="mx-auto mt-8 max-w-4xl px-6 sm:px-12">
          <div className="flex flex-wrap items-center justify-center gap-8 sm:gap-12">
            <img
              src={getImgSrc(aiOpenai)}
              alt="OpenAI"
              className="h-14 sm:h-16 md:h-20 object-contain brightness-90 hover:brightness-100 transition-all duration-300 hover:scale-105"
            />
            <img
              src={getImgSrc(aiClaude)}
              alt="Claude"
              className="h-14 sm:h-16 md:h-20 object-contain brightness-90 hover:brightness-100 transition-all duration-300 hover:scale-105"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default ModernProduction;

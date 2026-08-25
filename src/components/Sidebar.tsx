"use client";

import React, { forwardRef, useRef, useEffect, useImperativeHandle } from "react";
import gsap from "gsap";

export interface SidebarHandle {
  open: () => void;
  close: () => void;
}

interface SidebarProps {}

const Sidebar = forwardRef<SidebarHandle, SidebarProps>((_, ref) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const linksRef = useRef<HTMLAnchorElement[]>([]);
  const tl = useRef<gsap.core.Timeline | null>(null);

  const addLinkRef = (el: HTMLAnchorElement | null) => {
    if (el && !linksRef.current.includes(el)) {
      linksRef.current.push(el);
    }
  };

  useEffect(() => {
    if (!containerRef.current) return;

    gsap.set(containerRef.current, { xPercent: 100 });
    gsap.set(linksRef.current, { x: 120, opacity: 0 });

    tl.current = gsap
      .timeline({ paused: true })
      .to(containerRef.current, {
        xPercent: 0,
        duration: 0.7,
        ease: "power3.out",
      })
      .to(linksRef.current, {
        x: 0,
        opacity: 1,
        duration: 0.45,
        stagger: 0.1,
        ease: "power3.out",
      });

    return () => {
      tl.current?.kill();
    };
  }, []);

  useImperativeHandle(ref, () => ({
    open: () => tl.current?.play(),
    close: () => tl.current?.reverse(),
  }));

  return (
    <div
      ref={containerRef}
      className="fixed right-0 top-0 z-50 flex h-screen w-[85%] max-w-sm min-w-65
                 flex-col rounded-l-3xl border-l border-white/10 bg-black/70
                 px-6 py-8 text-white shadow-2xl backdrop-blur-xl
                 sm:w-[60%] sm:px-8 md:w-[45%] lg:w-[35%]"
    >
      {/* Close icon */}
      <div className="flex justify-end">
        <button
          onClick={() => tl.current?.reverse()}
          aria-label="Close menu"
          className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 transition-colors hover:bg-white/20 cursor-pointer"
        >
          <i className="ri-close-line text-xl"></i>
        </button>
      </div>

      {/* Nav links */}
      <nav className="mt-14 flex flex-col gap-5 font-body text-xl sm:mt-20 sm:gap-6 sm:text-3xl">
        <a
          ref={addLinkRef}
          href="#home"
          onClick={() => tl.current?.reverse()}
          className="hover:text-gray-400 font-body transition-colors"
        >
          Home
        </a>
        <a
          ref={addLinkRef}
          href="#about"
          onClick={() => tl.current?.reverse()}
          className="hover:text-gray-400 font-body transition-colors"
        >
          About
        </a>
        <a
          ref={addLinkRef}
          href="#demo"
          onClick={() => tl.current?.reverse()}
          className="hover:text-gray-400 font-body transition-colors"
        >
          Demo
        </a>
        <a
          ref={addLinkRef}
          href="#work"
          onClick={() => tl.current?.reverse()}
          className="hover:text-gray-400 font-body transition-colors"
        >
          Work
        </a>
        <a
          ref={addLinkRef}
          href="#contact"
          onClick={() => tl.current?.reverse()}
          className="hover:text-gray-400 font-body transition-colors"
        >
          Contact
        </a>
      </nav>

      {/* Socials */}
      <div className="mt-auto flex gap-4 border-t border-white/10 pt-8">
        <a
          href="https://github.com/nnadijosephnj"
          target="_blank"
          rel="noreferrer"
          aria-label="GitHub"
          className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 hover:bg-white/20 transition-colors"
        >
          <i className="ri-github-fill text-lg"></i>
        </a>
        <a
          href="https://www.linkedin.com/in/nnadijosephnj"
          target="_blank"
          rel="noreferrer"
          aria-label="LinkedIn"
          className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 hover:bg-white/20 transition-colors"
        >
          <i className="ri-linkedin-fill text-lg"></i>
        </a>
        <a
          href="https://instagram.com/nnadijosephnj"
          target="_blank"
          rel="noreferrer"
          aria-label="Instagram"
          className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 hover:bg-white/20 transition-colors"
        >
          <i className="ri-instagram-line text-lg"></i>
        </a>
        <a
          href="https://youtube.com/@nnadijosephnj"
          target="_blank"
          rel="noreferrer"
          aria-label="YouTube"
          className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 hover:bg-white/20 transition-colors"
        >
          <i className="ri-youtube-fill text-lg"></i>
        </a>
      </div>
    </div>
  );
});

Sidebar.displayName = "Sidebar";

export default Sidebar;

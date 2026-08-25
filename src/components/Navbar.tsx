"use client";

import React, { useRef } from "react";
import Sidebar, { SidebarHandle } from "./Sidebar";

const EMAIL = "nnadijoseph2308@gmail.com";

interface NavbarProps {
  navRef?: React.RefObject<HTMLElement | null>;
}

const Navbar: React.FC<NavbarProps> = ({ navRef }) => {
  const sidebarRef = useRef<SidebarHandle>(null);

  return (
    <div className="relative z-30">
      <nav
        ref={navRef as React.RefObject<HTMLElement>}
        className="fixed top-6 left-1/2 z-30 flex w-[92%] max-w-6xl -translate-x-1/2
                   items-center justify-between rounded-full border border-white/20
                   bg-black/40 px-4 py-3 text-white backdrop-blur-md
                   sm:top-8 sm:w-[90%] sm:px-6 shadow-lg"
      >
        {/* Left - name/logo */}
        <a href="#home" className="font-logo text-base font-semibold sm:text-lg hover:opacity-80 transition-opacity">
          Nnadi Joseph
        </a>

        {/* Center - nav links */}
        <div className="hidden gap-8 font-body text-sm md:flex">
          <a href="#home" className="hover:text-gray-300 transition-colors">
            Home
          </a>
          <a href="#about" className="hover:text-gray-300 transition-colors">
            About
          </a>
          <a href="#demo" className="hover:text-gray-300 transition-colors">
            Demo
          </a>
          <a href="#work" className="hover:text-gray-300 transition-colors">
            Work
          </a>
          <a href="#contact" className="hover:text-gray-300 transition-colors">
            Contact
          </a>
        </div>

        {/* Right - icons */}
        <div className="flex items-center gap-2 sm:gap-3">
          <a
            href={`mailto:${EMAIL}`}
            aria-label="Send email"
            className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 hover:bg-white/20 transition-colors cursor-pointer"
          >
            <i className="ri-mail-line shrink-0 text-base" />
          </a>

          <button
            onClick={() => {
              sidebarRef.current?.open();
            }}
            aria-label="Open menu"
            className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 hover:bg-white/20 cursor-pointer active:scale-95 transition-all"
          >
            <i className="ri-menu-line text-base"></i>
          </button>
        </div>
      </nav>

      <Sidebar ref={sidebarRef} />
    </div>
  );
};

export default Navbar;

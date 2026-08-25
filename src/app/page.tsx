"use client";

import React, { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

import SmokeyCursor from "@/components/SmokeyCursor";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Work from "@/components/Work";
import Journey from "@/components/Journey";
import ModernProduction from "@/components/ModernProduction";
import WhiteRevealPanel from "@/components/WhiteRevealPanel";
import Practice from "@/components/Practice";
import AboutIntro from "@/components/AboutIntro";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function Home() {
  const containerRef = useRef<HTMLDivElement>(null);
  const navRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const paraRef = useRef<HTMLParagraphElement>(null);
  const mobileRef = useRef<HTMLParagraphElement>(null);
  const lgparaRef = useRef<HTMLParagraphElement>(null);
  const buttonsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const refresh = () => {
      ScrollTrigger.refresh();
    };
    window.addEventListener("load", refresh);
    return () => window.removeEventListener("load", refresh);
  }, []);

  useGSAP(
    () => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.from(headingRef.current, {
        xPercent: -100,
        opacity: 0,
        duration: 1,
      })
        .from(
          navRef.current,
          {
            yPercent: -100,
            opacity: 0,
            duration: 1,
          },
          "-=0.5"
        )
        .from(
          paraRef.current,
          {
            opacity: 0,
            y: 20,
            duration: 0.5,
          },
          "-=0.3"
        )
        .from(
          [mobileRef.current, lgparaRef.current],
          {
            opacity: 0,
            y: 20,
            duration: 0.4,
          },
          "-=0.2"
        )
        .from(
          buttonsRef.current ? buttonsRef.current.children : [],
          {
            opacity: 0,
            y: 20,
            duration: 0.3,
            stagger: 0.15,
          },
          "-=0.2"
        );
    },
    { scope: containerRef }
  );

  return (
    <main ref={containerRef} className="relative min-h-screen bg-background text-text-primary">
      <SmokeyCursor />

      <Navbar navRef={navRef} />

      <Hero
        headingRef={headingRef}
        paraRef={paraRef}
        mobileRef={mobileRef}
        lgparaRef={lgparaRef}
        buttonsRef={buttonsRef}
      />

      <About />
      <Work />
      <Journey />
      <ModernProduction />
      <WhiteRevealPanel />
      <Practice />
      <AboutIntro />
      <ContactSection />
      <Footer />
    </main>
  );
}

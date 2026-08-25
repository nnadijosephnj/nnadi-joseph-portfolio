"use client";

import React, { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const EMAIL = "nnadijoseph2308@gmail.com";
const PHONE = "+234 813 853 5975";

const ContactSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const subRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLAnchorElement>(null);
  const infoRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
          once: true,
          toggleActions: "play none none none",
        },
      });

      tl.from(headingRef.current, {
        y: 30,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out",
      })
        .from(subRef.current, { y: 20, opacity: 0, duration: 0.6 }, "-=0.4")
        .from(ctaRef.current, { y: 20, opacity: 0, duration: 0.5 }, "-=0.3")
        .from(
          infoRef.current ? infoRef.current.children : [],
          {
            y: 15,
            opacity: 0,
            duration: 0.4,
            stagger: 0.1,
          },
          "-=0.2"
        );
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="relative w-full bg-white text-black px-5 py-20 text-center sm:px-6 sm:py-32"
    >
      <h2
        ref={headingRef}
        className="mx-auto max-w-3xl font-heading text-2xl font-semibold leading-snug text-black sm:text-4xl md:text-5xl"
      >
        Ready to start building?
      </h2>

      <p
        ref={subRef}
        className="mx-auto mt-4 max-w-xs text-sm text-black/70 sm:mt-5 sm:max-w-md sm:text-base font-body"
      >
        Let&apos;s talk about your project. No pressure, just a conversation
        about what&apos;s possible.
      </p>

      <a
        ref={ctaRef}
        href={`mailto:${EMAIL}`}
        className="mt-7 inline-flex items-center gap-2 rounded-full border border-black/30 bg-black text-white px-6 py-3 text-xs font-semibold tracking-wide transition-all hover:bg-neutral-800 active:scale-95 sm:mt-8 sm:px-8 sm:py-3.5 sm:text-sm md:text-base cursor-pointer shadow-md"
      >
        SAY HELLO
      </a>

      <div
        ref={infoRef}
        className="mx-auto mt-10 flex max-w-xl flex-col items-center gap-3 text-xs text-black/80 sm:mt-12 sm:flex-row sm:flex-wrap sm:justify-center sm:gap-8 sm:text-sm"
      >
        <a
          href={`mailto:${EMAIL}`}
          className="flex items-center gap-2 break-all transition-colors hover:text-black font-medium"
        >
          <i className="ri-mail-line shrink-0 text-base" />
          {EMAIL}
        </a>

        <a
          href={`tel:${PHONE.replace(/\s+/g, "")}`}
          className="flex items-center gap-2 whitespace-nowrap transition-colors hover:text-black font-medium"
        >
          <i className="ri-phone-line shrink-0 text-base" />
          {PHONE}
        </a>

        <span className="flex items-center gap-2 text-center font-medium">
          <i className="ri-map-pin-line shrink-0 text-base" />
          Lagos, Nigeria
        </span>
      </div>
    </section>
  );
};

export default ContactSection;

"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const techStackBadges = [
  "Full-Stack Development",
  "React & Next.js",
  "AI & Machine Learning",
  "Embedded Systems (ESP32)",
  "Mechatronics Engineering",
  "TypeScript & Node.js",
];

const socialLinks = [
  {
    name: "LinkedIn",
    handle: "@nnadijosephnj",
    url: "https://www.linkedin.com/in/nnadijosephnj",
    icon: "ri-linkedin-fill",
    color: "from-blue-600/20 to-blue-400/10 hover:border-blue-500/50 hover:shadow-blue-500/20",
    badgeColor: "bg-blue-500/10 text-blue-400 border-blue-500/20",
  },
  {
    name: "GitHub",
    handle: "@nnadijosephnj",
    url: "https://github.com/nnadijosephnj",
    icon: "ri-github-fill",
    color: "from-purple-600/20 to-neutral-400/10 hover:border-purple-500/50 hover:shadow-purple-500/20",
    badgeColor: "bg-purple-500/10 text-purple-400 border-purple-500/20",
  },
  {
    name: "Instagram",
    handle: "@nnadijosephnj",
    url: "https://instagram.com/nnadijosephnj",
    icon: "ri-instagram-line",
    color: "from-pink-600/20 to-orange-400/10 hover:border-pink-500/50 hover:shadow-pink-500/20",
    badgeColor: "bg-pink-500/10 text-pink-400 border-pink-500/20",
  },
  {
    name: "YouTube",
    handle: "@nnadijosephnj",
    url: "https://youtube.com/@nnadijosephnj",
    icon: "ri-youtube-fill",
    color: "from-red-600/20 to-rose-400/10 hover:border-red-500/50 hover:shadow-red-500/20",
    badgeColor: "bg-red-500/10 text-red-400 border-red-500/20",
  },
];

const WhiteRevealPanel: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const certCardRef = useRef<HTMLDivElement>(null);
  const socialCardRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const cards = [certCardRef.current, socialCardRef.current];
      gsap.fromTo(
        cards,
        { opacity: 0, y: 40, scale: 0.96 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.8,
          stagger: 0.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 80%",
            toggleActions: "play none none none",
          },
        }
      );
    },
    { scope: containerRef }
  );

  return (
    <section
      ref={containerRef}
      className="relative w-full bg-neutral-950 py-20 px-6 sm:px-10 lg:px-20 text-white overflow-hidden border-y border-white/5"
    >
      {/* Background Decorative Glow Gradients */}
      <div className="absolute -top-40 -left-40 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 relative z-10">
        {/* Card 1: Certificates & Tech Credentials */}
        <div
          ref={certCardRef}
          className="group relative flex flex-col justify-between p-8 sm:p-10 rounded-3xl bg-neutral-900/60 border border-white/10 backdrop-blur-xl hover:border-emerald-500/40 transition-all duration-500 hover:shadow-2xl hover:shadow-emerald-500/10"
        >
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold font-logo tracking-wider bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                <i className="ri-award-line text-sm" />
                ACCREDITATION
              </span>
              <span className="text-xs text-white/40 font-logo">VERIFIED</span>
            </div>

            <div className="space-y-3">
              <h3 className="text-2xl sm:text-3xl font-bold font-heading text-white group-hover:text-emerald-300 transition-colors">
                Certificates & Qualifications
              </h3>
              <p className="text-sm sm:text-base text-white/70 font-body leading-relaxed">
                Explore my verified technical certifications, specialized training completion badges, and educational achievements.
              </p>
            </div>

            {/* Tech Stack Pills */}
            <div className="space-y-2 pt-2">
              <span className="text-xs uppercase font-semibold font-logo tracking-wider text-white/40">
                Specialized Domains:
              </span>
              <div className="flex flex-wrap gap-2 pt-1">
                {techStackBadges.map((badge, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1.5 rounded-lg text-xs font-medium bg-white/5 border border-white/10 text-white/80 transition-all hover:bg-white/10 hover:text-white"
                  >
                    {badge}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="pt-8 mt-6 border-t border-white/10 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <a
              href="https://drive.google.com/drive/folders/1QZsUoSImfvzthQ4ddhXWA85P-pA1t5Zm"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-emerald-500 text-black font-semibold font-logo text-sm transition-all duration-300 hover:bg-emerald-400 hover:scale-[1.02] hover:shadow-lg hover:shadow-emerald-500/25 active:scale-95 cursor-pointer"
            >
              <i className="ri-award-line text-base" />
              <span>View Certificates</span>
              <i className="ri-external-link-line text-xs font-normal" />
            </a>

            <a
              href="https://drive.google.com/drive/folders/1PN4a9UoQEPYfynImWmROsrnBE2WeLPR1"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-white/10 border border-white/15 text-white font-semibold font-logo text-sm transition-all duration-300 hover:bg-white/20 hover:border-white/30 hover:scale-[1.02] active:scale-95 cursor-pointer"
            >
              <i className="ri-folder-open-line text-base text-emerald-400" />
              <span>View Project Files</span>
              <i className="ri-external-link-line text-xs font-normal opacity-70" />
            </a>
          </div>
        </div>

        {/* Card 2: Social Network & Connections */}
        <div
          ref={socialCardRef}
          className="group relative flex flex-col justify-between p-8 sm:p-10 rounded-3xl bg-neutral-900/60 border border-white/10 backdrop-blur-xl hover:border-blue-500/40 transition-all duration-500 hover:shadow-2xl hover:shadow-blue-500/10"
        >
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold font-logo tracking-wider bg-blue-500/10 text-blue-400 border border-blue-500/20">
                <i className="ri-share-forward-line text-sm" />
                CONNECT & SOCIALS
              </span>
              <span className="text-xs text-white/40 font-logo">DIRECT LINKS</span>
            </div>

            <div className="space-y-3">
              <h3 className="text-2xl sm:text-3xl font-bold font-heading text-white group-hover:text-blue-300 transition-colors">
                Let&apos;s Build Together
              </h3>
              <p className="text-sm sm:text-base text-white/70 font-body leading-relaxed">
                Connect across professional platforms, follow open-source projects, or reach out directly for collaborations.
              </p>
            </div>

            {/* Social Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              {socialLinks.map((social, idx) => (
                <a
                  key={idx}
                  href={social.url}
                  target="_blank"
                  rel="noreferrer"
                  className={`group/item flex items-center justify-between p-3.5 rounded-2xl bg-gradient-to-br ${social.color} border border-white/10 transition-all duration-300 hover:scale-[1.02] cursor-pointer`}
                >
                  <div className="flex items-center gap-3">
                    <div className="flex items-center justify-center w-9 h-9 rounded-xl bg-white/10 text-white text-lg group-hover/item:scale-110 transition-transform">
                      <i className={social.icon} />
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-white group-hover/item:text-emerald-300 transition-colors">
                        {social.name}
                      </div>
                      <div className="text-xs text-white/50">{social.handle}</div>
                    </div>
                  </div>
                  <i className="ri-arrow-right-up-line text-white/40 group-hover/item:text-white group-hover/item:translate-x-0.5 group-hover/item:-translate-y-0.5 transition-all text-sm" />
                </a>
              ))}
            </div>
          </div>

          <div className="pt-6 mt-6 border-t border-white/10 flex items-center justify-between text-xs text-white/50 font-logo">
            <span>Always open to new opportunities</span>
            <span className="flex items-center gap-1.5 text-emerald-400">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
              Available
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhiteRevealPanel;

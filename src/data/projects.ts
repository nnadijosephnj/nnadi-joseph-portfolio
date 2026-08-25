import type { Project } from "@/types/portfolio";

// Accord
import accord480Webp from "@/assets/images/accord/accord-480.webp";
import accord768Webp from "@/assets/images/accord/accord-768.webp";
import accord1024Webp from "@/assets/images/accord/accord-1024.webp";
import accord480Avif from "@/assets/images/accord/accord-480.avif";
import accord768Avif from "@/assets/images/accord/accord-768.avif";
import accord1024Avif from "@/assets/images/accord/accord-1024.avif";

// Maximus
import maximus480Webp from "@/assets/images/maximus/maximus-480.webp";
import maximus768Webp from "@/assets/images/maximus/maximus-768.webp";
import maximus1024Webp from "@/assets/images/maximus/maximus-1024.webp";
import maximus480Avif from "@/assets/images/maximus/maximus-480.avif";
import maximus768Avif from "@/assets/images/maximus/maximus-768.avif";
import maximus1024Avif from "@/assets/images/maximus/maximus-1024.avif";

// Ronii
import ronii480Webp from "@/assets/images/ronii/ronii-480.webp";
import ronii768Webp from "@/assets/images/ronii/ronii-768.webp";
import ronii1024Webp from "@/assets/images/ronii/ronii-1024.webp";
import ronii480Avif from "@/assets/images/ronii/ronii-480.avif";
import ronii768Avif from "@/assets/images/ronii/ronii-768.avif";
import ronii1024Avif from "@/assets/images/ronii/ronii-1024.avif";

// Portfolio
import portfolio480Webp from "@/assets/images/Work/portfolio/portfolio-480.webp";
import portfolio768Webp from "@/assets/images/Work/portfolio/portfolio-768.webp";
import portfolio1345Webp from "@/assets/images/Work/portfolio/portfolio-1345.webp";
import portfolio480Avif from "@/assets/images/Work/portfolio/portfolio-480.avif";
import portfolio768Avif from "@/assets/images/Work/portfolio/portfolio-768.avif";
import portfolio1345Avif from "@/assets/images/Work/portfolio/portfolio-1345.avif";

// Media search app
import media480Webp from "@/assets/images/Work/media/media-480.webp";
import media768Webp from "@/assets/images/Work/media/media-768.webp";
import media1343Webp from "@/assets/images/Work/media/media-1343.webp";
import media480Avif from "@/assets/images/Work/media/media-480.avif";
import media768Avif from "@/assets/images/Work/media/media-768.avif";
import media1343Avif from "@/assets/images/Work/media/media-1343.avif";

// Spendly
import spendly480Webp from "@/assets/images/Work/spendly/spendly-480.webp";
import spendly768Webp from "@/assets/images/Work/spendly/spendly-768.webp";
import spendly1365Webp from "@/assets/images/Work/spendly/spendly-1365.webp";
import spendly480Avif from "@/assets/images/Work/spendly/spendly-480.avif";
import spendly768Avif from "@/assets/images/Work/spendly/spendly-768.avif";
import spendly1365Avif from "@/assets/images/Work/spendly/spendly-1365.avif";

// ReelFind
import reelfind480Webp from "@/assets/images/Work/Reelfind/Reelfind-480.webp";
import reelfind768Webp from "@/assets/images/Work/Reelfind/Reelfind-768.webp";
import reelfind1347Webp from "@/assets/images/Work/Reelfind/Reelfind-1347.webp";
import reelfind480Avif from "@/assets/images/Work/Reelfind/Reelfind-480.avif";
import reelfind768Avif from "@/assets/images/Work/Reelfind/Reelfind-768.avif";
import reelfind1347Avif from "@/assets/images/Work/Reelfind/Reelfind-1347.avif";

export const projects: Project[] = [
  {
    id: 1,
    title: "Accord Protocol - Decentralized Agreements",
    category: "Web3 Protocol",
    image: {
      webp: {
        480: accord480Webp,
        768: accord768Webp,
        1024: accord1024Webp,
      },
      avif: {
        480: accord480Avif,
        768: accord768Avif,
        1024: accord1024Avif,
      },
    },
    description:
      "Next-gen protocol for decentralized agreements, smart escrows, and peer-to-peer digital trade.",
    link: "https://accordprotocol-landingpage-utjs.vercel.app",
  },
  {
    id: 2,
    title: "Project Maximus - The agent for what's next",
    category: "AI Platform",
    image: {
      webp: {
        480: maximus480Webp,
        768: maximus768Webp,
        1024: maximus1024Webp,
      },
      avif: {
        480: maximus480Avif,
        768: maximus768Avif,
        1024: maximus1024Avif,
      },
    },
    description:
      "An autonomous AI agent launch platform built with Next.js, React, Tailwind CSS, and modern AI workflows.",
    link: "https://ai-agent-launch-website-rosy.vercel.app",
  },
  {
    id: 3,
    title: "Ronii - Modern Home & Living",
    category: "E-commerce",
    image: {
      webp: {
        480: ronii480Webp,
        768: ronii768Webp,
        1024: ronii1024Webp,
      },
      avif: {
        480: ronii480Avif,
        768: ronii768Avif,
        1024: ronii1024Avif,
      },
    },
    description:
      "A high-end interior design and lifestyle product showcase built with React, Next.js, and modern UI components.",
    link: "https://v0-ronii.vercel.app/",
  },
  {
    id: 4,
    title: "Shakeel Mehmood - Artist Portfolio (CMS)",
    category: "Personal Branding",
    image: {
      webp: {
        480: portfolio480Webp,
        768: portfolio768Webp,
        1345: portfolio1345Webp,
      },
      avif: {
        480: portfolio480Avif,
        768: portfolio768Avif,
        1345: portfolio1345Avif,
      },
    },
    description:
      "A custom CMS portfolio for a 3D/2D artist built with HTML, CSS, JS, Firebase, and Cloudinary. Includes a Work Hub the artist can update himself, no code needed.",
    link: "https://shakeel-mehmood.netlify.app/",
  },
  {
    id: 5,
    title: "Media Search App - React, Redux Toolkit",
    category: "Media Discovery",
    image: {
      webp: {
        480: media480Webp,
        768: media768Webp,
        1343: media1343Webp,
      },
      avif: {
        480: media480Avif,
        768: media768Avif,
        1343: media1343Avif,
      },
    },
    description:
      "Photo/video search app using Unsplash and Pexels APIs, saved collections, built with React, Redux Toolkit, and Tailwind CSS.",
    link: "https://media-search-app-lime.vercel.app/",
  },
  {
    id: 6,
    title: "Spendly Budget Tracker",
    category: "Finance",
    image: {
      webp: {
        480: spendly480Webp,
        768: spendly768Webp,
        1365: spendly1365Webp,
      },
      avif: {
        480: spendly480Avif,
        768: spendly768Avif,
        1365: spendly1365Avif,
      },
    },
    description:
      "A budget tracker app to manage expenses, incomes, and savings goals.",
    link: "https://nnadijoseph.github.io/expense-tracker/",
  },
  {
    id: 7,
    title: "ReelFind",
    category: "Media Discovery",
    image: {
      webp: {
        480: reelfind480Webp,
        768: reelfind768Webp,
        1347: reelfind1347Webp,
      },
      avif: {
        480: reelfind480Avif,
        768: reelfind768Avif,
        1347: reelfind1347Avif,
      },
    },
    description:
      "A movie search app with fast browsing, detailed film information, and a clean, modern UI for discovering what to watch next.",
    link: "https://nnadijoseph.github.io/-ReelFind-Movie-Search-App/",
  },
];

export default projects;

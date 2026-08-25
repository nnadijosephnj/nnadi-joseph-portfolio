import type { PracticeProject } from "@/types/portfolio";

import countryInfoImg from "@/assets/Originals/Practice/countryinfo.png";
import githubImg from "@/assets/Originals/Practice/github.jpeg";
import notesImg from "@/assets/Originals/Practice/notes.png";
import pallateImg from "@/assets/Originals/Practice/pallate.png";
import passwordImg from "@/assets/Originals/Practice/password.jpeg";
import resultImg from "@/assets/Originals/Practice/result.png";

import countryinfo480Avif from "@/assets/images/Practice/countryinfo/countryinfo-480.avif";
import countryinfo480Webp from "@/assets/images/Practice/countryinfo/countryinfo-480.webp";
import devkit480Avif from "@/assets/images/Practice/devkit/devkit-480.avif";
import devkit480Webp from "@/assets/images/Practice/devkit/devkit-480.webp";
import notes480Avif from "@/assets/images/Practice/notes/notes-480.avif";
import notes480Webp from "@/assets/images/Practice/notes/notes-480.webp";
import notes493Avif from "@/assets/images/Practice/notes/notes-493.avif";
import notes493Webp from "@/assets/images/Practice/notes/notes-493.webp";
import pallate480Avif from "@/assets/images/Practice/pallate/pallate-480.avif";
import pallate480Webp from "@/assets/images/Practice/pallate/pallate-480.webp";
import pallate482Avif from "@/assets/images/Practice/pallate/pallate-482.avif";
import pallate482Webp from "@/assets/images/Practice/pallate/pallate-482.webp";
import result475Avif from "@/assets/images/Practice/result/result-475.avif";
import result475Webp from "@/assets/images/Practice/result/result-475.webp";

export const PRACTICE_PROJECTS: PracticeProject[] = [
  {
    id: "calculator-hub",
    title: "All-in-One Calculator Hub",
    image: {
      fallback: countryInfoImg,
      avif: { 480: countryinfo480Avif },
      webp: { 480: countryinfo480Webp },
    },
    link: "https://calculatorhub-nj.netlify.app/",
  },
  {
    id: "dev-kit",
    title: "DevKit - Developer Utility Desk",
    image: {
      fallback: countryInfoImg,
      avif: { 480: devkit480Avif },
      webp: { 480: devkit480Webp },
    },
    link: "https://dev-kit-developer-utilities--nnadijosephnj.replit.app",
  },
  {
    id: "json-inspector",
    title: "JSON & Token Inspector",
    image: {
      fallback: resultImg,
      avif: { 475: result475Avif },
      webp: { 475: result475Webp },
    },
    link: "https://dev-kit-developer-utilities--nnadijosephnj.replit.app",
  },
  {
    id: "kanban",
    title: "Interactive Kanban Board",
    image: {
      fallback: pallateImg,
      avif: { 480: pallate480Avif, 482: pallate482Avif },
      webp: { 480: pallate480Webp, 482: pallate482Webp },
    },
    link: "https://dev-kit-developer-utilities--nnadijosephnj.replit.app",
  },
  {
    id: "passforge",
    title: "PassForge Security Generator",
    image: { fallback: passwordImg },
    link: "https://dev-kit-developer-utilities--nnadijosephnj.replit.app",
  },
  {
    id: "notenest",
    title: "NoteNest Developer Workspace",
    image: {
      fallback: notesImg,
      avif: { 480: notes480Avif, 493: notes493Avif },
      webp: { 480: notes480Webp, 493: notes493Webp },
    },
    link: "https://dev-kit-developer-utilities--nnadijosephnj.replit.app",
  },
];
